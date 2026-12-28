import { put, get, head, BlobNotFoundError } from '@vercel/blob';

export const json = (data, status = 200) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, max);
}

export function safeLink(value, max = 500) {
  const text = clean(value, max);
  if (!text) return '';
  try {
    const url = new URL(text.startsWith('http') ? text : `https://${text}`);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (!url.hostname.includes('.')) return null;
    return url.toString();
  } catch {
    return null;
  }
}

// Only fetch previews from ordinary public websites.
function isPublicHost(hostname) {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!h.includes('.') || h.includes(':')) return false;
  if (/(^|\.)(localhost|local|internal|lan|home|corp|intranet)$/.test(h)) return false;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h)) return false; // no raw IP addresses
  return true;
}

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

function metaContent(html, names) {
  for (const name of names) {
    const re1 = new RegExp(`<meta[^>]+(?:property|name)=["']${name}["'][^>]*content=["']([^"']+)["']`, 'i');
    const re2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']${name}["']`, 'i');
    const m = html.match(re1) || html.match(re2);
    if (m) return decodeEntities(m[1]).trim();
  }
  return '';
}

// Look up a link's preview picture and title. Returns {} when it can't.
export async function fetchPreview(link) {
  try {
    const start = new URL(link);
    if (!isPublicHost(start.hostname)) return {};
    const res = await fetch(start, {
      redirect: 'follow',
      signal: AbortSignal.timeout(4500),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; TripPlannerPreview/1.0)', accept: 'text/html,*/*;q=0.5' },
    });
    const finalUrl = new URL(res.url || link);
    if (!res.ok || !isPublicHost(finalUrl.hostname)) return {};
    if (!(res.headers.get('content-type') || '').includes('html')) return {};
    const reader = res.body.getReader();
    let html = '';
    const decoder = new TextDecoder();
    while (html.length < 400000) {
      const { done, value } = await reader.read();
      if (done) break;
      html += decoder.decode(value, { stream: true });
      if (/<\/head>/i.test(html)) break;
    }
    try { reader.cancel(); } catch { /* ignore */ }
    let image = metaContent(html, ['og:image:secure_url', 'og:image', 'twitter:image', 'twitter:image:src']);
    if (image) {
      try {
        const abs = new URL(image, finalUrl);
        // A map link's preview is a generic map of wherever the server is, not the place, so skip it.
        const isMap = /(^|\.)maps\.google(apis)?\.com$/i.test(abs.hostname) || abs.pathname.includes('/maps/api/staticmap');
        image = abs.protocol === 'https:' && isPublicHost(abs.hostname) && !isMap ? abs.toString().slice(0, 800) : '';
      } catch { image = ''; }
    }
    let title = metaContent(html, ['og:title', 'twitter:title']);
    if (!title) {
      const t = html.match(/<title[^>]*>([^<]{1,300})<\/title>/i);
      title = t ? decodeEntities(t[1]).trim() : '';
    }
    return { image, title: clean(title, 90) };
  } catch {
    return {};
  }
}

// The etag comes from head(), read before the content, so a save made in between makes our save fail and retry.
// (The etag header on get() is the download's, which a conditional save does not accept.)
export async function readBlobJson(pathname) {
  let meta;
  try {
    meta = await head(pathname);
  } catch (err) {
    if (err instanceof BlobNotFoundError) return { data: null, etag: null };
    throw err;
  }
  const result = await get(pathname, { access: 'private', useCache: false });
  if (!result || result.statusCode !== 200) return { data: null, etag: null };
  return { data: await new Response(result.stream).json(), etag: meta.etag };
}

export async function writeBlobJson(pathname, data, etag) {
  const options = { access: 'private', contentType: 'application/json', addRandomSuffix: false };
  if (etag) options.ifMatch = etag;
  else options.allowOverwrite = true;
  return put(pathname, JSON.stringify(data), options);
}
