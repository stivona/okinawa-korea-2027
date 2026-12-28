import { json } from './_lib.js';
import { readNotes, saveNotes, publicNotes } from './_notes.js';

export async function GET() {
  try {
    const { notes } = await readNotes();
    return json(publicNotes(notes));
  } catch (err) {
    console.error('notes read failed', err);
    return json({ error: 'Could not load the notes right now.' }, 500);
  }
}

export async function POST(request) {
  const raw = await request.text();
  if (raw.length > 12000) return json({ error: 'The notes are too long to save.' }, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: 'Something went wrong. Please try again.' }, 400); }
  try {
    const result = await saveNotes({ text: body.text, who: body.who, undo: body.action === 'undo' });
    if (result.error) return json({ error: result.error }, 409);
    return json(publicNotes(result.notes));
  } catch (err) {
    console.error('notes save failed', err);
    return json({ error: 'Could not save the notes. Please try again.' }, 500);
  }
}
