(() => {
  'use strict';

  const state = { plan: null, board: null, ideas: [], filter: 'All', dragging: false, sortables: [], flipped: new Set() };
  const startedAt = Date.now();

  // Small DOM helper: never uses innerHTML, so anything people type stays plain text.
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === undefined || value === null || value === false) continue;
      if (key === 'class') node.className = value;
      else if (key === 'style') node.setAttribute('style', value);
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value);
    }
    for (const child of children.flat()) {
      if (child === undefined || child === null || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  function timeAgo(iso) {
    const then = new Date(iso).getTime();
    if (!then) return '';
    const mins = Math.round((Date.now() - then) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins} min ago`;
    const hours = Math.round(mins / 60);
    if (hours < 24) return `${hours} hr ago`;
    const days = Math.round(hours / 24);
    if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  function linkHost(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return 'link'; }
  }

  function safeHref(url) {
    try {
      const u = new URL(url);
      return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null;
    } catch { return null; }
  }

  // Who you are is kept three ways, because some phone browsers (in-app browsers,
  // private tabs) forget local storage between visits: the ?me= part of the address,
  // a cookie and local storage. Any one of them is enough to skip the picker.
  let linkName = '';

  function readCookie() {
    const m = document.cookie.match(/(?:^|;\s*)trip-name=([^;]*)/);
    try { return m ? decodeURIComponent(m[1]) : ''; } catch { return ''; }
  }

  function myName() {
    if (linkName) return linkName;
    let stored = '';
    try { stored = localStorage.getItem('trip-name') || ''; } catch { /* ignore */ }
    return stored || readCookie();
  }

  function codeFor(name) {
    const person = people().find((p) => p.name === name);
    return person ? person.code : '';
  }

  function keepInAddress(name) {
    const code = codeFor(name);
    const params = new URLSearchParams(location.search);
    if (code) params.set('me', code); else params.delete('me');
    const rest = params.toString();
    history.replaceState(null, '', location.pathname + (rest ? `?${rest}` : '') + location.hash);
  }

  function setName(name) {
    const clean = String(name).trim();
    linkName = codeFor(clean) ? clean : '';
    try { localStorage.setItem('trip-name', clean); } catch { /* ignore */ }
    try { document.cookie = `trip-name=${encodeURIComponent(clean)}; max-age=34560000; path=/; SameSite=Lax; Secure`; } catch { /* ignore */ }
    keepInAddress(clean);
    renderWho();
  }

  // ---------- Who is this? (personal links and a one-time picker) ----------
  function people() {
    return (state.plan && state.plan.people) || [];
  }

  function nameFromLink() {
    // A personal link (?me=kate) always wins, and stays in the address so a bookmark or reload keeps it.
    const code = (new URLSearchParams(location.search).get('me') || '').toLowerCase();
    const person = code && people().find((p) => p.code === code);
    if (person) { setName(person.name); return; }
    const known = myName();
    if (known) setName(known); // copy a remembered name into the cookie and the address too
  }

  function renderWho() {
    const chip = document.getElementById('who-chip');
    if (!chip) return;
    const name = myName();
    chip.hidden = !name;
    chip.textContent = name ? `\u{1F44B} ${name} \u00b7 change` : '';
  }

  function openPicker() {
    const picker = document.getElementById('picker');
    const choose = (name) => { setName(name); picker.hidden = true; if (state.board && state.plan) renderPlan(); };
    document.getElementById('picker-buttons').replaceChildren(
      ...people().map((p) => el('button', { type: 'button', class: 'btn pick', onclick: () => choose(p.name) }, p.name)),
      el('button', { type: 'button', class: 'btn pick quiet', onclick: () => choose('Family') }, 'Someone else'));
    picker.hidden = false;
    const first = picker.querySelector('button');
    if (first) first.focus();
  }

  function setupWho() {
    nameFromLink();
    renderWho();
    document.getElementById('who-chip').addEventListener('click', openPicker);
    if (!myName() && people().length) openPicker();
  }

  function toast(text, isError) {
    const t = document.getElementById('toast');
    t.textContent = text;
    t.className = `toast show${isError ? ' err' : ''}`;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => { t.className = 'toast'; }, 3500);
  }

  function baseOfLane(lane) {
    if (!state.plan || lane === 'inbox') return null;
    const day = state.plan.days.find((d) => String(d.day) === String(lane));
    return day ? state.plan.bases.find((b) => b.id === day.base) : null;
  }

  // A picture for a card: the link's own preview picture, or a soft colored tile with an emoji.
  function picture(card, color, big) {
    const fallback = () => el('div', { class: `pic fallback${big ? ' big' : ''}`, style: `--pic-color:${color || '#1f9e95'}`, 'aria-hidden': 'true' }, card.emoji || '\u{1F4A1}');
    const src = card.image && (String(card.image).startsWith('https://') || String(card.image).startsWith('/api/photo?')) ? card.image : '';
    if (!src) return fallback();
    const img = el('img', { class: `pic${big ? ' big' : ''}`, src, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer', decoding: 'async', width: big ? null : 56, height: big ? 150 : 56 });
    img.addEventListener('error', () => img.replaceWith(fallback()), { once: true });
    return img;
  }

  // ---------- Board (the day-by-day cards) ----------
  // Each activity is a two-sided card. Tap it to flip it over; the back has the details and the Must-do switch.
  function flip(cardId, li) {
    const on = !state.flipped.has(cardId);
    if (on) state.flipped.add(cardId); else state.flipped.delete(cardId);
    li.classList.toggle('flipped', on);
    li.setAttribute('aria-expanded', String(on));
  }

  function activityCard(card, lane) {
    const base = baseOfLane(lane);
    const color = base ? base.color : '#c46fa6';
    const href = card.link && safeHref(card.link);
    const flipped = state.flipped.has(card.id);
    const li = el('li', {
      class: `act${card.must ? ' must' : ''}${card.source === 'idea' ? ' from-idea' : ''}${flipped ? ' flipped' : ''}`,
      'data-id': card.id, tabindex: '0', role: 'button', 'aria-expanded': String(flipped),
      'aria-label': `${card.title}${card.must ? ', must-do' : ''}. Tap to flip for details.`,
    });
    const front = el('div', { class: 'face front' },
      picture(card, color),
      el('div', { class: 'act-body' },
        el('div', { class: 'act-title' }, card.title),
        card.summary ? el('div', { class: 'act-sub' }, card.summary) : null,
        el('div', { class: 'act-foot' },
          card.must ? el('span', { class: 'must-mark' }, '\u2605 Must-do') : null,
          card.source === 'idea' ? el('span', { class: 'by' }, `Idea from ${card.by || 'someone'}`) : null)),
      el('span', { class: 'grip', 'aria-hidden': 'true', title: 'Drag to move' }, '\u2807'));
    const back = el('div', { class: 'face back' },
      el('div', { class: 'act-title' }, card.title),
      card.summary ? el('p', { class: 'act-summary' }, card.summary) : null,
      card.note ? el('p', { class: 'act-note' }, card.note) : null,
      el('div', { class: 'back-foot' },
        mustSwitch(card),
        href ? el('a', { class: 'back-link', href, target: '_blank', rel: 'noopener noreferrer nofollow' }, 'Open link \u2197') : null,
        el('button', { type: 'button', class: 'act-remove', onclick: (e) => { e.stopPropagation(); removeCard(card); } }, 'Remove')));
    li.append(el('div', { class: 'act-inner' }, front, back));
    li.addEventListener('click', (e) => {
      if (e.target.closest('a, button, .must-switch')) return;
      flip(card.id, li);
    });
    li.addEventListener('keydown', (e) => {
      if (e.target !== li || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      flip(card.id, li);
    });
    return li;
  }

  function mustSwitch(card) {
    return el('button', {
      type: 'button', role: 'switch', class: `must-switch${card.must ? ' on' : ''}`, 'aria-checked': String(Boolean(card.must)),
      onclick: (e) => { e.stopPropagation(); setMust(card.id, !card.must); },
    }, el('span', { class: 'knob', 'aria-hidden': 'true' }), card.must ? 'Must-do' : 'Make it a must-do');
  }

  function laneList(lane) {
    const ids = (state.board && state.board.lanes[lane]) || [];
    return el('ul', { class: 'lane', 'data-lane': lane, 'aria-label': lane === 'inbox' ? 'New ideas' : `Day ${lane} activities` },
      ids.map((id) => state.board.cards[id]).filter(Boolean).map((card) => activityCard(card, lane)));
  }

  function renderChangeBar() {
    const bar = document.getElementById('change-bar');
    const b = state.board;
    if (!b) { bar.replaceChildren(el('div', { class: 'change-text' }, 'Loading the plan\u2026')); return; }
    const latest = b.history[0];
    bar.replaceChildren(
      el('div', { class: 'change-text' },
        b.lastUndo ? `${b.lastUndo.text} (${timeAgo(b.lastUndo.at)})`
          : latest ? `Last change: ${latest.text}, ${timeAgo(latest.at)}`
            : ''),
      el('div', { class: 'change-actions' },
        el('button', { type: 'button', class: 'who-link', onclick: openPicker }, myName() ? `You're ${myName()}` : 'Who are you?'),
        b.canUndo ? el('button', { type: 'button', class: 'btn small', onclick: undoLast }, '\u21A9 Undo last change') : null,
        b.history.length ? el('details', { class: 'history' }, el('summary', {}, 'Recent changes'),
          el('ul', {}, b.history.map((h) => el('li', {}, `${h.text} \u00b7 ${timeAgo(h.at)}`)))) : null));
  }

  function renderPlan() {
    const plan = state.plan;
    document.getElementById('intro').textContent = '';
    document.getElementById('status').textContent = plan.status || 'Draft';
    if (plan.updated) {
      const d = new Date(`${plan.updated}T12:00:00`);
      document.getElementById('updated').textContent =
        `Plan last updated ${d.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}`;
    }
    document.getElementById('base-jump').replaceChildren(...plan.bases.map((b) =>
      el('a', { href: `#base-${b.id}` }, el('span', { class: 'dot', style: `background:${b.color}` }), `${b.name} \u00b7 ${b.nights} nights`)));

    let night = 1;
    const nightLabels = {};
    plan.bases.forEach((b) => {
      const last = night + b.nights - 1;
      nightLabels[b.id] = b.nights === 1 ? `Night ${night}` : `Nights ${night}\u2013${last}`;
      night = last + 1;
    });
    document.getElementById('stat-bases').textContent = String(plan.bases.length);
    document.getElementById('stat-days').textContent = String(plan.days.length);

    renderChangeBar();
    const inboxCount = state.board ? state.board.lanes.inbox.length : 0;
    document.getElementById('inbox').replaceChildren(
      el('div', { class: 'inbox-head' },
        el('h3', {}, 'New ideas waiting for a day'),
        el('p', { class: 'muted small' }, inboxCount ? 'Drag one onto a day. Must-dos need a day before the plan is done.' : 'New ideas land here first. Drag a card back here to take it off a day.')),
      laneList('inbox'));

    renderChanges();

    document.getElementById('bases').replaceChildren(...plan.bases.map((base) => {
      const days = plan.days.filter((d) => d.base === base.id);
      return el('section', { class: 'base', id: `base-${base.id}`, style: `--base-color:${base.color}` },
        el('div', { class: 'card base-head' },
          el('div', {},
            el('p', { class: 'eyebrow', style: `color:${base.color}` }, base.country),
            el('h3', {}, base.name),
            el('p', { class: 'base-meta' }, el('span', { class: 'nights' }, `${base.nights} nights`), nightLabels[base.id]),
            hotelSummary(base))),
        el('div', { class: 'days' }, days.map((day) =>
          el('div', { class: 'card day', style: `--leg-color:${base.color}`, id: `day-${day.day}` },
            el('div', { class: 'day-top' },
              el('span', { class: 'day-num' }, `Day ${day.day}`),
              el('span', { class: 'day-place' }, dayDate(day.day))),
            el('h3', {}, day.title),
            laneList(String(day.day)),
            day.kids ? el('p', { class: 'kids' }, day.kids) : null,
            stayRow(base, day.day, day.day === plan.days.length)))),
        savedBlock(base));
    }));

    setupDragging();
  }

  // Places saved in North that fit near this stop but aren't on a day.
  function savedBlock(base) {
    const list = base.saved || [];
    if (!list.length) return null;
    return el('div', { class: 'saved-gallery' },
      el('h4', {}, `Saved nearby in ${base.name}`),
      el('ul', { class: 'saved-list' }, list.map((p) => el('li', { class: 'saved-card' },
        el('a', { href: p.url, target: '_blank', rel: 'noopener noreferrer' },
          p.image ? el('img', { class: 'saved-pic', src: p.image, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer', onerror: (e) => { e.target.replaceWith(el('div', { class: 'saved-pic none' }, p.emoji || '\u{1F4CD}')); } })
            : el('div', { class: 'saved-pic none' }, p.emoji || '\u{1F4CD}'),
          el('div', { class: 'saved-body' },
            el('span', { class: 'saved-name' }, p.name),
            p.note ? el('span', { class: 'saved-note' }, p.note) : null,
            el('span', { class: 'saved-open' }, 'Open in North \u2197')))))));
  }

  // Date and weekday for a day, once a trip start date is set in itinerary.json (tripStart, YYYY-MM-DD).
  function dayDate(n) {
    const start = state.plan && state.plan.tripStart;
    if (!start) return 'Date TBD';
    const d = new Date(`${start}T12:00:00`);
    if (Number.isNaN(d.getTime())) return 'Date TBD';
    d.setDate(d.getDate() + n - 1);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  // A hotel's photo from its own page, or a soft placeholder when there isn't one.
  function hotelPhoto(h) {
    const src = h.image && safeHref(h.image);
    if (!src) return el('div', { class: 'stay-photo none', 'aria-hidden': 'true' }, '\u{1F3E8}');
    const img = el('img', { class: 'stay-photo', src, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' });
    img.addEventListener('error', () => img.replaceWith(el('div', { class: 'stay-photo none', 'aria-hidden': 'true' }, '\u{1F3E8}')));
    return img;
  }

  function hotelLink(h) {
    const href = h.url && safeHref(h.url);
    return href ? el('a', { href, target: '_blank', rel: 'noopener noreferrer nofollow' }, h.name) : h.name;
  }

  // The hotel for a base: the one locked in on the shared board (or in itinerary.json), else null.
  function chosenHotel(base) {
    const hotel = base.hotel || {};
    const list = hotel.suggestions || [];
    const pick = state.board && state.board.hotels ? state.board.hotels[base.id] : undefined;
    if (Number.isInteger(pick) && list[pick]) return { ...list[pick], index: pick, locked: true };
    return hotel.chosen ? { ...hotel.chosen, locked: false } : null;
  }

  // A different hotel picked for one night, if any.
  function nightHotel(base, day) {
    const list = (base.hotel && base.hotel.suggestions) || [];
    const pick = state.board && state.board.hotels ? state.board.hotels[`${base.id}@${day}`] : undefined;
    return Number.isInteger(pick) && list[pick] ? { ...list[pick], index: pick, locked: true } : null;
  }

  // The hotel for a night: a pick for that night, else the night before's, else the stop's own.
  function hotelForNight(base, day) {
    let current = chosenHotel(base);
    for (const d of state.plan.days.filter((x) => x.base === base.id && x.day <= day)) {
      const own = nightHotel(base, d.day);
      if (own) current = own;
    }
    return current;
  }

  const openNights = new Set();

  // The hotel section at the bottom of each day. The first night at a stop shows the suggestions;
  // later nights say "same as last night" with a way to add a different hotel for that night.
  function stayRow(base, day, checkOut) {
    const days = state.plan.days.filter((d) => d.base === base.id);
    const first = days.length && days[0].day === day;
    const own = nightHotel(base, day);
    if (checkOut) {
      const h = hotelForNight(base, day - 1);
      return el('div', { class: 'stay same' },
        el('div', { class: 'stay-head' },
          el('span', { class: 'stay-icon', 'aria-hidden': 'true' }, '\u{1F3E8}'),
          el('span', { class: 'stay-label' }, 'Check out today')),
        el('span', { class: 'stay-note' }, h ? el('span', {}, 'Check out of ', hotelLink(h), '.') : 'Check out of last night\u2019s hotel.'));
    }
    if (first) return stayPicker(base, null, false);
    if (own) return stayChosen(base, own, day, false);
    if (openNights.has(day)) return stayPicker(base, day, false);
    const prev = hotelForNight(base, day - 1);
    return el('div', { class: 'stay same' },
      el('div', { class: 'stay-head' },
        el('span', { class: 'stay-icon', 'aria-hidden': 'true' }, '\u{1F3E8}'),
        el('span', { class: 'stay-label' }, 'Tonight\u2019s hotel'),
        el('span', { class: 'stay-same-badge' }, 'Same as last night')),
      prev ? el('div', { class: 'stay-name' }, hotelLink(prev)) : null,
      el('button', { type: 'button', class: 'stay-change', onclick: () => { openNights.add(day); renderPlan(); } }, 'Add a new hotel for tonight'));
  }

  function stayChosen(base, chosen, day, checkOut) {
    const label = 'Tonight\u2019s hotel';
    return el('div', { class: 'stay chosen' },
      el('div', { class: 'stay-head' },
        el('span', { class: 'stay-icon', 'aria-hidden': 'true' }, '\u{1F3E8}'),
        el('span', { class: 'stay-label' }, label),
        el('span', { class: 'stay-badge' }, day ? '\u2713 New hotel tonight' : '\u2713 Locked in')),
      hotelPhoto(chosen),
      el('div', { class: 'stay-name' }, hotelLink(chosen)),
      day ? el('button', { type: 'button', class: 'stay-change', onclick: () => lockHotel(base, null, day) }, 'Same as last night instead')
        : (chosen.locked ? el('button', { type: 'button', class: 'stay-change', onclick: () => lockHotel(base, null) }, 'Change hotel') : null));
  }

  function stayPicker(base, day, checkOut) {
    const hotel = base.hotel || {};
    if (!day) {
      const chosen = chosenHotel(base);
      if (chosen) return stayChosen(base, chosen, null, false);
    }
    const label = 'Tonight\u2019s hotel';
    const list = (hotel.suggestions || []).slice(0, 3);
    return el('div', { class: 'stay open' },
      el('div', { class: 'stay-head' },
        el('span', { class: 'stay-icon', 'aria-hidden': 'true' }, '\u{1F3E8}'),
        el('span', { class: 'stay-label' }, label),
        el('span', { class: 'stay-tbd' }, day ? 'New hotel tonight' : 'Not booked yet')),
      el('div', { class: 'stay-swipe' },
        el('ul', { class: 'stay-list' }, list.map((h, i) => el('li', { class: 'stay-sugg' },
          hotelPhoto(h),
          el('div', { class: 'stay-sugg-body' },
            el('div', { class: 'stay-sugg-top' },
              el('span', { class: 'sugg' }, `Suggestion ${i + 1} of ${list.length}`),
              el('button', { type: 'button', class: 'stay-lock', onclick: () => lockHotel(base, i, day) }, 'Lock in')),
            el('span', { class: 'stay-name' }, hotelLink(h)),
            h.note ? el('span', { class: 'stay-note' }, h.note) : null)))),
        null),
      day ? el('button', { type: 'button', class: 'stay-change', onclick: () => { openNights.delete(day); renderPlan(); } }, 'Keep same as last night') : null);
  }

  async function lockHotel(base, index, night) {
    const list = (base.hotel && base.hotel.suggestions) || [];
    const question = night
      ? (index === null
        ? `Set Day ${night} back to the same hotel as the night before? Everyone will see the change.`
        : `Lock in ${list[index].name} from Day ${night} on? Everyone will see it, and Undo puts it back.`)
      : (index === null
        ? `Go back to hotel suggestions for ${base.name}? Everyone will see the change.`
        : `Lock in ${list[index].name} for the ${base.name} nights? Everyone will see it, and Undo puts it back.`);
    if (!window.confirm(question)) return;
    try {
      state.board = await boardRequest(night ? { action: 'hotel', base: base.id, index, night } : { action: 'hotel', base: base.id, index });
      if (night) openNights.delete(night);
      toast(index === null ? `Back to suggestions for ${base.name}` : `Locked in ${list[index].name}`);
    } catch (err) {
      toast(err.message, true);
    }
    renderPlan();
    renderIdeas();
  }

  function hotelSummary(base) {
    const chosen = chosenHotel(base);
    return el('p', { class: 'muted', style: 'margin:0' }, chosen ? el('span', {}, 'Staying at ', hotelLink(chosen)) : 'Hotel not booked yet. Suggestions are at the bottom of the first day here.');
  }

  const CHANGE_LABELS = { waiting: ['Waiting', 'wait'], done: ['Done', 'ok'], declined: ['Not doing', 'no'], needs_ok: ['Needs a decision', 'ask'] };

  function renderChanges() {
    const box = document.getElementById('changes');
    const list = (state.board && state.board.changes) || [];
    box.hidden = !list.length;
    if (!list.length) { box.replaceChildren(); return; }
    box.replaceChildren(
      el('div', { class: 'inbox-head' },
        el('h3', {}, 'Suggested changes'),
        el('p', { class: 'muted small' }, 'Changes to the plan that someone asked for, and what happened.')),
      el('ul', { class: 'change-list' }, list.map((c) => {
        const [label, tone] = CHANGE_LABELS[c.status] || CHANGE_LABELS.waiting;
        return el('li', {},
          el('div', { class: 'change-top' },
            el('span', { class: `status ${tone}` }, label),
            el('span', { class: 'muted small' }, `${c.by || 'Someone'} \u00b7 ${timeAgo(c.at)}`)),
          el('p', { class: 'change-text-line' }, c.text),
          c.note ? el('p', { class: 'act-note' }, c.note) : null);
      })));
  }

  function setupDragging() {
    state.sortables.forEach((s) => s.destroy());
    state.sortables = [];
    if (!window.Sortable || !state.board) return;
    document.querySelectorAll('.lane').forEach((ul) => {
      state.sortables.push(window.Sortable.create(ul, {
        group: 'board',
        animation: 160,
        delay: 220,
        delayOnTouchOnly: true,
        touchStartThreshold: 6,
        emptyInsertThreshold: 24,
        filter: 'a, button',
        preventOnFilter: false,
        ghostClass: 'act-ghost',
        chosenClass: 'act-chosen',
        onStart: () => { state.dragging = true; },
        onEnd: (evt) => {
          state.dragging = false;
          if (evt.from === evt.to && evt.oldIndex === evt.newIndex) return;
          moveCard(evt.item.dataset.id, evt.to.dataset.lane, evt.newIndex);
        },
      }));
    });
  }

  async function boardRequest(body) {
    const res = await fetch('/api/board', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, who: myName() }),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.lanes) throw new Error(out.error || 'Could not save that. Please try again.');
    return out;
  }

  async function moveCard(cardId, toLane, toIndex) {
    try {
      state.board = await boardRequest({ action: 'move', cardId, toLane, toIndex });
      toast(toLane === 'inbox' ? 'Moved to New ideas' : `Moved to Day ${toLane}`);
    } catch (err) {
      toast(err.message, true);
    }
    renderPlan();
    renderIdeas();
  }

  async function undoLast() {
    try {
      state.board = await boardRequest({ action: 'undo' });
      toast('Put back the last change');
    } catch (err) {
      toast(err.message, true);
    }
    renderPlan();
    renderIdeas();
  }

  async function removeCard(card) {
    if (!window.confirm(`Remove \u201c${card.title}\u201d from the trip plan? Everyone will see it, and Undo puts it back.`)) return;
    try {
      state.board = await boardRequest({ action: 'remove', cardId: card.id });
      toast(`Removed \u201c${card.title}\u201d`);
    } catch (err) {
      toast(err.message, true);
    }
    renderPlan();
    renderIdeas();
  }

  async function setMust(cardId, value) {
    try {
      state.board = await boardRequest({ action: 'must', cardId, value });
      const lane = Object.keys(state.board.lanes).find((l) => state.board.lanes[l].includes(cardId));
      toast(value ? (lane === 'inbox' ? 'Marked as a must-do. Give it a day.' : 'Marked as a must-do') : 'No longer a must-do');
    } catch (err) {
      toast(err.message, true);
    }
    renderPlan();
    renderIdeas();
  }

  async function loadBoard() {
    try {
      const res = await fetch('/api/board', { cache: 'no-store' });
      const data = await res.json();
      if (data.lanes) state.board = data;
    } catch { /* keep what we have */ }
  }

  // ---------- Map ----------
  function lazyMap() {
    const box = document.getElementById('trip-map');
    if (!('IntersectionObserver' in window)) { renderMap(); return; }
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      renderMap();
    }, { rootMargin: '400px' });
    seen.observe(box);
  }

  function renderMap() {
    if (!window.L) return;
    const plan = state.plan;
    const map = L.map('trip-map', { scrollWheelZoom: false });
    // Esri's street map labels places in English, in Korea and Japan too.
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles &copy; Esri',
    }).addTo(map);
    const colors = Object.fromEntries(plan.bases.map((b) => [b.id, b.color]));
    const points = [];
    plan.mapStops.forEach((stop) => {
      const color = colors[stop.base] || '#1f9e95';
      const size = stop.kind === 'base' ? 34 : 22;
      const base = plan.bases.find((b) => b.id === stop.base);
      const label = stop.kind === 'base' ? String(plan.bases.indexOf(base) + 1) : '';
      const html = `<div class="pin" style="background:${color};width:${size}px;height:${size}px"><b>${label}</b></div>`;
      const icon = L.divIcon({ html, className: '', iconSize: [size, size], iconAnchor: [size / 2, size] });
      const popup = el('div', {}, el('strong', {}, stop.name), el('br'),
        stop.kind === 'base' ? `Home base \u00b7 ${base.nights} nights` : `Day trip from ${base.name}`);
      L.marker([stop.lat, stop.lng], { icon, title: stop.name }).addTo(map).bindPopup(popup);
      points.push([stop.lat, stop.lng]);
    });
    if (plan.route) L.polyline(plan.route, { color: '#c46fa6', weight: 3, dashArray: '8 8', opacity: 0.8 }).addTo(map);
    map.fitBounds(points, { padding: [30, 30] });
    document.getElementById('legend').replaceChildren(...plan.bases.map((b, i) =>
      el('span', {}, el('i', { style: `background:${b.color}` }), `${i + 1}. ${b.name}`)),
    el('span', { class: 'muted' }, 'Small pins are day trips \u00b7 dashed line is the travel route'));
  }

  // ---------- Ideas wall ----------
  const FILTERS = ['All', 'Must-do', 'Waiting for a day', 'Seoul', 'Gyeongju', 'Busan', 'Okinawa'];

  function laneOfIdea(idea) {
    if (!state.board) return null;
    const ids = Object.keys(state.board.cards).filter((id) => id === `i-${idea.id}` || id.startsWith(`i-${idea.id}-`));
    const lanes = ids.map((id) => Object.keys(state.board.lanes).find((l) => state.board.lanes[l].includes(id))).filter(Boolean);
    return { ids, lanes };
  }

  function ideaStatus(idea) {
    const where = laneOfIdea(idea);
    if (!where || !where.lanes.length) return { text: 'Being sorted', tone: 'wait', waiting: true };
    const days = [...new Set(where.lanes.filter((l) => l !== 'inbox'))].sort((a, b) => a - b);
    if (!days.length) return { text: 'Waiting for a day', tone: 'wait', waiting: true };
    return { text: days.length === 1 ? `Added to Day ${days[0]}` : `Added to Days ${days.join(', ')}`, tone: 'ok', day: days[0] };
  }

  function setFilter(name) {
    state.filter = name;
    renderIdeas();
  }

  function renderIdeas() {
    document.getElementById('stat-ideas').textContent = String(state.ideas.filter((i) => i.type !== 'change').length);
    document.getElementById('idea-filters').replaceChildren(...FILTERS.map((f) =>
      el('button', {
        type: 'button', class: `leg-tab${state.filter === f ? ' on' : ''}`, 'aria-pressed': String(state.filter === f),
        onclick: () => setFilter(f),
      }, f)));

    if (state.filter === 'Must-do') { renderMustDos(); return; }
    const list = state.ideas.filter((i) => i.type !== 'change').filter((i) => {
      if (state.filter === 'All') return true;
      if (state.filter === 'Waiting for a day') return ideaStatus(i).waiting;
      return i.place === state.filter;
    });
    const wall = document.getElementById('idea-wall');
    if (!list.length) {
      wall.replaceChildren(el('div', { class: 'card empty' },
        el('p', { style: 'font-size:1.6rem;margin:0' }, '\u{1F33A}'),
        el('p', {}, state.ideas.length ? 'No ideas here yet.' : 'No ideas yet. Be the first!')));
      return;
    }
    wall.replaceChildren(...list.map((i) => {
      const where = laneOfIdea(i);
      const card = where && where.ids.length ? state.board.cards[where.ids[0]] : null;
      const status = ideaStatus(i);
      const href = i.link && safeHref(i.link);
      const title = (card && card.title) || i.linkTitle || (i.kind === 'link' ? linkHost(i.link) : String(i.idea).split('\n')[0].slice(0, 80));
      const summary = card && card.summary;
      const pic = picture({ image: (card && card.image) || i.image, emoji: (card && card.emoji) || '\u{1F4A1}' }, '#c46fa6', true);
      return el('article', { class: 'card idea' },
        pic,
        el('div', { class: 'idea-inner' },
          el('div', { class: 'idea-top' },
            el('span', { class: 'idea-who' }, i.name),
            el('span', { class: 'idea-when' }, timeAgo(i.createdAt))),
          el('h4', { class: 'idea-title' }, title),
          summary ? el('p', { class: 'idea-summary' }, summary)
            : el('p', { class: 'idea-summary muted' }, 'A short summary is coming once this is sorted.'),
          el('div', { class: 'idea-tags' },
            el('a', { class: `status ${status.tone}`, href: status.day ? `#day-${status.day}` : '#ideas' }, status.text),
            i.kind === 'list' ? el('span', { class: 'tag list' }, 'Pasted list') : null,
            i.place && i.place !== 'Anywhere' ? el('span', { class: 'tag' }, i.place) : null,
            card && card.must ? el('span', { class: 'must-mark' }, '\u2605 Must-do') : null),
          i.kind === 'list' ? listBody(i.idea) : null,
          href ? el('a', { class: 'link', href, target: '_blank', rel: 'noopener noreferrer nofollow' }, `\u{1F517} ${linkHost(href)}`) : null,
          i.notes ? el('p', { class: 'notes' }, i.notes) : null));
    }));
  }

  // Every must-do card on the plan, whether it came from an idea or from the draft.
  function renderMustDos() {
    const wall = document.getElementById('idea-wall');
    const b = state.board;
    const items = [];
    if (b) Object.keys(b.lanes).forEach((lane) => b.lanes[lane].forEach((id) => { const c = b.cards[id]; if (c && c.must) items.push({ c, lane }); }));
    items.sort((x, y) => (Number(x.lane) || 99) - (Number(y.lane) || 99));
    if (!items.length) {
      wall.replaceChildren(el('div', { class: 'card empty' }, el('p', {}, 'No must-dos yet. Flip a card and switch on Must-do.')));
      return;
    }
    wall.replaceChildren(...items.map(({ c, lane }) => {
      const href = c.link && safeHref(c.link);
      return el('article', { class: 'card idea' },
        picture(c, '#c46fa6', true),
        el('div', { class: 'idea-inner' },
          el('h4', { class: 'idea-title' }, c.title),
          c.summary || c.note ? el('p', { class: 'idea-summary' }, c.summary || c.note) : null,
          el('div', { class: 'idea-tags' },
            lane === 'inbox' ? el('span', { class: 'status wait' }, 'Needs a day') : el('a', { class: 'status ok', href: `#day-${lane}` }, `On Day ${lane}`),
            el('span', { class: 'must-mark' }, '\u2605 Must-do')),
          href ? el('a', { class: 'link', href, target: '_blank', rel: 'noopener noreferrer nofollow' }, `\u{1F517} ${linkHost(href)}`) : null));
    }));
  }

  function listBody(text) {
    const lines = String(text).split(/\r?\n/).filter((l) => l.trim());
    const body = el('p', { class: 'list-text' }, text);
    if (lines.length <= 4) return body;
    return el('details', {}, el('summary', {}, `See all ${lines.length} lines`), body);
  }

  async function loadIdeas() {
    try {
      const res = await fetch('/api/ideas', { cache: 'no-store' });
      const data = await res.json();
      state.ideas = Array.isArray(data.ideas) ? data.ideas : [];
    } catch {
      state.ideas = [];
    }
  }

  async function afterNewIdea(idea) {
    if (idea && !state.ideas.some((i) => i.id === idea.id)) state.ideas.unshift(idea);
    await loadBoard();
    if (state.plan) renderPlan();
    renderIdeas();
  }

  // A single word or address with a dot and no spaces is a link; anything else is a place or a change.
  function looksLikeLink(text) {
    return /^https?:\/\//i.test(text) || /^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(text);
  }

  function setupQuickLink() {
    const form = document.getElementById('quick-link');
    const input = document.getElementById('quick-link-input');
    const msg = document.getElementById('quick-msg');
    const button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      msg.className = 'quick-msg';
      const value = input.value.trim();
      if (!value) {
        msg.textContent = 'Paste a link, name a place, or suggest a change first.';
        msg.classList.add('err');
        input.focus();
        return;
      }
      button.disabled = true;
      button.textContent = 'Adding\u2026';
      try {
        const res = await fetch('/api/ideas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...(looksLikeLink(value) ? { kind: 'link', link: value } : { kind: 'text', idea: value }), name: myName(), website: form.elements.website.value, startedAt: Math.min(startedAt, Date.now() - 4000) }),
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || 'Something went wrong. Please try again.');
        input.value = '';
        msg.textContent = out.idea && out.idea.type === 'change'
          ? 'Thanks! It\u2019s in Suggested changes on the plan below. \u{1F338}'
          : 'Added! It\u2019s in Ideas from the group, and it\u2019ll get a day soon. \u{1F338}';
        msg.classList.add('ok');
        state.filter = 'All';
        await afterNewIdea(out.idea);
      } catch (err) {
        msg.textContent = err.message;
        msg.classList.add('err');
      } finally {
        button.disabled = false;
        button.textContent = 'Add';
      }
    });
  }

  // ---------- Shared notes ----------
  const notesState = { saved: '', timer: null, saving: false, lastTyped: 0, status: '' };

  // A small icon in the corner of the notes box: saved, typing, saving, or a problem.
  const NOTE_ICONS = { saved: ['\u2713', 'Saved'], typing: ['\u2026', 'Typing'], saving: ['\u21BB', 'Saving'], error: ['!', 'Not saved'] };
  function setNotesStatus(kind, detail) {
    const key = `${kind}|${detail || ''}`;
    if (notesState.status === key) return;
    notesState.status = key;
    const box = document.getElementById('notes-status');
    const [icon, label] = NOTE_ICONS[kind] || NOTE_ICONS.saved;
    box.textContent = icon;
    box.className = `notes-icon ${kind}`;
    box.title = detail ? `${label}. ${detail}` : label;
    box.setAttribute('aria-label', box.title);
    const word = document.getElementById('notes-status-word');
    if (word) word.textContent = label;
  }

  function showNotes(n, keepText) {
    const box = document.getElementById('notes-text');
    const text = n.text || '';
    if (!keepText && box.value !== text) box.value = text;
    notesState.saved = text;
    setNotesStatus('saved', n.updatedAt ? `Last edited by ${n.by || 'someone'}, ${timeAgo(n.updatedAt)}` : '');
    const undo = document.getElementById('notes-undo');
    if (undo.hidden !== !n.canUndo) undo.hidden = !n.canUndo;
  }

  async function notesRequest(body) {
    const res = await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, who: myName() }) });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || typeof out.text !== 'string') throw new Error(out.error || 'Could not save the notes.');
    return out;
  }

  async function saveNotesNow() {
    const box = document.getElementById('notes-text');
    if (box.value === notesState.saved || notesState.saving) return;
    notesState.saving = true;
    setNotesStatus('saving');
    try {
      showNotes(await notesRequest({ text: box.value }), true);
    } catch (err) {
      setNotesStatus('error', err.message);
      toast(err.message, true);
    } finally {
      notesState.saving = false;
    }
  }

  async function setupNotes() {
    const box = document.getElementById('notes-text');
    box.addEventListener('input', () => {
      notesState.lastTyped = Date.now();
      setNotesStatus('typing');
      clearTimeout(notesState.timer);
      notesState.timer = setTimeout(saveNotesNow, 1200);
    });
    box.addEventListener('blur', saveNotesNow);
    document.getElementById('notes-undo').addEventListener('click', async () => {
      try {
        showNotes(await notesRequest({ action: 'undo' }));
        toast('Put back the earlier notes');
      } catch (err) { toast(err.message, true); }
    });
    await loadNotes();
  }

  async function loadNotes() {
    try {
      const res = await fetch('/api/notes', { cache: 'no-store' });
      const n = await res.json();
      if (typeof n.text === 'string') showNotes(n);
    } catch { /* ignore */ }
  }

  // See other people's changes without reloading.
  function busy() {
    const active = document.activeElement;
    if (document.hidden || state.dragging) return true;
    if (Date.now() - notesState.lastTyped < 15000) return true;
    return Boolean(active && active.closest && active.closest('.lane, .change-bar, #notes, #quick-link'));
  }

  function startRefresh() {
    setInterval(async () => {
      if (busy()) return;
      if (document.getElementById('notes-text').value === notesState.saved) loadNotes();
      const before = state.board && state.board.version;
      await loadBoard();
      if (state.board && state.board.version !== before && !busy()) {
        await loadIdeas();
        requestAnimationFrame(() => { renderPlan(); renderIdeas(); });
      }
    }, 30000);
  }

  async function init() {
    setupQuickLink();
    setupNotes();
    const [planRes] = await Promise.all([fetch('/itinerary.json', { cache: 'no-cache' }), loadBoard(), loadIdeas()]);
    state.plan = await planRes.json();
    setupWho();
    renderPlan();
    renderIdeas();
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
    lazyMap();
    startRefresh();
  }

  init().catch((err) => {
    console.error(err);
    document.getElementById('intro').textContent = 'The plan did not load. Try refreshing the page.';
  });
})();
