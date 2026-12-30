(() => {
  'use strict';
  const feed = document.getElementById('feed');
  let items = [];
  let filter = 'all';

  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) n.append(kid);
    return n;
  }
  function safe(url) {
    try { const u = new URL(url); return (u.protocol === 'https:' || u.protocol === 'http:') ? u : null; } catch { return null; }
  }
  // What kind of video a link is, if any.
  function videoOf(link) {
    const u = safe(link);
    if (!u) return null;
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') return { kind: 'youtube', id: u.pathname.slice(1).split('/')[0] };
    if (host.endsWith('youtube.com')) {
      const id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)/) || [])[1];
      if (id) return { kind: 'youtube', id };
    }
    if (host.endsWith('tiktok.com')) return { kind: 'tiktok' };
    if (host.endsWith('instagram.com')) return { kind: 'instagram' };
    return null;
  }

  function collect(plan, board) {
    const out = [];
    const dayOf = {};
    const dayTitle = {};
    for (const d of plan.days) dayTitle[String(d.day)] = d.title;
    for (const [lane, ids] of Object.entries(board.lanes || {})) for (const id of ids) dayOf[id] = lane;
    const order = Object.keys(board.lanes || {}).filter((l) => l !== 'inbox').sort((a, b) => a - b).concat(['inbox']);
    for (const lane of order) {
      for (const id of board.lanes[lane] || []) {
        const c = board.cards[id];
        if (!c) continue;
        const video = c.link ? videoOf(c.link) : null;
        if (!c.image && !video) continue;
        out.push({ type: video ? 'video' : 'photo', title: c.title, summary: c.summary, image: c.image, link: c.link, video, credit: c.credit, emoji: c.emoji, lane, dayTitle: dayTitle[lane], by: c.source === 'idea' ? c.by : null });
      }
    }
    for (const base of plan.bases) {
      const first = plan.days.find((d) => d.base === base.id);
      for (const h of (base.hotel && base.hotel.suggestions) || []) {
        if (!h.image) continue;
        out.push({ type: 'hotel', title: h.name, summary: h.note, image: h.image, link: h.url, lane: first ? String(first.day) : null, dayTitle: `Hotel idea for ${base.name}` });
      }
    }
    return out;
  }

  function media(item) {
    if (item.video && item.video.kind === 'youtube' && item.video.id) {
      return el('div', { class: 'm-frame video' },
        el('iframe', { src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.video.id)}`, title: item.title, loading: 'lazy', allow: 'encrypted-media; picture-in-picture', allowfullscreen: '' }));
    }
    const href = item.link && safe(item.link);
    const label = item.video ? (item.video.kind === 'tiktok' ? 'Watch on TikTok' : item.video.kind === 'instagram' ? 'Open on Instagram' : 'Watch the video') : null;
    const inner = item.image
      ? el('img', { src: item.image, alt: item.title, loading: 'lazy', referrerpolicy: 'no-referrer', onerror: (e) => { e.target.replaceWith(el('div', { class: 'm-tile' }, item.emoji || '\u{1F338}')); } })
      : el('div', { class: `m-tile ${item.video ? item.video.kind : ''}` }, el('span', { class: 'm-tile-emoji' }, item.emoji || '\u{1F3AC}'));
    const frame = el('div', { class: `m-frame${item.video ? ' is-video' : ''}` }, inner,
      label ? el('span', { class: 'm-play' }, '\u25B6 ', label) : null);
    return href && item.video ? el('a', { href: href.toString(), target: '_blank', rel: 'noopener noreferrer', class: 'm-link' }, frame) : frame;
  }

  // TikTok posts: ask the site's own lookup for the video id, then swap the tile for TikTok's player.
  async function upgradeTikTok(item, node) {
    try {
      const r = await fetch(`/api/tiktok?url=${encodeURIComponent(item.link)}`);
      const t = await r.json();
      const frame = node.querySelector('.m-frame');
      if (!frame) return;
      if (t.id && t.kind !== 'photo') {
        const player = el('div', { class: 'm-frame video tiktok' },
          el('iframe', { src: `https://www.tiktok.com/player/v1/${encodeURIComponent(t.id)}?description=0&music_info=0&rel=0`, title: item.title, loading: 'lazy', allow: 'encrypted-media; fullscreen; picture-in-picture', allowfullscreen: '' }));
        (frame.closest('.m-link') || frame).replaceWith(player);
      } else if (t.thumbnail && !item.image) {
        const img = frame.querySelector('.m-tile');
        if (img) img.replaceWith(el('img', { src: t.thumbnail, alt: item.title, loading: 'lazy', referrerpolicy: 'no-referrer' }));
      }
    } catch { /* keep the tile */ }
  }

  function card(item) {
    const where = item.lane === 'inbox' ? 'Waiting for a day' : item.type === 'hotel' ? item.dayTitle : `Day ${item.lane} \u00b7 ${item.dayTitle || ''}`;
    const href = item.link && safe(item.link);
    const node = el('article', { class: `m-item ${item.type}` },
      media(item),
      el('div', { class: 'm-body' },
        el('p', { class: 'm-where' }, where),
        el('h2', {}, item.title),
        item.summary ? el('p', { class: 'm-sum' }, item.summary) : null,
        el('div', { class: 'm-actions' },
          item.lane && item.lane !== 'inbox' ? el('a', { class: 'btn small', href: `/#day-${item.lane}` }, `See it on Day ${item.lane}`) : null,
          href ? el('a', { class: 'm-open', href: href.toString(), target: '_blank', rel: 'noopener noreferrer' }, 'Open link \u2197') : null),
        item.credit && item.credit.author ? el('p', { class: 'm-credit' }, `Photo: ${item.credit.author}`) : null,
        item.by ? el('p', { class: 'm-credit' }, `Idea from ${item.by}`) : null));
    if (item.video && item.video.kind === 'tiktok') upgradeTikTok(item, node);
    return node;
  }

  function render() {
    const list = items.filter((i) => filter === 'all' || i.type === filter);
    feed.replaceChildren(...(list.length ? list.map(card) : [el('p', { class: 'media-empty' }, 'Nothing here yet.')]));
  }

  document.querySelectorAll('.media-filters .chip').forEach((b) => b.addEventListener('click', () => {
    filter = b.dataset.f;
    document.querySelectorAll('.media-filters .chip').forEach((x) => x.classList.toggle('on', x === b));
    render();
  }));

  Promise.all([fetch('/itinerary.json').then((r) => r.json()), fetch('/api/board').then((r) => r.json())])
    .then(([plan, b]) => { items = collect(plan, b.board || b); render(); })
    .catch(() => { feed.replaceChildren(el('p', { class: 'media-empty' }, 'The photos did not load. Try refreshing the page.')); });
})();
