/* Dispatch: views, routing and interaction. */
(function () {
  'use strict';
  const App = window.App, S = App.store, D = App.date, esc = App.esc;
  const st = () => S.state;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const view = $('#view');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- icons ---------- */
  const P = {
    today: '<path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    explore: '<circle cx="12" cy="12" r="10"/><path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    recall: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/><path d="M12 7v5l3 2"/>',
    stash: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    profile: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    down: '<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zM17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/>',
    layers: '<path d="M12 2L2 7l10 5 10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    up: '<path d="M18 15l-6-6-6 6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    right: '<path d="M9 18l6-6-6-6"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    hole: '<path d="M15 10l5 5-5 5"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>',
    trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
    ul: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    play: '<path d="M7 4.8v14.4a1 1 0 0 0 1.5.86l12-7.2a1 1 0 0 0 0-1.72l-12-7.2A1 1 0 0 0 7 4.8z"/>',
    pause: '<rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/>',
    back10: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/><text x="12.6" y="15.6" text-anchor="middle" font-size="7.6" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="currentColor" stroke="none">10</text>',
    ff: '<path d="M3 6.2v11.6a.8.8 0 0 0 1.25.66L12 13v4.8a.8.8 0 0 0 1.25.66l8.4-5.8a.8.8 0 0 0 0-1.32l-8.4-5.8A.8.8 0 0 0 12 6.2V11L4.25 5.54A.8.8 0 0 0 3 6.2z"/>',
    skip: '<path d="M5 5.2v13.6a.9.9 0 0 0 1.4.75l9.6-6.8a.9.9 0 0 0 0-1.5L6.4 4.45A.9.9 0 0 0 5 5.2z"/><rect x="17" y="4.5" width="2.6" height="15" rx="1"/>'
  };
  const ic = (n, cls) => '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>';
  App.ic = ic;

  /* ---------- helpers ---------- */
  const yearLabel = y => (typeof y !== 'number' ? '' : y < 0 ? -y + ' BC' : y < 1000 ? 'AD ' + y : String(y));
  const trim = (t, n) => { t = String(t || ''); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; };
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400);
  }
  App.toast = toast;
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const itemTitle = item => { const c = App.card(item); return c ? c.title : String(item).replace(/^w:/, ''); };

  /* ---------- the picture: a unique contour map per idea ---------- */
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const topoCache = {};
  function topo(key) {
    key = String(key);
    if (topoCache[key]) return topoCache[key];
    const r = rng(hash(key)), W = 400, H = 240;
    let out = '';
    for (let x = 50; x < W; x += 50) out += '<path class="tg" d="M' + x + ' 0V' + H + '"/>';
    for (let y = 48; y < H; y += 48) out += '<path class="tg" d="M0 ' + y + 'H' + W + '"/>';
    const peaks = 2 + Math.floor(r() * 2);
    for (let p = 0; p < peaks; p++) {
      const cx = 40 + r() * (W - 80), cy = 30 + r() * (H - 60), rings = 7 + Math.floor(r() * 5), step = 11 + r() * 6, base = 6 + r() * 10;
      const ph = [r() * 6.28, r() * 6.28, r() * 6.28], am = [0.12 + r() * 0.12, 0.06 + r() * 0.08, 0.04 + r() * 0.06], sx = 1.1 + r() * 0.5;
      for (let k = 0; k < rings; k++) {
        const rad = base + k * step; let d = '';
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const rr = rad * (1 + am[0] * Math.sin(3 * a + ph[0] + k * 0.15) + am[1] * Math.sin(5 * a + ph[1]) + am[2] * Math.sin(2 * a + ph[2] - k * 0.1));
          d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr * sx).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1);
        }
        out += '<path class="' + (k % 4 === 3 ? 'ti' : 'tc') + '" d="' + d + 'Z"/>';
      }
      out += '<path class="tp" d="M' + cx.toFixed(1) + ' ' + (cy - 6).toFixed(1) + 'l6 10h-12z"/>';
    }
    return (topoCache[key] = '<svg class="topo" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + out + '</svg>');
  }

  function loadPic(el, title) {
    if (!el || !title || el.dataset.loaded) return;
    el.dataset.loaded = '1';
    App.wiki.summary(title).then(s => {
      if (!s || !s.img || !el.isConnected) return;
      const img = new Image();
      img.alt = ''; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
      img.onload = () => img.classList.add('ok');
      img.src = s.img;
      el.insertBefore(img, el.querySelector('.tags'));
    });
  }

  /* ---------- shared fragments ---------- */
  const tagsHTML = c =>
    '<span class="tag subj">' + esc(App.SUBJECTS[c.subject] || '') + '</span>' +
    (c.themes || []).filter(t => App.THEME_SHORT[t]).map(t => '<span class="tag">' + esc(App.THEME_SHORT[t]) + '</span>').join('') +
    (typeof c.year === 'number' ? '<span class="tag">' + esc(yearLabel(c.year)) + '</span>' : '');

  function actionsHTML(id) {
    const e = st().seen[id] || {}, stashed = S.stashesOf(id).length > 0, isCard = !!App.card(id);
    return (isCard ? '<button class="iconbtn" data-act="like" aria-label="Like" aria-pressed="' + !!e.liked + '">' + ic('heart') + '</button>' : '') +
      '<button class="iconbtn" data-act="stash" aria-label="Save to a stash" aria-pressed="' + stashed + '">' + ic('stash') + '</button>' +
      (isCard ? '<button class="iconbtn" data-act="down" aria-label="Show me less like this" aria-pressed="' + !!e.down + '">' + ic('down') + '</button>' : '') +
      (isCard ? '<button class="iconbtn" data-act="listen" aria-label="Listen to this idea" aria-pressed="false">' + ic('headphones') + '</button>' : '');
  }
  /* The narrated part of an idea: every word in a span so it can light up as it is spoken. */
  const wordsHTML = (t, si) => App.narration.words(t).map((w, wi) => '<span class="w" data-w="' + si + ':' + wi + '">' + esc(w) + '</span>').join(' ');
  function listenPill(c) {
    const i = App.audio.info(c.id);
    return '<button class="btn small listen-pill" data-act="listen" data-id="' + esc(c.id) + '">' + ic('headphones') + '<span class="lp-l">Listen</span><span class="lp-d">' + (i ? App.audio.fmt(i.d) : '') + '</span></button>';
  }
  function narratedHTML(c) {
    const segs = App.narration.segments(c); let h = '';
    for (let i = 0; i < segs.length; i++) {
      const k = segs[i][0], t = segs[i][1];
      if (k === 'title') h += '<h2>' + wordsHTML(t, i) + '</h2>' + listenPill(c);
      else if (k === 'hook') h += '<p class="hook">' + wordsHTML(t, i) + '</p>';
      else if (k === 'label' && segs[i + 1] && segs[i + 1][0] === 'fact') { h += '<p class="fact"><b>' + wordsHTML(t, i) + '</b>' + wordsHTML(segs[i + 1][1], i + 1) + '</p>'; i++; }
      else if (k === 'label') h += '<h3><span class="lvl-n">Level 1</span><span>' + wordsHTML(t, i) + '</span></h3>';
      else h += '<p>' + wordsHTML(t, i) + '</p>';
    }
    return h;
  }

  function rowHTML(c) {
    const e = st().seen[c.id];
    return '<button class="row s-' + esc(c.subject) + '" data-act="open" data-id="' + esc(c.id) + '"><span class="rowdot" aria-hidden="true"></span>' +
      '<span class="rowtxt"><b>' + esc(c.title) + '</b><small>' + esc(c.hook) + '</small><em>' + esc(App.SUBJECTS[c.subject] || '') +
      (typeof c.year === 'number' ? ' · ' + esc(yearLabel(c.year)) : '') +
      (c.themes || []).map(t => ' · ' + esc(App.THEME_SHORT[t] || t)).join('') + '</em></span>' +
      (e && e.first ? '<span class="seenmark" title="Read">' + ic('check') + '</span>' : '') + '</button>';
  }
  function wikiRowHTML(p) {
    return '<button class="row s-olive" data-act="rabbit" data-title="' + esc(p.title) + '">' +
      (p.thumb ? '<img src="' + esc(p.thumb) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<span class="rowdot" aria-hidden="true"></span>') +
      '<span class="rowtxt"><b>' + esc(p.title) + '</b>' + (p.desc ? '<small>' + esc(p.desc) + '</small>' : '') + '</span>' + ic('right', 'go') + '</button>';
  }

  function syncCard(id) {
    const e = st().seen[id] || {}, stashed = S.stashesOf(id).length > 0, sel = '[data-id="' + CSS.escape(id) + '"]';
    $$(sel + ' [data-act="like"]').forEach(b => b.setAttribute('aria-pressed', !!e.liked));
    $$(sel + ' [data-act="down"]').forEach(b => b.setAttribute('aria-pressed', !!e.down));
    $$(sel + ' [data-act="stash"]').forEach(b => b.setAttribute('aria-pressed', stashed));
    $$('.idea' + sel).forEach(a => { a.classList.toggle('read', e.readOn === D.today()); a.classList.toggle('muted', !!e.down); });
  }

  /* ---------- header ---------- */
  function updateHeader() {
    const s = st(), a = S.todayStats(), g = s.prefs.goal;
    $('#streakN').textContent = S.streak();
    $('#streakPill').classList.toggle('hot', s.streak.last === D.today());
    $('#goalN').textContent = Math.min(a.read, g) + '/' + g;
    $('#ringFg').setAttribute('stroke-dasharray', Math.min(100, (a.read / g) * 100).toFixed(1) + ' 100');
    const p = App.quiz.planDaily(s);
    $('#recallDot').hidden = !(p.fresh.length + p.due.length + p.past.length);
  }
  let headerT = null;
  App.on('change', () => { clearTimeout(headerT); headerT = setTimeout(updateHeader, 60); });

  /* =====================================================================
     TODAY
     ===================================================================== */
  let todayEl = null, todayDate = null, feedIO = null;
  function ensureFeed() {
    const s = st(), t = D.today();
    if (!s.feed || s.feed.date !== t || !Array.isArray(s.feed.ids) || !s.feed.ids.every(id => App.card(id))) {
      s.feed = { date: t, ids: App.personalise.build(s, s.prefs.goal + 5) };
      S.save();
    }
    return s.feed.ids;
  }
  function slideHTML(c) {
    if (!c) return '';
    const e = st().seen[c.id] || {};
    const cls = (e.readOn === D.today() ? ' read' : '') + (e.down ? ' muted' : '');
    return '<div class="slide" data-slide="' + esc(c.id) + '"><article class="idea s-' + esc(c.subject) + cls + '" data-id="' + esc(c.id) + '">' +
      '<div class="idea-pic" data-wiki="' + esc((c.wiki || [])[0] || '') + '">' + topo(c.id) + '<div class="tags">' + tagsHTML(c) + '</div><span class="readmark" title="Read today">' + ic('check') + '</span></div>' +
      '<div class="idea-body"><h2>' + esc(c.title) + '</h2><p class="hook">' + esc(c.hook) + '</p><p>' + esc(c.body) + '</p>' +
      (c.fact ? '<p class="fact"><b>Key fact</b>' + esc(c.fact) + '</p>' : '') + '</div>' +
      '<div class="idea-actions">' + actionsHTML(c.id) + '<button class="btn primary deeper" data-act="deeper">' + ic('layers') + 'Go deeper</button></div></article></div>';
  }
  function otdHTML() {
    const label = new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
    return '<div class="slide" data-otd><article class="idea otd s-otd"><div class="idea-pic">' + topo('otd' + D.today()) +
      '<div class="otd-date"><small>On this day</small><b>' + esc(label) + '</b></div></div>' +
      '<div class="idea-body"><div class="otd-list"><p class="muted">Fetching today in history from Wikipedia…</p></div></div>' +
      '<div class="idea-actions"><span class="muted small">Live from Wikipedia. Swipe up for your ideas.</span><button class="iconbtn otd-listen" data-au="speak" data-root=".idea" data-blocks=".otd-list li" data-title="On this day" aria-label="Listen to today in history" aria-pressed="false">' + ic('headphones') + '</button><button class="btn small" data-act="otd-more" hidden>More events</button></div></article></div>';
  }
  function endHTML() {
    return '<div class="slide end"><article class="idea endcard s-olive"><div class="idea-pic">' + topo('end' + D.today()) + '</div>' +
      '<div class="idea-body"><h2>That’s today’s dispatch.</h2><p>Lock it in with a quick quiz while it’s fresh, or keep reading.</p>' +
      '<div class="row-btns"><a class="btn signal big" href="#recall">Take today’s quiz</a><button class="btn big" data-act="more">' + ic('plus') + 'More ideas</button></div></div></article></div>';
  }
  function buildToday() {
    todayDate = D.today();
    const wrap = document.createElement('section');
    wrap.className = 'today';
    if (!App.cards().length) {
      wrap.innerHTML = '<div class="page"><div class="panel"><h2>No idea cards found</h2><p>The card library files in <code>data/</code> did not load. Check that they exist and reload.</p></div></div>';
      todayEl = wrap; return;
    }
    const ids = ensureFeed();
    wrap.innerHTML = '<div class="feed">' + otdHTML() + ids.map(id => slideHTML(App.card(id))).join('') + endHTML() + '</div>' +
      '<div class="feednav"><button class="iconbtn" data-act="nav" data-dir="-1" aria-label="Previous">' + ic('up') + '</button><button class="iconbtn" data-act="nav" data-dir="1" aria-label="Next">' + ic('chev') + '</button></div>';
    todayEl = wrap;
    const feed = $('.feed', wrap);
    feed.addEventListener('scroll', () => { wrap._scroll = feed.scrollTop; }, { passive: true });
    loadOTD(wrap);
  }
  function renderToday() {
    if (!todayEl || todayDate !== D.today()) buildToday();
    view.replaceChildren(todayEl);
    const feed = $('.feed', todayEl);
    if (!feed) return;
    if (todayEl._scroll) feed.scrollTop = todayEl._scroll;
    if (!todayEl._observed) { todayEl._observed = true; observeFeed(todayEl); }
  }

  const timers = new Map(), entered = new Map();
  function observeFeed(wrap) {
    if (feedIO) feedIO.disconnect();
    timers.forEach(clearTimeout); timers.clear(); entered.clear();
    const feed = $('.feed', wrap);
    feedIO = new IntersectionObserver(entries => {
      for (const en of entries) {
        const sl = en.target, id = sl.dataset.slide;
        if (en.isIntersecting) {
          const pic = $('.idea-pic[data-wiki]', sl); if (pic) loadPic(pic, pic.dataset.wiki);
          const nx = sl.nextElementSibling && $('.idea-pic[data-wiki]', sl.nextElementSibling); if (nx) loadPic(nx, nx.dataset.wiki);
          if (id) { entered.set(id, Date.now()); clearTimeout(timers.get(id)); timers.set(id, setTimeout(() => readCard(id), 2500)); }
        } else if (id && entered.has(id)) {
          clearTimeout(timers.get(id));
          const c = App.card(id); if (c) S.dwell(c, Date.now() - entered.get(id));
          entered.delete(id);
        }
      }
    }, { root: feed, threshold: 0.6 });
    $$('.slide', wrap).forEach(s => feedIO.observe(s));
  }
  function readCard(id) {
    const c = App.card(id);
    if (!c || !todayEl || !todayEl.isConnected || !$('#onboard').hidden || document.visibilityState !== 'visible') return;
    const g = st().prefs.goal, before = S.todayStats().read;
    if (S.markRead(c)) {
      syncCard(id);
      if (before < g && S.todayStats().read >= g) toast('Daily goal hit. Your quiz is waiting in Recall.');
    }
  }
  async function loadOTD(wrap) {
    const list = $('.otd-list', wrap);
    const ev = await App.wiki.onThisDay(new Date(), st().prefs);
    if (!list.isConnected && !wrap) return;
    if (!ev || !ev.length) { list.innerHTML = '<p class="muted">Couldn’t reach Wikipedia just now. Everything else works offline. Swipe up for today’s ideas.</p>'; return; }
    list._all = ev; renderOTD(list, 4);
    const more = $('[data-act="otd-more"]', wrap); if (more && ev.length > 4) more.hidden = false;
  }
  function renderOTD(list, n) {
    list._n = n;
    list.innerHTML = '<ol>' + list._all.slice(0, n).map(e =>
      '<li><span class="yr">' + esc(yearLabel(e.year)) + '</span><span>' + esc(e.text) +
      (e.page ? ' <button class="linkbtn" data-act="rabbit" data-title="' + esc(e.page) + '">Dig in</button>' : '') + '</span></li>').join('') + '</ol>';
  }
  function moreFeed() {
    const s = st(), have = new Set(s.feed.ids);
    const more = App.personalise.build(s, s.prefs.goal, have);
    if (!more.length) { toast('You’ve read the whole library. Try Discover in Explore.'); return; }
    s.feed.ids.push(...more); S.save();
    const end = $('.slide.end', todayEl);
    end.insertAdjacentHTML('beforebegin', more.map(id => slideHTML(App.card(id))).join(''));
    const added = $$('.slide[data-slide]', todayEl).slice(-more.length);
    added.forEach(x => feedIO.observe(x));
    added[0].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  function navFeed(dir) {
    const feed = todayEl && $('.feed', todayEl); if (!feed) return;
    const h = feed.clientHeight, i = Math.round(feed.scrollTop / h) + dir;
    feed.scrollTo({ top: i * h, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  /* =====================================================================
     SHEET (Go deeper, rabbit hole, stash picker, mini quiz)
     ===================================================================== */
  const sheetEl = $('#sheet'), sheetBody = $('.sheet-body', sheetEl), sheetTitle = $('#sheetTitle'), sheetBack = $('#sheetBack');
  let stack = [], lastFocus = null;
  function openSheet(v) { if (!stack.length) lastFocus = document.activeElement; stack.push(v); renderSheet(); }
  function closeSheet() {
    stack = []; sheetEl.hidden = true; sheetBody.innerHTML = '';
    document.body.classList.remove('sheet-open');
    App.audio.sync();
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  }
  function backSheet() { stack.pop(); if (stack.length) renderSheet(); else closeSheet(); }
  function renderSheet() {
    const v = stack[stack.length - 1], R = SHEETS[v.t];
    sheetEl.hidden = false; document.body.classList.add('sheet-open');
    sheetBack.hidden = stack.length < 2;
    sheetTitle.textContent = R.title(v);
    sheetBody.innerHTML = R.html(v);
    sheetBody.scrollTop = 0;
    if (R.after) R.after(v, sheetBody);
    App.audio.sync();
    $('.sheet-panel', sheetEl).focus({ preventScroll: true });
  }
  function trailHTML() {
    const t = stack.map((v, i) => ({ v, i })).filter(o => o.v.t === 'card' || o.v.t === 'wiki');
    if (t.length < 2) return '';
    return '<nav class="trail" aria-label="Your path">' + t.map((o, j) => j === t.length - 1
      ? '<span aria-current="page">' + esc(trim(o.v.t === 'card' ? itemTitle(o.v.id) : o.v.title, 34)) + '</span>'
      : '<button data-act="crumb" data-i="' + o.i + '">' + esc(trim(o.v.t === 'card' ? itemTitle(o.v.id) : o.v.title, 34)) + '</button>' + ic('right')).join('') + '</nav>';
  }
  function wsumHTML(s) {
    return '<div class="wsum' + (s.thumb ? '' : ' noimg') + '">' + (s.thumb ? '<img src="' + esc(s.thumb) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '') +
      '<div><b>' + esc(s.title) + '</b>' + (s.desc ? '<small>' + esc(s.desc) + '</small>' : '') + '<p>' + esc(trim(s.extract, 520)) + '</p>' +
      '<div class="row-btns"><button class="btn small primary" data-act="rabbit" data-title="' + esc(s.title) + '">' + ic('hole') + 'Dig deeper</button>' +
      '<button class="iconbtn" data-au="speak" data-root=".wsum" data-blocks="b, p" aria-label="Listen to this summary" aria-pressed="false">' + ic('headphones') + '</button>' +
      '<a class="btn small ghost" href="' + esc(s.url) + '" target="_blank" rel="noopener">Full article' + ic('ext') + '</a></div></div></div>';
  }

  const SHEETS = {
    card: {
      title: () => 'Go deeper',
      html: v => {
        const c = App.card(v.id);
        if (!c) return '<p class="empty">That idea isn’t in the library any more.</p>';
        const first = (c.wiki || [])[0] || c.title;
        return trailHTML() + '<article class="deep s-' + esc(c.subject) + '" data-id="' + esc(c.id) + '">' +
          '<div class="deep-pic" data-wiki="' + esc((c.wiki || [])[0] || '') + '">' + topo(c.id) + '<div class="tags">' + tagsHTML(c) + '</div></div>' +
          narratedHTML(c) +
          '<h3><span class="lvl-n">Level 2</span>From Wikipedia</h3><div class="wsums">' +
          (c.wiki || []).map(t => '<div data-sum="' + esc(t) + '"><p class="muted">Loading “' + esc(t) + '”…</p></div>').join('') + '</div>' +
          '<h3>Related ideas</h3><div class="rows">' + App.personalise.related(c, 4).map(rowHTML).join('') + '</div>' +
          '<h3><span class="lvl-n">Level 3</span>Rabbit hole</h3><p class="muted">Follow one Wikipedia article to the next. You can stash any stop or turn it into a flashcard.</p>' +
          '<button class="btn primary wide" data-act="rabbit" data-title="' + esc(first) + '">' + ic('hole') + 'Start at “' + esc(trim(first, 40)) + '”</button>' +
          '<div class="deep-actions">' + actionsHTML(c.id) + '<button class="btn" data-act="mini" data-id="' + esc(c.id) + '">Quiz me on this</button></div></article>';
      },
      after: (v, root) => {
        const c = App.card(v.id); if (!c) return;
        S.markRead(c); S.deeper(c); syncCard(c.id);
        if (v.autoplay) { v.autoplay = false; App.audio.playCard(c.id, $('.deep', root)); }
        const pic = $('.deep-pic', root); loadPic(pic, pic.dataset.wiki);
        $$('[data-sum]', root).forEach(async el => {
          const s = await App.wiki.summary(el.dataset.sum);
          if (!el.isConnected) return;
          el.innerHTML = s ? wsumHTML(s) : '<p class="muted">Couldn’t load “' + esc(el.dataset.sum) + '” right now. <a href="' + esc(App.wikiUrl(el.dataset.sum)) + '" target="_blank" rel="noopener">Open it on Wikipedia</a>.</p>';
        });
      }
    },
    wiki: {
      title: () => 'Rabbit hole',
      html: v => trailHTML() + '<div class="wiki"><div class="wiki-main"><div class="skel"></div><p class="muted">Loading “' + esc(v.title) + '” from Wikipedia…</p></div>' +
        '<h3>Keep digging</h3><div class="rows wiki-more"><p class="muted">Finding connected articles…</p></div></div>',
      after: async (v, root) => {
        const s = await App.wiki.summary(v.title);
        if (stack[stack.length - 1] !== v || !root.isConnected) return;
        const main = $('.wiki-main', root);
        if (!s) { main.innerHTML = '<p>Couldn’t reach Wikipedia. Check your connection and try again.</p><a class="btn" href="' + esc(App.wikiUrl(v.title)) + '" target="_blank" rel="noopener">Open on Wikipedia' + ic('ext') + '</a>'; $('.wiki-more', root).innerHTML = ''; return; }
        if (!v.counted) { v.counted = true; S.act('dig', 2); }
        const id = 'w:' + s.title;
        main.innerHTML = '<article class="wiki-art" data-id="' + esc(id) + '">' + (s.img ? '<figure class="wfig"><img src="' + esc(s.img) + '" alt="" referrerpolicy="no-referrer"></figure>' : '') +
          '<h2>' + esc(s.title) + '</h2>' + (s.desc ? '<p class="muted">' + esc(s.desc) + '</p>' : '') + '<p>' + esc(s.extract) + '</p>' +
          '<div class="row-btns"><button class="btn primary" data-act="recall-add" data-title="' + esc(s.title) + '">' + ic('recall') + 'Add to Recall</button>' +
          '<button class="btn" data-au="speak" data-root=".wiki-art" data-blocks="h2, p" aria-pressed="false">' + ic('headphones') + '<span class="lbl">Listen</span></button>' +
          '<a class="btn ghost" href="' + esc(s.url) + '" target="_blank" rel="noopener">Full article' + ic('ext') + '</a>' + actionsHTML(id) + '</div></article>';
        const more = await App.wiki.morelike(s.title);
        if (stack[stack.length - 1] !== v || !root.isConnected) return;
        const trailTitles = new Set(stack.filter(x => x.t === 'wiki').map(x => x.title));
        const list = (more || []).filter(p => !trailTitles.has(p.title)).slice(0, 6);
        $('.wiki-more', root).innerHTML = list.length ? list.map(wikiRowHTML).join('') : '<p class="muted">No connected articles found.</p>';
      }
    },
    stash: {
      title: () => 'Save to a stash',
      html: v => '<p class="lead">' + esc(itemTitle(v.item)) + '</p><div class="checks">' + st().stashes.map(x =>
        '<label class="check"><input type="checkbox" data-stash="' + esc(x.id) + '"' + (x.items.includes(v.item) ? ' checked' : '') + '><span>' + esc(x.name) + '</span><small>' + x.items.length + '</small></label>').join('') + '</div>' +
        '<form class="inline-form" data-form="newstash"><input type="text" name="n" placeholder="New stash, e.g. Cold War" maxlength="40" aria-label="New stash name"><button class="btn">' + ic('plus') + 'Create</button></form>' +
        '<button class="btn primary wide" data-act="' + (stack.length > 1 ? 'back-sheet' : 'close-sheet') + '">Done</button>'
    },
    mini: {
      title: () => 'Quiz me',
      html: () => '<div class="mini-quiz"></div>',
      after: (v, root) => {
        const c = App.card(v.id); if (!c) return;
        runQuiz($('.mini-quiz', root), App.quiz.buildCard(c), { mode: 'drill', doneLabel: 'Back to the idea', onDone: backSheet, onQuit: backSheet });
      }
    }
  };
  sheetBody.addEventListener('change', e => {
    const i = e.target.closest('[data-stash]'); if (!i) return;
    const v = stack[stack.length - 1];
    const added = S.toggleStash(i.dataset.stash, v.item);
    if (added && String(v.item).startsWith('w:')) App.wiki.summary(v.item.slice(2)).then(S.rememberWiki);
    syncCard(v.item);
    const small = i.closest('.check').querySelector('small'); if (small) small.textContent = st().stashes.find(x => x.id === i.dataset.stash).items.length;
  });
  sheetBody.addEventListener('submit', e => {
    const f = e.target; if (f.dataset.form !== 'newstash') return;
    e.preventDefault();
    const n = f.n.value.trim(); if (!n) { f.n.focus(); return; }
    const v = stack[stack.length - 1], id = S.newStash(n);
    S.toggleStash(id, v.item);
    if (String(v.item).startsWith('w:')) App.wiki.summary(v.item.slice(2)).then(S.rememberWiki);
    syncCard(v.item); renderSheet(); toast('Saved to “' + n + '”');
  });

  /* =====================================================================
     QUIZ RUNNER (used by Recall and "Quiz me on this")
     ===================================================================== */
  function runQuiz(root, qs, o) {
    let i = 0, right = 0, scored = 0, xp = 0, phase = 'ask', pending = null, seq = [];
    const retried = new Set(), missed = new Set();
    const TAG = { new: 'New today', review: 'Review', past: 'From your archive', timeline: 'Timeline', drill: 'Practice' };

    function tagText(q) {
      if (q.retry) return 'Second chance';
      if (q.tag === 'past' && q.cardId) {
        const e = st().seen[q.cardId], ago = e && e.first ? D.diffDays(e.first, D.today()) : 0;
        return 'From your archive' + (ago ? ' · first read ' + plural(ago, 'day') + ' ago' : '');
      }
      return TAG[q.tag] || '';
    }
    function answerHTML(q) {
      if (q.kind === 'mcq') return '<div class="opts">' + q.options.map((x, k) => '<button class="opt" data-opt="' + k + '">' + esc(x) + '</button>').join('') + '</div>';
      if (q.kind === 'tf') return '<div class="opts two"><button class="opt" data-tf="1">True</button><button class="opt" data-tf="0">False</button></div>';
      if (q.kind === 'type') return '<form class="typeform" data-form="type"><input type="text" name="a" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type your answer" aria-label="Your answer"><div class="row-btns"><button class="btn primary">Check</button><button type="button" class="btn ghost" data-q="idk">I don’t know</button></div></form>';
      if (q.kind === 'flip') return '<div class="flip"><p class="muted small">Say or think your answer first, then reveal it.</p><button class="btn primary wide big" data-q="reveal">Show answer</button></div>';
      if (q.kind === 'order') return '<p class="muted small">Tap them from earliest to latest. Tap again to undo.</p><div class="order">' + q.items.map((it, k) => '<button class="ord" data-ord="' + k + '"><span class="ordn"></span><span>' + esc(it.title) + '</span></button>').join('') + '</div><button class="btn primary wide" data-q="ordcheck" disabled>Check order</button>';
      return '';
    }
    function show() {
      if (i >= qs.length) return finish();
      const q = qs[i]; phase = 'ask'; pending = null; seq = [];
      root.innerHTML = '<div class="qz"><div class="qtop"><button class="iconbtn" data-q="quit" aria-label="End quiz">' + ic('x') + '</button>' +
        '<div class="qbar" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-valuenow="' + i + '"><span style="width:' + ((i / qs.length) * 100).toFixed(1) + '%"></span></div>' +
        '<span class="qn">' + (i + 1) + ' / ' + qs.length + '</span></div>' +
        '<p class="qtag t-' + (q.retry ? 'retry' : q.tag) + '">' + esc(tagText(q)) + '</p>' +
        (q.cardId && App.card(q.cardId) ? '<p class="qsrc s-' + App.card(q.cardId).subject + '">' + esc(App.card(q.cardId).title) + '</p>' : '') +
        '<h2 class="qq">' + esc(q.q) + '</h2>' + (q.hint ? '<p class="muted">Hint: ' + esc(q.hint) + '</p>' : '') +
        '<div class="qa">' + answerHTML(q) + '</div><div class="qfb" aria-live="polite"></div></div>';
      const inp = $('input[name=a]', root); if (inp) inp.focus({ preventScroll: true });
    }
    function feedback(q, quality, extra) {
      extra = extra || {};
      pending = { q, quality }; phase = 'done';
      const c = q.cardId && App.card(q.cardId);
      const ans = q.kind === 'tf' ? (q.answer ? 'True' : 'False') : q.answer;
      const head = q.kind === 'flip' ? (quality === 0 ? 'Back to tomorrow' : quality === 2 ? 'Easy. Pushed further out' : 'Good') : quality ? 'Correct' : 'Not quite';
      $('.qfb', root).innerHTML = '<div class="fb ' + (quality ? 'ok' : 'no') + '"><b>' + esc(head) + '</b>' +
        (q.kind !== 'flip' && q.kind !== 'order' ? '<p>Answer: <strong>' + esc(ans) + '</strong></p>' : '') +
        (extra.html || '') + (q.explain ? '<p>' + esc(q.explain) + '</p>' : '') +
        (extra.typedWrong ? '<p><button class="linkbtn" data-q="override">My answer means the same thing. Count it.</button></p>' : '') +
        '<div class="row-btns">' + (c ? '<button class="btn small ghost" data-act="open" data-id="' + esc(c.id) + '">Re-read the idea</button>' : '') +
        '<button class="btn primary" data-q="next">' + (i + 1 >= qs.length ? 'Finish' : 'Next') + ic('right') + '</button></div></div>';
      const nb = $('[data-q=next]', root); if (nb) nb.focus({ preventScroll: true });
      if (!reduceMotion) $('.qfb', root).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function commit() {
      if (!pending) return;
      const { q, quality } = pending; pending = null;
      xp += App.quiz.grade(q, quality, o.mode);
      if (!q.retry) { scored++; if (quality) right++; }
      if (!quality) {
        if (q.cardId) missed.add(q.cardId);
        if (o.mode === 'daily' && !q.retry && q.kind !== 'order' && q.key && !retried.has(q.key)) {
          retried.add(q.key);
          qs.push(Object.assign({}, q, { retry: true, options: q.options ? App.shuffle(q.options) : undefined }));
        }
      }
    }
    function finish() {
      commit();
      if (o.mode === 'daily') xp += App.quiz.finishDaily(right, scored);
      const pct = scored ? right / scored : 0;
      const daily = o.mode === 'daily';
      const msg = pct >= 0.9 ? 'Outstanding recall.'
        : pct >= 0.7 ? (daily ? 'Solid. The misses come back tomorrow.' : 'Solid recall.')
          : pct >= 0.4 ? 'Good effort. Struggling to remember is what makes it stick.'
            : daily ? 'Tough round, and that’s useful. The misses come back tomorrow.' : 'Tough round. Re-read the ideas below, then try again.';
      const miss = Array.from(missed).map(id => App.card(id)).filter(Boolean);
      root.innerHTML = '<div class="qdone"><div class="qdone-hero s-olive">' + topo('done' + Date.now()) + '<div><div class="qscore">' + right + ' / ' + scored + '</div><p>' + esc(msg) + '</p><span class="xp">+' + xp + ' XP</span></div></div>' +
        (miss.length ? '<section class="panel"><h2>Worth another look</h2><div class="rows">' + miss.map(rowHTML).join('') + '</div></section>' : '') +
        '<button class="btn primary big wide" data-q="done">' + esc(o.doneLabel || 'Back to Recall') + '</button></div>';
      phase = 'finished';
    }

    root.onclick = e => {
      const b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      const qd = b.dataset.q, q = qs[i];
      if (qd === 'quit') { if (phase === 'done') commit(); return (o.onQuit || o.onDone)(); }
      if (qd === 'done') return o.onDone();
      if (qd === 'next') { commit(); i++; return show(); }
      if (qd === 'override' && pending) { pending.quality = 1; const fb = $('.fb', root); fb.className = 'fb ok'; $('b', fb).textContent = 'Counted as correct'; b.remove(); return; }
      if (phase === 'ask' && q) {
        if (b.dataset.opt != null) {
          const k = +b.dataset.opt, ok = q.options[k] === q.answer;
          $$('.opt', root).forEach((x, j) => { x.disabled = true; if (q.options[j] === q.answer) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          return feedback(q, ok ? 1 : 0);
        }
        if (b.dataset.tf != null) {
          const ok = (b.dataset.tf === '1') === q.answer;
          $$('.opt', root).forEach(x => { x.disabled = true; if ((x.dataset.tf === '1') === q.answer) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          return feedback(q, ok ? 1 : 0);
        }
        if (qd === 'idk') { const inp = $('input[name=a]', root); inp.disabled = true; inp.classList.add('wrong'); $$('.typeform button', root).forEach(x => { x.disabled = true; }); return feedback(q, 0); }
        if (qd === 'reveal') {
          phase = 'rate';
          $('.flip', root).innerHTML = '<div class="flipans">' + esc(q.answer) + '</div><p class="muted small">How well did you remember it?</p>' +
            '<div class="opts three"><button class="opt" data-rate="0">Again</button><button class="opt" data-rate="1">Good</button><button class="opt" data-rate="2">Easy</button></div>';
          return;
        }
        if (b.dataset.ord != null) {
          const k = +b.dataset.ord, at = seq.indexOf(k);
          if (at >= 0) seq.splice(at, 1); else seq.push(k);
          $$('.ord', root).forEach(x => { const p = seq.indexOf(+x.dataset.ord); x.classList.toggle('on', p >= 0); $('.ordn', x).textContent = p >= 0 ? p + 1 : ''; });
          $('[data-q=ordcheck]', root).disabled = seq.length !== q.items.length;
          return;
        }
        if (qd === 'ordcheck') {
          const correct = q.items.map((_, k) => k).sort((a, c) => q.items[a].year - q.items[c].year);
          const ok = seq.every((k, j) => k === correct[j]);
          $$('.ord', root).forEach(x => { x.disabled = true; const k = +x.dataset.ord; x.classList.add(seq.indexOf(k) === correct.indexOf(k) ? 'right' : 'wrong'); });
          b.disabled = true;
          return feedback(q, ok ? 1 : 0, { html: '<ol class="ordres">' + correct.map(k => '<li><b>' + esc(yearLabel(q.items[k].year)) + '</b> ' + esc(q.items[k].title) + '</li>').join('') + '</ol>' });
        }
      }
      if (phase === 'rate' && b.dataset.rate != null) {
        $$('[data-rate]', root).forEach(x => { x.disabled = true; });
        b.classList.add('picked');
        return feedback(q, +b.dataset.rate);
      }
    };
    root.onsubmit = e => {
      if (e.target.dataset.form !== 'type') return;
      e.preventDefault();
      const q = qs[i]; if (phase !== 'ask') return;
      const inp = e.target.a, val = inp.value;
      if (!val.trim()) { inp.focus(); return; }
      const ok = App.quiz.check(val, q.answer, q.accept);
      inp.disabled = true; inp.classList.add(ok ? 'right' : 'wrong');
      $$('button', e.target).forEach(x => { x.disabled = true; });
      feedback(q, ok ? 1 : 0, { typedWrong: !ok });
    };
    show();
  }

  /* =====================================================================
     RECALL
     ===================================================================== */
  let session = null;
  function renderRecall() {
    if (session) { view.replaceChildren(session); return; }
    const s = st(), t = D.today(), p = App.quiz.planDaily(s), done = s.quiz[t];
    const total = p.fresh.length + p.due.length + p.past.length;
    const studied = Object.keys(s.srs).filter(k => App.quiz.itemFor(k)).length;
    const title = total ? (done ? plural(total, 'more question') + ' ready' : plural(total, 'question') + ' waiting') : done ? 'Today’s quiz is done' : studied ? 'All caught up' : 'Nothing to recall yet';
    const lead = total
      ? 'Answer from memory before you look. The effort of remembering is what makes it stick.'
      : done ? 'You scored ' + done.right + ' of ' + done.total + ' today. Read more ideas to unlock more questions, or drill anything you’ve learned.'
        : studied ? 'Nothing is due right now. Read a few new ideas, or drill anything you’ve learned.'
          : 'Read a few ideas in Today first. Each one adds three questions here.';
    const fc = App.quiz.forecast(s, 7), maxF = Math.max(1, ...fc.map(x => x.n));
    const bx = App.quiz.boxes(s), maxB = Math.max(1, ...bx);
    view.innerHTML = '<section class="page recall">' +
      '<div class="rhero s-olive">' + topo('recall' + t) + '<div class="rhero-in"><h1>' + esc(title) + '</h1><p>' + esc(lead) + '</p>' +
      (total ? '<div class="rchips"><span class="rchip"><b>' + p.fresh.length + '</b>from today</span><span class="rchip"><b>' + p.due.length + '</b>due for review</span><span class="rchip"><b>' + p.past.length + '</b>from your archive</span></div>' : '') +
      '<div class="row-btns">' + (total ? '<button class="btn signal big" data-act="quiz-start">' + (done ? 'Keep going' : 'Start today’s quiz') + '</button>' : '') +
      (studied ? '<button class="btn" data-act="drill">' + ic('shuffle') + 'Drill 10 random</button>' : '<a class="btn signal big" href="#today">Read today’s ideas</a>') + '</div></div></div>' +
      '<div class="grid2"><section class="panel"><h2>Coming up</h2><div class="bars">' + fc.map((x, k) =>
        '<div class="bar"><span>' + (k === 0 ? 'Today' : k === 1 ? 'Tomorrow' : esc(D.parseDay(x.day).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' }))) + '</span><span class="track"><span class="fill' + (k === 0 ? ' hot' : '') + '" style="width:' + ((x.n / maxF) * 100).toFixed(1) + '%"></span></span><b>' + x.n + '</b></div>').join('') + '</div></section>' +
      '<section class="panel"><h2>Memory boxes</h2><p class="muted small">A right answer moves a question to a longer gap before you see it again. A wrong one sends it back to tomorrow.</p><div class="bars">' + bx.map((n, k) =>
        '<div class="bar"><span>' + esc(App.quiz.BOX_LABEL[k]) + '</span><span class="track"><span class="fill" style="width:' + ((n / maxB) * 100).toFixed(1) + '%"></span></span><b>' + n + '</b></div>').join('') + '</div></section></div></section>';
  }
  function startQuiz(mode) {
    const s = st();
    const qs = mode === 'daily' ? App.quiz.buildDaily(s) : App.quiz.buildDrill(s, 10);
    if (!qs.length) { toast('Nothing to quiz yet. Read some ideas first.'); return; }
    session = document.createElement('section');
    session.className = 'page quizpage';
    view.replaceChildren(session);
    const end = () => { session = null; if (current === 'recall') renderRecall(); };
    runQuiz(session, qs, { mode, onDone: end, onQuit: end });
  }

  /* =====================================================================
     EXPLORE
     ===================================================================== */
  const ex = { tab: 'library', q: '', subject: 'all', theme: 'all', era: 'all', region: 'all' };
  let disc = null;
  function renderExplore() {
    view.innerHTML = '<section class="page explore"><h1 class="ptitle">Explore</h1>' +
      '<div class="seg" role="tablist" aria-label="Explore mode"><button role="tab" data-ex="library" aria-selected="' + (ex.tab === 'library') + '">Library</button><button role="tab" data-ex="discover" aria-selected="' + (ex.tab === 'discover') + '">Discover</button></div>' +
      '<div class="exbody" style="display:grid;gap:12px"></div></section>';
    const body = $('.exbody', view);
    if (ex.tab === 'library') renderLibrary(body); else renderDiscover(body);
  }
  const chip = (f, v, l) => '<button class="chip" data-chip="' + f + '" data-v="' + esc(v) + '" aria-pressed="' + (ex[f] === v) + '">' + esc(l) + '</button>';
  function renderLibrary(root) {
    const cards = App.cards();
    const eras = App.ERAS.filter(e => cards.some(c => c.era === e));
    const regions = Array.from(new Set(cards.map(c => c.region).filter(Boolean))).sort();
    root.innerHTML = '<label class="search">' + ic('search') + '<input type="search" id="exq" placeholder="Search ideas, places, people" value="' + esc(ex.q) + '" aria-label="Search the library"></label>' +
      '<div class="chips">' + chip('subject', 'all', 'All subjects') + Object.keys(App.SUBJECTS).map(k => chip('subject', k, App.SUBJECTS[k])).join('') + '</div>' +
      '<div class="chips">' + chip('theme', 'all', 'All themes') + Object.keys(App.THEME_SHORT).map(k => chip('theme', k, App.THEME_SHORT[k])).join('') + '</div>' +
      '<div class="selects"><select id="exEra" aria-label="Era"><option value="all">Any era</option>' + eras.map(e => '<option' + (ex.era === e ? ' selected' : '') + '>' + esc(e) + '</option>').join('') + '</select>' +
      '<select id="exRegion" aria-label="Region"><option value="all">Anywhere</option>' + regions.map(e => '<option' + (ex.region === e ? ' selected' : '') + '>' + esc(e) + '</option>').join('') + '</select></div>' +
      '<p class="muted small" id="exCount" style="margin:0"></p><div class="rows" id="exList"></div>';
    listLib();
  }
  function listLib() {
    const q = ex.q.trim().toLowerCase();
    const out = App.cards().filter(c =>
      (ex.subject === 'all' || c.subject === ex.subject) &&
      (ex.theme === 'all' || (c.themes || []).includes(ex.theme)) &&
      (ex.era === 'all' || c.era === ex.era) &&
      (ex.region === 'all' || c.region === ex.region) &&
      (!q || [c.title, c.hook, c.body, c.fact, c.region, c.era, (c.themes || []).join(' '), (c.wiki || []).join(' ')].join(' ').toLowerCase().includes(q))
    ).sort((a, b) => (typeof a.year === 'number' ? a.year : 1e9) - (typeof b.year === 'number' ? b.year : 1e9));
    $('#exCount').textContent = plural(out.length, 'idea');
    $('#exList').innerHTML = out.length ? out.map(rowHTML).join('') : '<p class="empty">Nothing matches. Try fewer filters.</p>';
  }
  function renderDiscover(root) {
    if (!disc) disc = { order: App.personalise.discoverOrder(st()), shown: 0 };
    const keep = Math.max(8, disc.shown);
    disc.shown = 0;
    root.innerHTML = '<p class="muted" style="margin:0">A deck of real Wikipedia articles, weighted toward your themes. Dig into any one, stash it, or turn it into a flashcard.</p>' +
      '<div class="dgrid" id="dgrid"></div><button class="btn wide" data-act="disc-more">' + ic('plus') + 'Show more</button><button class="btn ghost wide" data-act="disc-shuffle">' + ic('shuffle') + 'Reshuffle the deck</button>';
    addDisc(keep);
  }
  function addDisc(n) {
    const grid = $('#dgrid'); if (!grid) return;
    const items = disc.order.slice(disc.shown, disc.shown + n);
    disc.shown += items.length;
    if (!items.length) { toast('That’s the whole deck. Reshuffle for a new order.'); return; }
    grid.insertAdjacentHTML('beforeend', items.map(d => {
      const id = 'w:' + d.title;
      return '<article class="dcard s-' + esc(d.subject) + '" data-id="' + esc(id) + '" data-dt="' + esc(d.title) + '"><div class="dpic">' + topo(d.title) +
        '<div class="tags"><span class="tag subj">' + esc(App.SUBJECTS[d.subject] || '') + '</span><span class="tag">' + esc(App.THEME_SHORT[d.theme] || '') + '</span></div></div>' +
        '<div class="dtxt"><h3>' + esc(d.title) + '</h3><p class="dex muted">Loading from Wikipedia…</p><div class="dact">' +
        '<button class="btn small primary" data-act="rabbit" data-title="' + esc(d.title) + '">' + ic('hole') + 'Dig in</button>' +
        '<button class="btn small" data-act="recall-add" data-title="' + esc(d.title) + '">' + ic('recall') + 'Add to Recall</button>' + actionsHTML(id) + '</div></div></article>';
    }).join(''));
    items.forEach(async d => {
      const s = await App.wiki.summary(d.title);
      const el = $('.dcard[data-dt="' + CSS.escape(d.title) + '"]'); if (!el) return;
      if (!s) { $('.dex', el).textContent = 'Offline. Connect to load this article.'; return; }
      $('h3', el).textContent = s.title;
      $('.dex', el).textContent = trim(s.extract, 230);
      $('.dex', el).classList.remove('muted');
      const src = s.thumb || s.img;
      if (src) { const img = new Image(); img.alt = ''; img.referrerPolicy = 'no-referrer'; img.onload = () => img.classList.add('ok'); img.src = src; $('.dpic', el).insertBefore(img, $('.tags', el)); }
    });
  }

  /* =====================================================================
     STASH
     ===================================================================== */
  const stashOpen = new Set(['saved']);
  let confirmDel = null;
  function renderStash() {
    const s = st(), total = s.stashes.reduce((n, x) => n + x.items.length, 0);
    view.innerHTML = '<section class="page stash"><h1 class="ptitle">Stash</h1>' +
      '<p class="muted" style="margin:0">' + (total ? 'Everything you’ve saved, grouped your way.' : 'Tap the bookmark on any idea or Wikipedia article to keep it here.') + '</p>' +
      '<form class="inline-form" data-form="stash-new"><input type="text" name="n" placeholder="New stash, e.g. Codebreakers" maxlength="40" aria-label="New stash name"><button class="btn">' + ic('plus') + 'Create</button></form>' +
      s.stashes.map(x => '<details class="stashbox" data-sid="' + esc(x.id) + '"' + (stashOpen.has(x.id) ? ' open' : '') + '><summary><b>' + esc(x.name) + '</b><span class="count">' + x.items.length + '</span>' + ic('chev') + '</summary><div class="stash-in">' +
        (x.items.length ? x.items.map(it => {
          const c = App.card(it);
          const row = c ? rowHTML(c) : wikiRowHTML({ title: it.slice(2), desc: (s.custom[it] && s.custom[it].desc) || 'Wikipedia article' });
          return '<div class="stash-item">' + row + '<button class="iconbtn" data-act="unstash" data-sid="' + esc(x.id) + '" data-item="' + esc(it) + '" aria-label="Remove from ' + esc(x.name) + '">' + ic('x') + '</button></div>';
        }).join('') : '<p class="muted small" style="margin:4px 2px">Empty for now.</p>') +
        '<div class="stash-tools"><button class="btn small ghost" data-act="stash-rename" data-sid="' + esc(x.id) + '">' + ic('edit') + 'Rename</button>' +
        (x.id !== 'saved' ? '<button class="btn small ghost danger" data-act="stash-delete" data-sid="' + esc(x.id) + '">' + ic('trash') + (confirmDel === x.id ? 'Tap again to delete' : 'Delete') + '</button>' : '') + '</div></div></details>').join('') +
      '</section>';
  }

  /* =====================================================================
     PROFILE
     ===================================================================== */
  let confirmReset = false;
  const sliderWord = v => (v >= 80 ? 'Lots' : v >= 55 ? 'Plenty' : v >= 30 ? 'Some' : v > 0 ? 'A little' : 'None');
  const sliders = p => Object.keys(App.THEMES).concat('surprise').map(k => {
    const v = p.themes[k] == null ? 50 : p.themes[k];
    return '<label class="slider"><span>' + esc(App.THEMES[k] || 'Surprise me: anything else') + '</span><input type="range" min="0" max="100" step="5" value="' + v + '" data-theme-w="' + k + '"><output>' + sliderWord(v) + '</output></label>';
  }).join('');
  function renderProfile() {
    const s = st(), L = S.level(), t = D.today();
    const read = Object.values(s.seen).filter(e => e.first).length;
    const items = Object.keys(s.srs).filter(k => App.quiz.itemFor(k)).map(k => s.srs[k]);
    const mastered = items.filter(e => e.box >= 4).length;
    const quizzes = Object.values(s.quiz).filter(q => q && q.done).length;
    const mastery = Object.keys(App.SUBJECTS).map(sub => {
      const cs = App.cards().filter(c => c.subject === sub), rd = cs.filter(c => s.seen[c.id] && s.seen[c.id].first);
      let n = 0, m = 0;
      rd.forEach(c => (c.quiz || []).forEach((_, i) => { const e = s.srs[c.id + '#' + i]; if (e) { n++; if (e.box >= 3) m++; } }));
      const pr = cs.length ? rd.length / cs.length : 0, pm = cs.length ? (n ? (m / n) * pr : 0) : 0;
      return '<div class="mrow s-' + sub + '"><header><b>' + App.SUBJECTS[sub] + '</b><span>' + rd.length + ' of ' + cs.length + ' read · ' + (n ? Math.round((m / n) * 100) : 0) + '% locked in</span></header>' +
        '<div class="mtrack"><i class="m-read" style="width:' + (pr * 100).toFixed(1) + '%"></i><i class="m-mast" style="width:' + (pm * 100).toFixed(1) + '%"></i></div></div>';
    }).join('');
    const dow = (D.parseDay(t).getDay() + 6) % 7, start = D.addDays(t, -dow - 77);
    let heat = '';
    for (let k = 0; k < 84; k++) {
      const d = D.addDays(start, k), a = s.activity[d], x = a ? a.xp : 0;
      const lv = d > t ? 'fut' : x === 0 ? '' : x <= 20 ? 'l1' : x <= 60 ? 'l2' : x <= 120 ? 'l3' : 'l4';
      heat += '<i class="' + lv + (d === t ? ' now' : '') + '" title="' + esc(D.parseDay(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + ': ' + x + ' XP') + '"></i>';
    }
    const p = s.prefs;
    view.innerHTML = '<section class="page profile">' +
      '<div class="lvl s-olive">' + topo('level' + L.level) + '<div class="lvl-in"><small>Level</small><b class="lvln">' + L.level + '</b><div class="xpbar"><span style="width:' + (L.pct * 100).toFixed(1) + '%"></span></div><p>' + (L.xp - L.lo) + ' / ' + (L.hi - L.lo) + ' XP to level ' + (L.level + 1) + ' · ' + L.xp + ' XP in total</p></div></div>' +
      '<div class="stats"><div class="stat"><b>' + S.streak() + '</b><span>day streak</span></div><div class="stat"><b>' + read + '</b><span>ideas read</span></div><div class="stat"><b>' + mastered + '</b><span>answers mastered</span></div><div class="stat"><b>' + quizzes + '</b><span>daily quizzes</span></div></div>' +
      '<section class="panel"><h2>Mastery by subject</h2><div class="mastery">' + mastery + '</div><p class="muted small" style="margin:12px 0 0">Light bar: ideas read. Dark bar: answers you’ve recalled at least three times in a row.</p></section>' +
      '<section class="panel"><h2>Last 12 weeks</h2><div class="heat" aria-label="Activity over the last 12 weeks">' + heat + '</div><div class="legend">Less <i style="background:var(--paper2);border:1px solid var(--line)"></i><i class="l1" style="background:color-mix(in srgb,var(--olive) 30%,var(--paper2))"></i><i style="background:color-mix(in srgb,var(--olive) 55%,var(--paper2))"></i><i style="background:color-mix(in srgb,var(--olive) 80%,var(--paper2))"></i><i style="background:var(--signal)"></i> More</div></section>' +
      '<section class="panel settings"><h2>Tune your feed</h2>' +
      '<div class="field"><b>Subjects</b><div class="toggles">' + Object.keys(App.SUBJECTS).map(k => '<button class="chip" data-subj="' + k + '" aria-pressed="' + (p.subjects[k] !== false) + '">' + App.SUBJECTS[k] + '</button>').join('') + '</div></div>' +
      '<div class="field"><b>How much of each theme</b><div>' + sliders(p) + '</div></div>' +
      '<div class="field"><b>Daily goal</b><div class="seg">' + [5, 10, 15].map(g => '<button data-goal="' + g + '" aria-pressed="' + (p.goal === g) + '">' + g + ' ideas</button>').join('') + '</div></div>' +
      '<div class="field"><b>Appearance</b><div class="seg">' + [['auto', 'Match device'], ['light', 'Light'], ['dark', 'Dark']].map(a => '<button data-appear="' + a[0] + '" aria-pressed="' + (p.appearance === a[0]) + '">' + a[1] + '</button>').join('') + '</div></div></section>' +
      '<section class="panel settings"><h2>Narration</h2>' +
      '<div class="field"><b>Reading speed</b><div class="seg">' + App.audio.RATES.map(r => '<button data-arate="' + r + '" aria-pressed="' + (p.audio.rate === r) + '">' + App.audio.rateLabel(r) + '</button>').join('') + '</div></div>' +
      '<div class="field"><b>When an idea finishes</b><div class="seg"><button data-anext="1" aria-pressed="' + !!p.audio.next + '">Play next</button><button data-anext="0" aria-pressed="' + !p.audio.next + '">Stop</button></div></div>' +
      '<p class="muted small" style="margin:0">Ideas are read by Kokoro, an open-source neural voice. Wikipedia text uses your device’s own voice. Tap any word while listening to jump there.</p></section>' +
      '<section class="panel"><h2>Backup and devices</h2><p class="muted small">Your progress is saved in this browser only. To move it to another device, export a backup here and import it there.</p>' +
      '<div class="row-btns"><button class="btn" data-act="export">' + ic('dl') + 'Download backup</button><button class="btn" data-act="copy-backup">' + ic('copy') + 'Copy backup</button>' +
      '<label class="btn">' + ic('ul') + 'Import file<input type="file" class="sr-only" data-import accept="application/json,.json"></label></div>' +
      '<details class="paste" style="margin-top:10px"><summary>Paste a backup instead</summary><textarea id="pasteBox" placeholder="Paste backup text here" aria-label="Backup text"></textarea><button class="btn" data-act="paste-import" style="margin-top:8px">Import pasted backup</button></details>' +
      '<div class="row-btns" style="margin-top:14px"><button class="btn danger" data-act="reset">' + ic('trash') + (confirmReset ? 'Tap again to erase all progress' : 'Reset all progress') + '</button></div></section>' +
      '<p class="foot muted small">Ideas are hand-written and narrated with Kokoro-82M (Apache 2.0). “On this day”, Discover and rabbit-hole articles come live from Wikipedia (CC BY-SA). Dispatch is free, with no account and no tracking.</p></section>';
  }
  function prefsChanged() { const s = st(); s.feed = null; todayEl = null; disc = null; S.save(); }
  function applyAppearance() {
    const a = st().prefs.appearance;
    if (a === 'light' || a === 'dark') document.documentElement.dataset.theme = a;
    else delete document.documentElement.dataset.theme;
  }
  function doImport(txt) {
    try { S.importJSON(txt); toast('Backup imported.'); }
    catch (err) { toast(err.message && err.message.includes('Dispatch') ? err.message : 'That file couldn’t be read as a backup.'); }
  }

  /* =====================================================================
     ONBOARDING
     ===================================================================== */
  let obStep = 0;
  function renderOnboard() {
    const ob = $('#onboard'), p = st().prefs;
    ob.hidden = false;
    const dots = '<div class="dots" aria-hidden="true">' + [0, 1, 2, 3].map(k => '<i' + (k === obStep ? ' class="on"' : '') + '></i>').join('') + '</div>';
    const anySubj = Object.keys(App.SUBJECTS).some(k => p.subjects[k] !== false);
    const steps = [
      '<div class="ob-hero s-olive">' + topo('welcome') + '<span class="ob-brand">Dispatch</span></div>' +
      '<h1>Short, sharp ideas from history, geography and science.</h1><p>Tuned to what you love. Tested so it sticks. Free, with no account.</p>' +
      '<button class="btn signal big wide" data-ob="next">Set up my feed</button>' +
      '<label class="linkbtn ob-restore">Restore a backup<input type="file" class="sr-only" data-import accept="application/json,.json"></label>',
      '<h2>What do you want to learn?</h2><p>Pick one or more. You can change this any time.</p><div class="tiles">' + Object.keys(App.SUBJECTS).map(k =>
        '<button class="tile s-' + k + '" data-ob-subj="' + k + '" aria-pressed="' + (p.subjects[k] !== false) + '">' + topo('tile' + k) + '<b>' + App.SUBJECTS[k] + '</b><small>' + App.cards().filter(c => c.subject === k).length + ' ideas</small><span class="tick">' + ic('check') + '</span></button>').join('') + '</div>' +
      '<button class="btn primary big wide" data-ob="next"' + (anySubj ? '' : ' disabled') + '>Next</button>',
      '<h2>What should most ideas be about?</h2><p>Slide up what you love. The feed also learns from what you like, save and skip.</p><div class="panel" style="padding:6px 16px">' + sliders(p) + '</div>' +
      '<button class="btn primary big wide" data-ob="next">Next</button>',
      '<h2>How many ideas a day?</h2><p>Each one takes about a minute. A short quiz afterwards locks them in.</p><div class="goals">' +
      [[5, 'Quick', 'About 5 minutes'], [10, 'Steady', 'About 10 minutes'], [15, 'Deep', 'About 15 minutes']].map(g =>
        '<button class="goal" data-ob-goal="' + g[0] + '" aria-pressed="' + (p.goal === g[0]) + '"><b>' + g[0] + '</b><span>' + g[1] + '<small>' + g[2] + '</small></span></button>').join('') + '</div>' +
      '<button class="btn signal big wide" data-ob="finish">Start reading</button>'
    ];
    ob.innerHTML = '<div class="ob-in">' + (obStep ? '<button class="linkbtn" data-ob="back" style="justify-self:start">' + ic('back') + 'Back</button>' : '') + steps[obStep] + dots + '</div>';
    ob.tabIndex = -1; ob.focus({ preventScroll: true });
  }
  $('#onboard').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const p = st().prefs;
    if (b.dataset.ob === 'next') { obStep = Math.min(3, obStep + 1); return renderOnboard(); }
    if (b.dataset.ob === 'back') { obStep = Math.max(0, obStep - 1); return renderOnboard(); }
    if (b.dataset.obSubj) { const k = b.dataset.obSubj; p.subjects[k] = p.subjects[k] === false; S.save(); return renderOnboard(); }
    if (b.dataset.obGoal) { p.goal = +b.dataset.obGoal; S.save(); return renderOnboard(); }
    if (b.dataset.ob === 'finish') {
      st().onboarded = true; prefsChanged(); S.flush();
      $('#onboard').hidden = true; $('#onboard').innerHTML = '';
      location.hash = '#today'; route();
    }
  });

  /* =====================================================================
     EVENTS
     ===================================================================== */
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-act],[data-ex],[data-chip],[data-subj],[data-goal],[data-appear],[data-arate],[data-anext]');
    if (!b) return;
    if (b.dataset.ex) { ex.tab = b.dataset.ex; return renderExplore(); }
    if (b.dataset.chip) {
      ex[b.dataset.chip] = b.dataset.v;
      $$('[data-chip="' + b.dataset.chip + '"]').forEach(x => x.setAttribute('aria-pressed', x === b));
      return listLib();
    }
    if (b.dataset.subj) {
      const p = st().prefs, k = b.dataset.subj, on = p.subjects[k] !== false;
      if (on && Object.keys(App.SUBJECTS).filter(x => p.subjects[x] !== false).length === 1) { toast('Keep at least one subject on.'); return; }
      p.subjects[k] = !on; b.setAttribute('aria-pressed', !on); prefsChanged(); toast('Feed re-tuned.'); return;
    }
    if (b.dataset.goal) { st().prefs.goal = +b.dataset.goal; $$('[data-goal]').forEach(x => x.setAttribute('aria-pressed', x === b)); prefsChanged(); return; }
    if (b.dataset.appear) { st().prefs.appearance = b.dataset.appear; $$('[data-appear]').forEach(x => x.setAttribute('aria-pressed', x === b)); S.save(); applyAppearance(); return; }
    if (b.dataset.arate) { App.audio.setRate(+b.dataset.arate); $$('[data-arate]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    if (b.dataset.anext) { st().prefs.audio.next = b.dataset.anext === '1'; S.save(); $$('[data-anext]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }

    const act = b.dataset.act;
    const host = b.closest('[data-id]');
    const id = b.dataset.id || (host && host.dataset.id);
    const c = id && App.card(id);
    switch (act) {
      case 'like': if (c) { const on = S.like(c); syncCard(id); toast(on ? 'Liked. You’ll see more like this.' : 'Like removed.'); } break;
      case 'down': if (c) {
        const on = S.down(c); syncCard(id); toast(on ? 'Got it. Fewer ideas like this.' : 'Undone.');
        const sl = b.closest('.slide'); if (on && sl && sl.nextElementSibling) sl.nextElementSibling.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      } break;
      case 'stash': if (id) {
        if (!S.stashesOf(id).length && S.toggleStash('saved', id)) syncCard(id);
        openSheet({ t: 'stash', item: id });
        if (id.startsWith('w:')) App.wiki.summary(id.slice(2)).then(S.rememberWiki);
      } break;
      case 'deeper': case 'open': if (c) openSheet({ t: 'card', id }); break;
      case 'listen': if (c) {
        const top = stack[stack.length - 1];
        if (!sheetEl.hidden && top && top.t === 'card' && top.id === c.id) App.audio.playCard(c.id, $('.deep', sheetBody));
        else openSheet({ t: 'card', id: c.id, autoplay: true });
      } break;
      case 'rabbit': if (b.dataset.title) openSheet({ t: 'wiki', title: b.dataset.title }); break;
      case 'crumb': { const k = +b.dataset.i; stack = stack.slice(0, k + 1); renderSheet(); break; }
      case 'close-sheet': closeSheet(); break;
      case 'back-sheet': backSheet(); break;
      case 'mini': if (c) openSheet({ t: 'mini', id }); break;
      case 'nav': navFeed(+b.dataset.dir); break;
      case 'more': moreFeed(); break;
      case 'otd-more': { const list = todayEl && $('.otd-list', todayEl); if (list && list._all) { renderOTD(list, list._n + 6); if (list._n >= list._all.length) b.hidden = true; } break; }
      case 'recall-add': {
        b.disabled = true;
        const s = await App.wiki.summary(b.dataset.title);
        b.disabled = false;
        if (!s) toast('That needs a connection to Wikipedia.');
        else if (S.addRecall(s)) { toast('Added to Recall. It’s in today’s quiz.'); b.innerHTML = ic('check') + 'In Recall'; }
        else toast('Already in your Recall deck.');
        break;
      }
      case 'quiz-start': startQuiz('daily'); break;
      case 'drill': startQuiz('drill'); break;
      case 'disc-more': addDisc(8); break;
      case 'disc-shuffle': disc = null; renderExplore(); break;
      case 'unstash': S.toggleStash(b.dataset.sid, b.dataset.item); syncCard(b.dataset.item); renderStash(); break;
      case 'stash-rename': {
        const box = b.closest('.stashbox'), x = st().stashes.find(z => z.id === b.dataset.sid); if (!x) break;
        const tools = $('.stash-tools', box);
        tools.innerHTML = '<form class="inline-form" data-form="stash-rename" data-sid="' + esc(x.id) + '" style="margin:0;flex:1"><input type="text" name="n" value="' + esc(x.name) + '" maxlength="40" aria-label="Stash name"><button class="btn primary">Save</button></form>';
        $('input', tools).focus(); break;
      }
      case 'stash-delete':
        if (confirmDel === b.dataset.sid) { confirmDel = null; S.deleteStash(b.dataset.sid); toast('Stash deleted.'); }
        else { confirmDel = b.dataset.sid; setTimeout(() => { if (confirmDel === b.dataset.sid) { confirmDel = null; if (current === 'stash') renderStash(); } }, 4000); }
        renderStash(); break;
      case 'export': {
        const blob = new Blob([S.exportJSON()], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'dispatch-backup-' + D.today() + '.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        toast('Backup downloaded.'); break;
      }
      case 'copy-backup':
        try { await navigator.clipboard.writeText(S.exportJSON()); toast('Backup copied. Paste it on your other device.'); }
        catch (err) { toast('Copy was blocked. Use Download backup instead.'); }
        break;
      case 'paste-import': { const t = $('#pasteBox').value.trim(); if (t) doImport(t); else toast('Paste a backup first.'); break; }
      case 'reset':
        if (confirmReset) { confirmReset = false; S.reset(); toast('All progress erased.'); }
        else { confirmReset = true; renderProfile(); setTimeout(() => { if (confirmReset) { confirmReset = false; if (current === 'profile') renderProfile(); } }, 4000); }
        break;
    }
  });

  document.addEventListener('submit', e => {
    const f = e.target;
    if (f.dataset.form === 'stash-new') {
      e.preventDefault(); const n = f.n.value.trim(); if (!n) return;
      const id = S.newStash(n); stashOpen.add(id); renderStash(); toast('Created “' + n + '”.');
    } else if (f.dataset.form === 'stash-rename') {
      e.preventDefault(); S.renameStash(f.dataset.sid, f.n.value); renderStash();
    }
  });
  document.addEventListener('toggle', e => {
    const d = e.target; if (!d.classList || !d.classList.contains('stashbox')) return;
    if (d.open) stashOpen.add(d.dataset.sid); else stashOpen.delete(d.dataset.sid);
  }, true);
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'exq') { ex.q = t.value; listLib(); }
    else if (t.dataset && t.dataset.themeW) {
      st().prefs.themes[t.dataset.themeW] = +t.value;
      const out = t.parentNode.querySelector('output'); if (out) out.textContent = sliderWord(+t.value);
      prefsChanged();
    }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'exEra') { ex.era = t.value; listLib(); }
    else if (t.id === 'exRegion') { ex.region = t.value; listLib(); }
    else if (t.matches('[data-import]') && t.files && t.files[0]) { t.files[0].text().then(doImport); t.value = ''; }
  });
  document.addEventListener('keydown', e => {
    if (!$('#onboard').hidden) return;
    if (App.audio.key(e)) return;
    if (!sheetEl.hidden) { if (e.key === 'Escape') closeSheet(); return; }
    if (!$('#onboard').hidden || current !== 'today') return;
    if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return;
    if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'PageDown') { e.preventDefault(); navFeed(1); }
    else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'PageUp') { e.preventDefault(); navFeed(-1); }
  });

  /* =====================================================================
     ROUTER + START
     ===================================================================== */
  const routes = { today: renderToday, explore: renderExplore, recall: renderRecall, stash: renderStash, profile: renderProfile };
  let current = null;
  function route() {
    const h = (location.hash || '#today').slice(1);
    const r = routes[h] ? h : 'today';
    if (current === 'today' && r !== 'today' && todayEl) { const f = $('.feed', todayEl); if (f) todayEl._scroll = f.scrollTop; }
    current = r;
    $$('.tabs a').forEach(a => { if (a.dataset.route === r) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (!sheetEl.hidden) closeSheet();
    if (!st().onboarded) { view.innerHTML = ''; return; }
    if (r !== 'today') view.scrollTop = 0;
    routes[r]();
  }
  addEventListener('hashchange', route);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && todayDate && todayDate !== D.today()) { todayEl = null; session = null; route(); updateHeader(); }
  });
  App.on('reset', () => {
    App.audio.stop();
    todayEl = null; disc = null; session = null; confirmReset = false;
    applyAppearance(); updateHeader();
    if (!st().onboarded) { obStep = 0; renderOnboard(); }
    else if (!$('#onboard').hidden) { $('#onboard').hidden = true; $('#onboard').innerHTML = ''; if (!location.hash || location.hash === '#') location.hash = '#today'; }
    route();
  });

  /* ---------- listen mode: how the player follows the feed ---------- */
  App.audio.nextFor = id => {
    if (!st().onboarded || !App.cards().length) return null;
    const s = st(), ids = ensureFeed(), k = ids.indexOf(id), t = D.today();
    const ok = x => x !== id && !(s.seen[x] || {}).down && App.audio.info(x);
    if (k >= 0) return ids.slice(k + 1).find(ok) || null;
    return ids.find(x => ok(x) && (s.seen[x] || {}).readOn !== t) || null;
  };
  App.audio.onAdvance = (from, to) => {
    const top = stack[stack.length - 1], c = App.card(to);
    if (!sheetEl.hidden && top && top.t === 'card' && top.id === from) { stack[stack.length - 1] = { t: 'card', id: to }; renderSheet(); }
    if (c) toast('Up next: ' + c.title);
  };
  App.audio.onOpen = id => {
    const top = stack[stack.length - 1];
    if (!sheetEl.hidden && top && top.t === 'card' && top.id === id) return;
    if (App.card(id)) openSheet({ t: 'card', id });
  };
  App.on('audio:half', id => {
    const c = App.card(id); if (!c) return;
    const g = st().prefs.goal, before = S.todayStats().read;
    if (S.markRead(c)) {
      syncCard(id);
      if (before < g && S.todayStats().read >= g) toast('Daily goal hit. Your quiz is waiting in Recall.');
    }
  });

  $$('[data-ic]').forEach(el => { el.outerHTML = ic(el.dataset.ic); });
  applyAppearance();
  updateHeader();
  route();
  if (!st().onboarded) renderOnboard();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(err => console.warn('Offline mode unavailable', err)));
  }
})();
