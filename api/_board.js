import { BlobPreconditionFailedError } from '@vercel/blob';
import seed from './_seed.js';
import processed from './_processed.js';
import photos from './_photos.js';
import plan from './_plan.js';
import cardImages from './_cardimages.js';
import cardSummaries from './_summaries.js';
import { clean, safeLink, readBlobJson, writeBlobJson } from './_lib.js';

const BOARD = 'board/current.json';
const HISTORY_MAX = 40;

export const laneKeys = () => ['inbox', ...seed.days.map(String)];
export const laneLabel = (lane) => (lane === 'inbox' ? 'New ideas' : `Day ${lane}`);

function freshBoard() {
  const copy = JSON.parse(JSON.stringify(seed));
  return { version: 1, updatedAt: new Date().toISOString(), lanes: copy.lanes, cards: copy.cards, applied: [], history: [], lastUndo: null, changes: [] };
}

export function findLane(board, cardId) {
  for (const [lane, ids] of Object.entries(board.lanes)) if (ids.includes(cardId)) return lane;
  return null;
}

function removeCard(board, cardId) {
  for (const ids of Object.values(board.lanes)) {
    const i = ids.indexOf(cardId);
    if (i >= 0) ids.splice(i, 1);
  }
}

function cleanImage(value) {
  return typeof value === 'string' && (value.startsWith('https://') || value.startsWith('/api/photo?')) ? value.slice(0, 800) : '';
}

// Puts each photo listed in _photos.js on its card, once per photo version.
function applyPhotos(board) {
  let changed = false;
  for (const [id, ph] of Object.entries(photos)) {
    const card = board.cards[id];
    const v = Number(ph.v) || 1;
    if (!card || card.photoV === v) continue;
    card.image = `/api/photo?id=${encodeURIComponent(id)}&v=${v}`;
    card.credit = { author: clean(ph.author, 80), license: clean(ph.license, 40), page: safeLink(ph.page) || '' };
    card.photoV = v;
    changed = true;
  }
  return changed;
}

// Puts each official-page picture listed in _cardimages.js on its card, once per version.
function applyCardImages(board) {
  let changed = false;
  for (const [id, ph] of Object.entries(cardImages)) {
    const card = board.cards[id];
    const v = Number(ph.v) || 1;
    if (!card || card.imageV === v) continue;
    const image = cleanImage(ph.image);
    if (!image) continue;
    card.image = image;
    card.credit = { author: clean(ph.source, 60), license: '', page: safeLink(ph.page) || '' };
    card.imageV = v;
    changed = true;
  }
  return changed;
}

function applySummaries(board) {
  let changed = false;
  for (const [id, text] of Object.entries(cardSummaries)) {
    const card = board.cards[id];
    const sentence = clean(text, 240);
    if (!card || !sentence || card.summary === sentence) continue;
    card.summary = sentence;
    changed = true;
  }
  return changed;
}

function cardFromEntry(id, ideaId, p, existing = {}) {
  const card = { ...existing, id, source: 'idea', ideaId };
  card.title = clean(p.title, 80) || existing.title || 'Idea';
  card.summary = clean(p.summary, 240);
  if (p.link !== undefined) card.link = safeLink(p.link) || '';
  if (p.by) card.by = clean(p.by, 40);
  if (p.emoji) card.emoji = clean(p.emoji, 8);
  if (p.image !== undefined) card.image = cleanImage(p.image);
  if (p.note !== undefined) card.note = clean(p.note, 160);
  if (p.must !== undefined) card.must = Boolean(p.must);
  return card;
}

function placeCard(board, cardId, lane) {
  const target = laneKeys().includes(String(lane)) ? String(lane) : 'inbox';
  const current = findLane(board, cardId);
  if (!current) board.lanes[target].push(cardId);
  else if (current === 'inbox' && target !== 'inbox') {
    removeCard(board, cardId);
    board.lanes[target].push(cardId);
  }
}

