import { put } from '@vercel/blob';
import { clean, safeLink, fetchPreview } from './_lib.js';
import { withBoard, addIdeaCard } from './_board.js';

const MAX = { name: 40, idea: 600, list: 8000, notes: 800 };
export const PLACES = ['Seoul', 'Gyeongju', 'Busan', 'Okinawa', 'Anywhere'];
const PRIORITIES = ['Must-do', 'Nice to have', 'Just a thought'];
// Words that usually mean "change the plan" rather than "here's a place".
const CHANGE_WORDS = /\b(move|moving|swap|switch|shift|reorder|remove|drop|cut|skip|shorten|extend|lengthen|instead|avoid|replace|earlier|later|rearrange|nights?|flights?|delays?|days? \d+|day before|day after|fewer|less time|more time|slower|rest day)\b/i;

export function sortText(text) {
  return CHANGE_WORDS.test(text) ? 'change' : 'place';
}

// Checks and saves one submission (from the page or the connector), looks up its picture and puts its card in New ideas.
export async function createIdea(body, { selfTest = false } = {}) {
  // "list" is a whole pasted list (for example a summary from someone's own chat), kept as one entry.
  // "link" is a bare link with an optional name.
  // "text" is free text from the top bar: a place, a region, or a change to the plan.
  const kind = ['list', 'link', 'text'].includes(body.kind) ? body.kind : 'idea';
  const name = clean(body.name, MAX.name) || (kind === 'link' || kind === 'text' ? 'Someone' : '');
  const ideaText = kind === 'list' ? clean(body.list, MAX.list) : clean(body.idea, MAX.idea);
  const notes = clean(body.notes, MAX.notes);
  const link = safeLink(body.link);
  const place = PLACES.includes(body.place) ? body.place : 'Anywhere';
  const priority = PRIORITIES.includes(body.priority) ? body.priority : 'Nice to have';

  if (link === null) return { error: 'That link does not look right. Check it and try again.' };
  if (kind === 'link') {
    if (!link) return { error: 'Paste a link first.' };
  } else if (kind === 'text') {
    if (!ideaText) return { error: 'Type a place, a change, or paste a link first.' };
  } else if (!name || !ideaText) {
    return { error: kind === 'list' ? 'Please add your name and paste the list.' : 'Please add your name and the idea.' };
  }
  const urlCount = (`${ideaText} ${notes}`.match(/https?:\/\//gi) || []).length;
  if (urlCount > (kind === 'list' ? 60 : 3)) return { error: 'Please put links in the link box.' };

  const preview = link ? await fetchPreview(link) : {};
  const id = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`;
  // type: "link" (has a link), "place" (a place or region to visit) or "change" (a change to the plan).
  const type = link ? 'link' : (['place', 'change'].includes(body.type) ? body.type : (kind === 'list' ? 'place' : sortText(ideaText)));
  const idea = {
    id, kind, type, name, place, priority, idea: ideaText, link, notes,
    image: preview.image || '', linkTitle: preview.title || '', createdAt: new Date().toISOString(),
  };
  if (body.via) idea.via = clean(body.via, 20);

  // A self-test saves outside the ideas list, so checks never show on the site.
  await put(`${selfTest ? 'selftest' : 'ideas'}/${id}.json`, JSON.stringify(idea), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
  });
  if (!selfTest) {
    try {
      await withBoard((b) => addIdeaCard(b, idea, preview));
    } catch (err) {
      console.error('could not add card', err);
    }
  }
  return { idea };
}
