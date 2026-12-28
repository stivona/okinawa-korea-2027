import { list, get } from '@vercel/blob';
import { json, clean } from './_lib.js';
import { withBoard, findLane } from './_board.js';
import { createIdea } from './_submit.js';

async function readIdea(pathname) {
  try {
    const result = await get(pathname, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200) return null;
    return await new Response(result.stream).json();
  } catch {
    return null;
  }
}

export async function GET(request) {
  const prefix = new URL(request.url).searchParams.get('selftest') === '1' ? 'selftest/' : 'ideas/';
  try {
    const blobs = [];
    let cursor;
    do {
      const page = await list({ prefix, limit: 1000, cursor });
      blobs.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor && blobs.length < 3000);
    const ideas = (await Promise.all(blobs.map((b) => readIdea(b.pathname))))
      .filter((i) => i && i.id)
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    // Add where each idea sits on the board, and whether it has been sorted yet.
    let board = null;
    try { ({ board } = await withBoard(null)); } catch (err) { console.error('board read failed', err); }
    for (const idea of ideas) {
      if (!board) break;
      idea.processed = board.applied.includes(idea.id);
      const ids = Object.keys(board.cards).filter((id) => id === `i-${idea.id}` || id.startsWith(`i-${idea.id}-`));
      idea.cards = ids.map((id) => ({ id, lane: findLane(board, id), title: board.cards[id].title, summary: board.cards[id].summary || '', image: board.cards[id].image || '', emoji: board.cards[id].emoji || '' }));
      // Once an idea has a card, the card's own picture is the one to show (it may be none, with an emoji).
      if (idea.cards.length) idea.image = '';
    }
    // A Google Maps link's preview is a generic map, not the place, so never show it as a picture.
    for (const idea of ideas) {
      if (/maps\.google(apis)?\.com|\/maps\/api\/staticmap/i.test(String(idea.image || ''))) idea.image = '';
    }
    return json({ ideas });
  } catch (err) {
    console.error('list failed', err);
    return json({ ideas: [], error: 'Could not load ideas right now.' }, 500);
  }
}

export async function POST(request) {
  const text = await request.text();
  if (text.length > 12000) return json({ error: 'That is a bit long. Try trimming it down.' }, 413);

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: 'Something went wrong. Please try again.' }, 400);
  }

  // Honeypot: real people never fill this hidden field.
  if (clean(body.website, 200)) return json({ ok: true });

  // People take a few seconds to fill the form; bots usually do not.
  const elapsed = Date.now() - Number(body.startedAt || 0);
  if (!(elapsed > 3000 && elapsed < 2 * 24 * 3600 * 1000)) {
    return json({ error: 'Please take a moment, then send it again.' }, 400);
  }

  try {
    const result = await createIdea(body, { selfTest: body.selfTest === true });
    if (result.error) return json({ error: result.error }, 400);
    return json({ ok: true, idea: result.idea });
  } catch (err) {
    console.error('save failed', err);
    return json({ error: 'Could not save that just now. Please try again in a minute.' }, 500);
  }
}