// Folds in the entries in _processed.js that this board has not applied yet.
const CHANGE_STATUS = ['waiting', 'done', 'declined', 'needs_ok'];

function changeItem(board, id, fallback = {}) {
  let item = board.changes.find((c) => c.id === id);
  if (!item) {
    item = { id, text: clean(fallback.text, 600) || 'Plan change', by: clean(fallback.by, 40) || 'Someone', status: 'waiting', at: new Date().toISOString() };
    board.changes.unshift(item);
  }
  return item;
}

function applyProcessed(board) {
  let changed = false;
  if (!Array.isArray(board.changes)) { board.changes = []; changed = true; }
  for (const lane of laneKeys()) if (!board.lanes[lane]) { board.lanes[lane] = []; changed = true; }
  // A key like "<idea id>@2" is a later revision of an idea's card; it applies once, like any entry.
  for (const [entryKey, p] of Object.entries(processed)) {
    if (board.applied.includes(entryKey)) continue;
    const ideaId = entryKey.split('@')[0];
    const mainId = `i-${ideaId}`;
    if (p.notes && typeof p.notes === 'object') {
      // New wording for card notes; an empty one takes the note off.
      for (const [id, text] of Object.entries(p.notes)) {
        if (!board.cards[id]) continue;
        const t = clean(text, 160);
        if (t) board.cards[id].note = t; else delete board.cards[id].note;
      }
      // New wording for card titles, when a title turned out wrong.
      if (p.titles && typeof p.titles === 'object') {
        for (const [id, text] of Object.entries(p.titles)) {
          const t = clean(text, 120);
          if (board.cards[id] && t) board.cards[id].title = t;
        }
      }
    } else if (Array.isArray(p.remove)) {
      // Cards folded into something else leave the board.
      for (const id of p.remove.slice(0, 40)) {
        if (typeof id !== 'string' || !board.cards[id]) continue;
        removeCard(board, id);
        delete board.cards[id];
      }
    } else if (p.change) {
      // A change to the plan: record its outcome, and make any card moves it calls for (logged, so Undo works).
      const item = changeItem(board, ideaId, p.change);
      if (p.change.text) item.text = clean(p.change.text, 600);
      item.status = CHANGE_STATUS.includes(p.change.status) ? p.change.status : 'done';
      item.note = clean(p.change.note, 300);
      item.doneAt = new Date().toISOString();
      for (const m of Array.isArray(p.moves) ? p.moves.slice(0, 200) : []) {
        moveCard(board, { cardId: String(m.card || ''), toLane: String(m.lane || ''), toIndex: Number.isInteger(m.position) ? m.position - 1 : null, who: 'Claude' });
      }
      if (board.cards[mainId]) { removeCard(board, mainId); delete board.cards[mainId]; }
    } else if (Array.isArray(p.cards) && p.cards.length) {
      // A pasted list split into several cards; the list's own card leaves the board.
      const by = p.by || (board.cards[mainId] && board.cards[mainId].by);
      p.cards.slice(0, 40).forEach((entry, k) => {
        const id = `${mainId}-${k + 1}`;
        board.cards[id] = cardFromEntry(id, ideaId, { by, ...entry }, board.cards[id]);
        placeCard(board, id, entry.lane);
      });
      removeCard(board, mainId);
      delete board.cards[mainId];
    } else {
      board.cards[mainId] = cardFromEntry(mainId, ideaId, p, board.cards[mainId]);
      placeCard(board, mainId, p.lane);
    }
    board.applied.push(entryKey);
    changed = true;
  }
  return changed;
}

