(() => {
  'use strict';
  const feed = document.getElementById('feed');
  const count = document.getElementById('count');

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

  // One feed in day order: only the social media posts and photos people shared.
  function collect(plan, board) {
    const out = [];
    const dayTitle = {};
    for (const d of plan.days) dayTitle[String(d.day)] = d.title;
    const lanes = Object.keys(board.lanes || {}).filter((l) => l !== 'inbox').sort((a, b) => a - b).concat(['inbox']);
    for (const lane of lanes) {
      for (const id of board.lanes[lane] || []) {
        const c = board.cards[id];
        if (!c) continue;
        const video = c.link ? videoOf(c.link) : null;
        // Only what people shared: social media posts, and photos someone sent in as a link.
        // Place cards keep their pictures on the plan, but those stock photos stay out of this feed.
        const sharedPhoto = !video && c.source === 'idea' && /\.(jpe?g|png|webp|gif|heic)(\?|$)/i.test(c.link || '');
        if (!video && !sharedPhoto) continue;
        out.push({ title: c.title, summary: c.summary, image: sharedPhoto ? c.link : null, link: c.link, video, credit: null, emoji: c.emoji, lane, where: lane === 'inbox' ? 'Waiting for a day' : `Day ${lane} \u00b7 ${dayTitle[lane] || ''}`, by: c.source === 'idea' ? c.by : null });
      }
    }
    return out;
  }

  function tile(item) {
    return el('div', { class: `reel-tile ${item.video ? item.video.kind : ''}` }, el('span', {}, item.emoji || '\u{1F338}'),
      item.video ? el('p', { class: 'reel-tile-note' }, item.video.kind === 'tiktok' ? 'A TikTok photo post. Open it on TikTok to see the photos.' : 'Open the post to see it.') : null);
  }

  function mediaFor(item) {
    if (item.video && item.video.kind === 'youtube' && item.video.id) {
      return el('div', { class: 'reel-media video' }, el('iframe', { 'data-src': `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.video.id)}`, title: item.title, allow: 'encrypted-media; fullscreen; picture-in-picture', allowfullscreen: '' }));
    }
    if (item.image) {
      return el('div', { class: 'reel-media photo' },
        el('img', { class: 'reel-bg', src: item.image, alt: '', 'aria-hidden': 'true', loading: 'lazy', referrerpolicy: 'no-referrer' }),
        el('img', { class: 'reel-img', src: item.image, alt: item.title, loading: 'lazy', referrerpolicy: 'no-referrer', onerror: (e) => { e.target.closest('.reel-media').replaceChildren(tile(item)); } }));
    }
    return el('div', { class: 'reel-media' }, tile(item));
  }

  async function upgradeTikTok(item, node) {
    try {
      const t = await (await fetch(`/api/tiktok?url=${encodeURIComponent(item.link)}`)).json();
      if (!t.id || t.kind === 'photo') return;
      const m = node.querySelector('.reel-media');
      m.className = 'reel-media video';
      m.replaceChildren(el('iframe', { 'data-src': `https://www.tiktok.com/player/v1/${encodeURIComponent(t.id)}?description=0&music_info=0&rel=0`, title: item.title, allow: 'encrypted-media; fullscreen; picture-in-picture', allowfullscreen: '' }));
      node.classList.add('is-video');
      if (node.dataset.near === '1') loadFrames(node);
    } catch { /* keep the tile */ }
  }

  function loadFrames(node) {
    node.querySelectorAll('iframe[data-src]').forEach((f) => { f.src = f.dataset.src; f.removeAttribute('data-src'); });
  }

  function itemNode(item, i, total) {
    const href = item.link && safe(item.link);
    const openLabel = item.video ? (item.video.kind === 'tiktok' ? 'Open on TikTok \u2197' : item.video.kind === 'instagram' ? 'Open on Instagram \u2197' : 'Open video \u2197') : 'Open link \u2197';
    const node = el('section', { class: `reel-item${item.video ? ' is-video' : ''}`, 'data-i': String(i) },
      mediaFor(item),
      el('div', { class: 'reel-info' },
        el('p', { class: 'reel-where' }, item.where),
        el('h2', {}, item.title),
        item.summary ? el('p', { class: 'reel-sum' }, item.summary) : null,
        el('div', { class: 'reel-actions' },
          item.lane && item.lane !== 'inbox' ? el('a', { class: 'reel-btn', href: `/#day-${item.lane}` }, `See it on Day ${item.lane}`) : null,
          href ? el('a', { class: 'reel-open', href: href.toString(), target: '_blank', rel: 'noopener noreferrer' }, openLabel) : null),
        item.credit && item.credit.author ? el('p', { class: 'reel-credit' }, `Photo: ${item.credit.author}`) : null));
    if (item.video && item.video.kind === 'tiktok') upgradeTikTok(item, node);
    return node;
  }

  let nodes = [];
  function current() {
    const h = feed.clientHeight || 1;
    return Math.max(0, Math.min(nodes.length - 1, Math.round(feed.scrollTop / h)));
  }
  function go(i) {
    const n = nodes[Math.max(0, Math.min(nodes.length - 1, i))];
    if (n) n.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function start(items) {
    if (!items.length) { feed.replaceChildren(el('section', { class: 'reel-item reel-loading' }, el('p', {}, 'Nothing here yet.'))); return; }
    nodes = items.map((it, i) => itemNode(it, i, items.length));
    feed.replaceChildren(...nodes);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const n = e.target;
        if (e.isIntersecting) { n.dataset.near = '1'; loadFrames(n); }
      }
    }, { root: feed, rootMargin: '100% 0px 100% 0px', threshold: 0 });
    nodes.forEach((n) => io.observe(n));
    const show = () => { count.textContent = `${current() + 1} / ${nodes.length}`; };
    feed.addEventListener('scroll', show, { passive: true });
    show();
    feed.focus({ preventScroll: true });
  }

  document.addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (['ArrowDown', 'PageDown', 'j', ' '].includes(e.key)) { e.preventDefault(); go(current() + 1); }
    else if (['ArrowUp', 'PageUp', 'k'].includes(e.key)) { e.preventDefault(); go(current() - 1); }
  });

  Promise.all([fetch('/itinerary.json').then((r) => r.json()), fetch('/api/board').then((r) => r.json())])
    .then(([plan, b]) => start(collect(plan, b.board || b)))
    .catch(() => { feed.replaceChildren(el('section', { class: 'reel-item reel-loading' }, el('p', {}, 'The photos did not load. Try refreshing the page.'))); });
})();
