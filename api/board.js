import { json, clean } from './_lib.js';
import { withBoard, publicBoard, moveCard, undo, setMust, setHotel, removeFromPlan } from './_board.js';

export async function GET() {
  try {
    const { board, error } = await withBoard(null);
    if (error) return json({ error }, 503);
    return json(publicBoard(board));
  } catch (err) {
    console.error('board read failed', err);
    return json({ error: 'Could not load the plan right now.' }, 500);
  }
}

export async function POST(request) {
  const text = await request.text();
  if (text.length > 2000) return json({ error: 'Too big.' }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ error: 'Something went wrong. Please try again.' }, 400); }
  const who = clean(body.who, 40);
  try {
    let result;
    if (body.action === 'move') {
      result = await withBoard((b) => moveCard(b, { cardId: String(body.cardId || ''), toLane: body.toLane, toIndex: body.toIndex, who }));
    } else if (body.action === 'must') {
      result = await withBoard((b) => setMust(b, { cardId: String(body.cardId || ''), value: body.value, who }));
    } else if (body.action === 'hotel') {
      result = await withBoard((b) => setHotel(b, { base: String(body.base || ''), index: body.index === null ? null : body.index, night: body.night, who }));
    } else if (body.action === 'remove') {
      result = await withBoard((b) => removeFromPlan(b, { cardId: String(body.cardId || ''), who }));
    } else if (body.action === 'undo') {
      result = await withBoard((b) => undo(b, { who }));
    } else {
      return json({ error: 'Unknown action.' }, 400);
    }
    if (result.error) return json({ error: result.error }, 409);
    return json(publicBoard(result.board));
  } catch (err) {
    console.error('board change failed', err);
    return json({ error: 'Could not save that change. Please try again.' }, 500);
  }
}