// Reads the board, applies any new processing, runs the change, and saves with a retry if two people save at once.
export async function withBoard(mutate) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { data, etag } = await readBlobJson(BOARD);
    const board = data || freshBoard();
    let changed = !data;
    if (applyProcessed(board)) changed = true;
    if (applyPhotos(board)) changed = true;
    if (applyCardImages(board)) changed = true;
    if (applySummaries(board)) changed = true;
    const result = mutate ? mutate(board) : {};
    if (result && result.error) return result;
    if (changed || (result && result.changed)) {
      board.version = (board.version || 0) + 1;
      board.updatedAt = new Date().toISOString();
      try {
        await writeBlobJson(BOARD, board, data ? etag : null);
      } catch (err) {
        if (err instanceof BlobPreconditionFailedError) continue;
        throw err;
      }
    }
    return { board, ...(result || {}) };
  }
  return { error: 'Lots of people are editing right now. Please try again.' };
}

export function publicBoard(board) {
  return {
    version: board.version,
    updatedAt: board.updatedAt,
    lanes: board.lanes,
    cards: board.cards,
    history: board.history.slice(-10).reverse().map(({ at, who, text }) => ({ at, who, text })),
    canUndo: board.history.length > 0,
    lastUndo: board.lastUndo || null,
    changes: (board.changes || []).slice(0, 30),
    hotels: board.hotels || {},
  };
}

function snapshot(board) {
  return { lanes: JSON.parse(JSON.stringify(board.lanes)), musts: Object.values(board.cards).filter((c) => c.must).map((c) => c.id), hotels: { ...(board.hotels || {}) } };
}

function remember(board, who, text, before) {
  board.history.push({ at: new Date().toISOString(), who, text, ...before });
  if (board.history.length > HISTORY_MAX) board.history.splice(0, board.history.length - HISTORY_MAX);
  board.lastUndo = null;
}

export function moveCard(board, { cardId, toLane, toIndex, who }) {
  const card = board.cards[cardId];
  const lane = String(toLane);
  if (!card || !board.lanes[lane]) return { error: 'That card or day was not found. Refresh the page.' };
  if (lane === 'inbox' && card.must) return { error: 'Must-dos stay on a day. Untick Must-do first if it should come off.' };
  const from = findLane(board, cardId);
  const fromIndex = from ? board.lanes[from].indexOf(cardId) : -1;
  const before = snapshot(board);
  removeCard(board, cardId);
  const list = board.lanes[lane];
  const index = Math.max(0, Math.min(Number.isInteger(toIndex) ? toIndex : list.length, list.length));
  list.splice(index, 0, cardId);
  if (from === lane && fromIndex === index) return { changed: false };
  const name = clean(who, 40) || 'Someone';
  const text = from === lane ? `${name} reordered ${laneLabel(lane)}` : `${name} moved \u201c${card.title}\u201d to ${laneLabel(lane)}`;
  remember(board, name, text, before);
  return { changed: true };
}

// Must-do: the card has to stay somewhere in the itinerary.
export function setMust(board, { cardId, value, who }) {
  const card = board.cards[cardId];
  if (!card) return { error: 'That card was not found. Refresh the page.' };
  const want = Boolean(value);
  if (Boolean(card.must) === want) return { changed: false };
  const before = snapshot(board);
  card.must = want;
  const name = clean(who, 40) || 'Someone';
  const lane = findLane(board, cardId);
  remember(board, name, want ? `${name} marked \u201c${card.title}\u201d as a must-do` : `${name} took the must-do off \u201c${card.title}\u201d`, before);
  return { changed: true, needsDay: want && lane === 'inbox' };
}

