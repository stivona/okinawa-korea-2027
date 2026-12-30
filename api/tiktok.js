// Turns a TikTok link (including tiktok.com/t/ short links) into the video id for TikTok's
// public embed player, plus a thumbnail. Only TikTok addresses are looked up.
const cache = new Map();

function isTikTok(u) {
  return u.protocol === 'https:' && (u.hostname === 'tiktok.com' || u.hostname.endsWith('.tiktok.com'));
}

function idFrom(text) {
  const m = String(text || '').match(/\/(?:video|photo)\/(\d{8,25})/);
  return m ? m[1] : null;
}

function json(data, status = 200, maxAge = 86400) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': `public, s-maxage=${maxAge}, max-age=3600` },
  });
}

async function lookup(link) {
  const out = { id: null, kind: 'video', thumbnail: null, title: null };
  // 1. TikTok's oEmbed endpoint answers for public posts and gives the id and a thumbnail.
  try {
    const r = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(link)}`, { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (r.ok) {
      const o = await r.json();
      out.id = o.embed_product_id && /^\d{8,25}$/.test(String(o.embed_product_id)) ? String(o.embed_product_id) : idFrom(o.html);
      out.thumbnail = typeof o.thumbnail_url === 'string' && o.thumbnail_url.startsWith('https://') ? o.thumbnail_url : null;
      out.title = typeof o.title === 'string' ? o.title.slice(0, 200) : null;
      if (o.html && /\/photo\//.test(o.html)) out.kind = 'photo';
    }
  } catch { /* fall through */ }
  // 2. A short link redirects to the full address, which holds the id.
  if (!out.id) {
    let next = link;
    for (let i = 0; i < 4 && !out.id; i++) {
      let r;
      try { r = await fetch(next, { redirect: 'manual', headers: { 'user-agent': 'Mozilla/5.0' } }); } catch { break; }
      const loc = r.headers.get('location');
      if (!loc) break;
      let u;
      try { u = new URL(loc, next); } catch { break; }
      if (!isTikTok(u)) break;
      out.id = idFrom(u.pathname);
      if (/\/photo\//.test(u.pathname)) out.kind = 'photo';
      next = u.toString();
    }
  }
  return out;
}

export async function GET(request) {
  const raw = new URL(request.url).searchParams.get('url') || '';
  let u;
  try { u = new URL(raw); } catch { return json({ error: 'Not a link.' }, 400, 60); }
  if (!isTikTok(u)) return json({ error: 'Only TikTok links.' }, 400, 60);
  const key = u.origin + u.pathname;
  if (cache.has(key)) return json(cache.get(key));
  const found = await lookup(u.toString());
  if (found.id) cache.set(key, found);
  return json(found, 200, found.id ? 86400 : 300);
}
