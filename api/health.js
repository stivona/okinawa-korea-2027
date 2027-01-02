import { put, get } from '@vercel/blob';

// Quick storage check: writes one fixed file outside the ideas list and reads it back.
export async function GET() {
  try {
    const stamp = new Date().toISOString();
    await put('selftest/health.json', JSON.stringify({ stamp }), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    const result = await get('selftest/health.json', { access: 'private', useCache: false });
    const back = result && result.statusCode === 200 ? await new Response(result.stream).json() : null;
    return Response.json({ ok: Boolean(back && back.stamp === stamp) }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('health check failed', err);
    // TEMP (Sunny, 2027-01-02): show why the storage check failed so it can be fixed remotely.
    const detail = `${err && err.name ? err.name : 'Error'}: ${err && err.message ? err.message : String(err)}`.slice(0, 400);
    return Response.json({ ok: false, detail }, { status: 500, headers: { 'Cache-Control': 'no-store' } });
  }
}
