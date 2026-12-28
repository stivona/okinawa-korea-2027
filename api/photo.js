import { put, get, head, BlobNotFoundError } from '@vercel/blob';
import photos from './_photos.js';

// Serves a card's photo from the site's own storage. The first time a photo is asked for,
// it is copied from Wikimedia Commons (the only source allowed) and kept.
const MAX_BYTES = 2_500_000;
const CACHE = 'public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800';

function allowed(src) {
  try {
    const u = new URL(src);
    return u.protocol === 'https:' && u.hostname === 'upload.wikimedia.org';
  } catch { return false; }
}

export async function GET(request) {
  const id = new URL(request.url).searchParams.get('id') || '';
  const entry = Object.prototype.hasOwnProperty.call(photos, id) ? photos[id] : null;
  if (!/^[a-z0-9-]{1,80}$/i.test(id) || !entry || !allowed(entry.src)) return new Response('Not found', { status: 404 });
  const pathname = `photos/${id}-v${Number(entry.v) || 1}.jpg`;
  try {
    let stored = true;
    try { await head(pathname); } catch (err) { if (err instanceof BlobNotFoundError) stored = false; else throw err; }
    if (!stored) {
      const res = await fetch(entry.src, { headers: { 'User-Agent': 'TripPlannerPhotos/1.0 (private family trip site)' }, signal: AbortSignal.timeout(8000) });
      const type = res.headers.get('content-type') || '';
      if (!res.ok || !type.startsWith('image/')) return new Response('Photo not available', { status: 502 });
      const bytes = await res.arrayBuffer();
      if (bytes.byteLength > MAX_BYTES) return new Response('Photo too large', { status: 502 });
      await put(pathname, bytes, { access: 'private', contentType: type, addRandomSuffix: false, allowOverwrite: true });
      return new Response(bytes, { headers: { 'Content-Type': type, 'Cache-Control': CACHE } });
    }
    const result = await get(pathname, { access: 'private' });
    if (!result || result.statusCode !== 200) return new Response('Not found', { status: 404 });
    return new Response(result.stream, { headers: { 'Content-Type': result.blob.contentType || 'image/jpeg', 'Cache-Control': CACHE } });
  } catch (err) {
    console.error('photo failed', id, err);
    return new Response('Photo not available', { status: 500 });
  }
}
