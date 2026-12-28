import { BlobPreconditionFailedError } from '@vercel/blob';
import { clean, readBlobJson, writeBlobJson } from './_lib.js';

const NOTES = 'notes/current.json';
const KEEP = 15;

export const SEED_NOTES = `Timing
- Japan's Golden Week is Apr 29 to May 5, 2027. Okinawa gets busy and pricey, so we leave before it.
- Seoul's cherry blossoms are usually best in the first 10 days of April.
- Okinawa in April: about 72\u00b0F, beaches open, quieter than May.

Getting around
- Seoul to Busan: KTX train, about 2\u00be hours.
- Busan to Naha: about 2 hours, only about 2 flights a day.
- Rent a car in Okinawa, with an International Driving Permit.
- US travelers don't need Korea's K-ETA through 2027.

Still to decide
- Dates, and is it about 18 days?
- How old the little one will be
- Which city we fly into
- Splurge stays, simple stays, or a mix?`;

export async function readNotes() {
  const { data, etag } = await readBlobJson(NOTES);
  return { notes: data || { text: SEED_NOTES, updatedAt: null, by: null, previous: [] }, etag, exists: Boolean(data) };
}

export const publicNotes = (n) => ({ text: n.text, updatedAt: n.updatedAt, by: n.by, canUndo: (n.previous || []).length > 0 });

// Saves new notes text, keeping the last few versions so a mistake can be put back.
export async function saveNotes({ text, who, undo = false }) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { notes, etag, exists } = await readNotes();
    const next = { ...notes, previous: [...(notes.previous || [])] };
    if (undo) {
      const prev = next.previous.pop();
      if (!prev) return { error: 'There is no earlier version.' };
      Object.assign(next, { text: prev.text, updatedAt: new Date().toISOString(), by: `${clean(who, 40) || 'Someone'} (put back)` });
    } else {
      const value = String(text ?? '').replace(/\r\n/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').slice(0, 8000);
      if (value === notes.text) return { notes };
      next.previous.push({ text: notes.text, updatedAt: notes.updatedAt, by: notes.by });
      if (next.previous.length > KEEP) next.previous.splice(0, next.previous.length - KEEP);
      Object.assign(next, { text: value, updatedAt: new Date().toISOString(), by: clean(who, 40) || 'Someone' });
    }
    try {
      await writeBlobJson(NOTES, next, exists ? etag : null);
      return { notes: next };
    } catch (err) {
      if (err instanceof BlobPreconditionFailedError) continue;
      throw err;
    }
  }
  return { error: 'Someone else is saving notes right now. Please try again.' };
}