// Lock in one of a base's suggested hotels for every night there, or (index null) go back to suggestions.
// With a night (a day number), it sets or clears a different hotel for that one night onward.
export function setHotel(board, { base, index, who, night }) {
  const names = (plan.hotels || {})[String(base)];
  const info = (plan.bases || []).find((b) => b.id === String(base));
  if (!names || !info) return { error: 'That stay was not found. Refresh the page.' };
  let key = String(base);
  if (night !== undefined && night !== null) {
    const n = Number(night);
    const day = (plan.days || []).find((d) => d.day === n && d.base === String(base));
    if (!day) return { error: 'That night was not found. Refresh the page.' };
    key = `${base}@${n}`;
  }
  if (!board.hotels) board.hotels = {};
  const current = Number.isInteger(board.hotels[key]) ? board.hotels[key] : null;
  let want = null;
  if (index !== null && index !== undefined) {
    want = Number(index);
    if (!Number.isInteger(want) || want < 0 || want >= names.length) return { error: 'That hotel was not found. Refresh the page.' };
  }
  if (current === want) return { changed: false };
  const before = snapshot(board);
  if (want === null) delete board.hotels[key]; else board.hotels[key] = want;
  const name = clean(who, 40) || 'Someone';
  const where = key === String(base) ? info.name : `night ${key.split('@')[1]} in ${info.name}`;
  const text = want === null
    ? (key === String(base) ? `${name} took the locked-in hotel off ${info.name}` : `${name} set ${where} back to the same hotel as the night before`)
    : `${name} locked in ${names[want]} for ${where}`;
  remember(board, name, text, before);
  return { changed: true };
}

// Takes a card off the plan. It stays in the board's records, so Undo puts it back where it was.
export function removeFromPlan(board, { cardId, who }) {
  const card = board.cards[cardId];
  const lane = findLane(board, cardId);
  if (!card || !lane) return { error: 'That card was not found. Refresh the page.' };
  const before = snapshot(board);
  removeCard(board, cardId);
  const name = clean(who, 40) || 'Someone';
  remember(board, name, `${name} removed \u201c${card.title}\u201d from the plan`, before);
  return { changed: true };
}

export function undo(board, { who }) {
  const entry = board.history.pop();
  if (!entry) return { error: 'There is nothing to undo.' };
  const restored = {};
  const seen = new Set();
  for (const [lane, ids] of Object.entries(entry.lanes || {})) {
    restored[lane] = ids.filter((id) => board.cards[id] && !seen.has(id) && seen.add(id));
  }
  // Cards added since that change stay where they are now.
  for (const [lane, ids] of Object.entries(board.lanes)) {
    for (const id of ids) if (!seen.has(id)) { (restored[lane] = restored[lane] || []).push(id); seen.add(id); }
  }
  board.lanes = restored;
  if (Array.isArray(entry.musts)) {
    const musts = new Set(entry.musts);
    for (const card of Object.values(board.cards)) card.must = musts.has(card.id);
  }
  if (entry.hotels && typeof entry.hotels === 'object') board.hotels = { ...entry.hotels };
  board.lastUndo = { at: new Date().toISOString(), who: clean(who, 40) || 'Someone', text: `Put back: ${entry.text}` };
  return { changed: true };
}

export function addIdeaCard(board, idea, preview) {
  const id = `i-${idea.id}`;
  if (board.cards[id]) return { changed: false };
  if (!Array.isArray(board.changes)) board.changes = [];
  if (idea.type === 'change') {
    if (board.changes.some((c) => c.id === idea.id)) return { changed: false };
    board.changes.unshift({ id: idea.id, text: idea.idea, by: idea.name, status: 'waiting', at: idea.createdAt });
    return { changed: true };
  }
  let title;
  if (idea.kind === 'link') title = preview.title || new URL(idea.link).hostname.replace(/^www\./, '');
  else if (idea.kind === 'list') title = `${idea.name}'s list`;
  else if (idea.kind === 'text') title = idea.idea.split('\n')[0].slice(0, 80);
  else title = idea.idea.split('\n')[0].slice(0, 80);
  board.cards[id] = {
    id, source: 'idea', ideaId: idea.id, title: clean(title, 80), summary: '',
    image: cleanImage(preview.image), link: idea.link || '', by: idea.name, place: idea.place,
    must: idea.priority === 'Must-do',
  };
  board.lanes.inbox.unshift(id);
  return { changed: true };
}
