/* Dispatch: listen mode.
   Ideas: pre-recorded narration (Kokoro-82M) with exact word timings, highlighted as they are spoken.
   Wikipedia text: the device's own voice, highlighted word by word where the voice reports it,
   otherwise sentence by sentence. */
(function () {
  'use strict';
  const App = window.App;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const RATES = [0.85, 1, 1.25, 1.5];
  const ic = (n, c) => (App.ic ? App.ic(n, c) : '');
  const esc = s => App.esc(s);
  const prefs = () => App.store.state.prefs.audio;
  const fmt = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const rateLabel = r => (r === 1 ? '1' : String(r)) + '×';

  /* ---------- which ideas have recordings ---------- */
  let idx = null, idxP = null;
  function loadIndex() {
    if (!idxP) {
      idxP = fetch('audio/index.json', { cache: 'no-cache' })
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(j => { idx = (j && j.ids) || {}; sync(); return idx; })
        .catch(() => { idxP = null; return idx || {}; });
    }
    return idxP;
  }
  const info = id => (idx && idx[id]) || null;

  /* ---------- state ---------- */
  const el = document.createElement('audio');
  el.preload = 'auto';
  el.setAttribute('playsinline', '');
  document.body.appendChild(el);
  let T = null, raf = 0, tok = 0;
  const playing = () => !!T && (T.mode === 'rec' ? !el.paused && !el.ended : !T.paused);

  /* ---------- recorded ideas ---------- */
  function playCard(id, root) {
    const c = App.card(id); if (!c) return;
    if (T && T.id === id) { toggle(); return; }
    const inf = info(id);
    if (!inf) {
      if (!idx) { loadIndex().then(i => (i && i[id] ? playCard(id, root) : speakCard(c, root))); return; }
      speakCard(c, root); return;
    }
    stop();
    const tr = T = { mode: 'rec', id, title: c.title, sub: c.subject, dur: inf.d, keys: null, st: null, en: null, segFirst: null,
      wi: -1, wiRaw: -1, half: false, root: null, spans: null, userAt: 0, off: false };
    el.src = 'audio/' + encodeURIComponent(id) + '.mp3?v=' + inf.v;
    el.defaultPlaybackRate = el.playbackRate = prefs().rate;
    // Called straight from the tap, so iPhone allows it to start.
    el.play().catch(err => { if (T === tr && err && err.name === 'NotAllowedError') App.toast('Tap play to start listening.'); sync(); });
    fetch('audio/' + encodeURIComponent(id) + '.json?v=' + inf.v)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(j => {
        if (T !== tr) return;
        const keys = [], st = [], en = [], sf = [];
        j.seg.forEach((ws, si) => { sf.push(keys.length); ws.forEach((p, wi) => { keys.push(si + ':' + wi); st.push(p[0] / 1000); en.push(p[1] / 1000); }); });
        Object.assign(tr, { keys, st, en, segFirst: sf, dur: j.dur || tr.dur });
        bind(); tick(true);
      })
      .catch(() => { /* the audio still plays; only the highlighting is missing */ });
    session(); emit();
  }

  function tick(force) {
    if (!T || T.mode !== 'rec') return;
    const t = el.currentTime;
    if (T.st) {
      let lo = 0, hi = T.st.length - 1, i = -1;
      while (lo <= hi) { const m = (lo + hi) >> 1; if (T.st[m] <= t + 0.03) { i = m; lo = m + 1; } else hi = m - 1; }
      T.wiRaw = i;
      const lit = i >= 0 && t <= T.en[i] + 0.35 ? i : -1;   // no highlight in the pauses between paragraphs
      if (lit !== T.wi || force) {
        const sp = T.spans;
        if (sp) {
          if (sp[T.wi]) sp[T.wi].classList.remove('on');
          if (sp[lit]) sp[lit].classList.add('on');
          const target = sp[lit] || (force ? sp[i] : null);
          if (target) follow(target, force);
        }
        T.wi = lit;
      }
    }
    progress();
    if (!T.half && T.dur && t / T.dur >= 0.5) { T.half = true; App.emit('audio:half', T.id); }
  }
  function loop() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame() { raf = 0; tick(); if (T && T.mode === 'rec' && !el.paused) loop(); }

  el.addEventListener('play', () => { loop(); sync(); });
  el.addEventListener('playing', () => setBusy(false));
  el.addEventListener('waiting', () => setBusy(true));
  el.addEventListener('pause', () => sync());
  el.addEventListener('seeked', () => tick(true));
  el.addEventListener('timeupdate', () => { if (el.paused) tick(); posState(); });
  el.addEventListener('ratechange', posState);
  el.addEventListener('ended', ended);
  el.addEventListener('error', () => {
    if (T && T.mode === 'rec' && el.getAttribute('src')) { App.toast('Couldn’t play the narration. Check your connection.'); stop(); }
  });

  function ended() {
    if (!T || T.mode !== 'rec') return;
    const from = T.id;
    if (!T.half) { T.half = true; App.emit('audio:half', from); }
    const nx = prefs().next && API.nextFor ? API.nextFor(from) : null;
    if (nx && info(nx)) { playCard(nx); if (API.onAdvance) API.onAdvance(from, nx); }
    else { stop(); App.toast(prefs().next ? 'That’s the end of today’s ideas.' : 'Finished.'); }
  }
  function nextIdea() {
    if (!T || T.mode !== 'rec') return;
    const from = T.id, nx = API.nextFor ? API.nextFor(from) : null;
    if (nx && info(nx)) { playCard(nx); if (API.onAdvance) API.onAdvance(from, nx); }
    else App.toast('No more ideas in today’s feed.');
  }
  function nextPara() {
    if (!T) return;
    if (T.mode !== 'rec') { ttsJump(T.si + 1); return; }
    if (!T.segFirst) { skip(15); return; }
    const t = el.currentTime, k = T.segFirst.findIndex(f => T.st[f] > t + 0.25);
    if (k < 0) nextIdea(); else el.currentTime = Math.max(0, T.st[T.segFirst[k]] - 0.05);
  }
  function skip(d) {
    if (!T) return;
    if (T.mode !== 'rec') { ttsJump(T.si + (d > 0 ? 1 : -1)); return; }
    const end = (T.dur || el.duration || 0) - 0.2;
    el.currentTime = Math.max(0, Math.min(end, el.currentTime + d));
  }

  /* ---------- the text on screen ---------- */
  function bind() {
    if (!T || T.mode !== 'rec') return;
    const root = $('.deep[data-id="' + CSS.escape(T.id) + '"]');
    if (root && root === T.root && (T.spans || !T.keys)) return;
    unbindRoot();
    if (!root) return;
    T.root = root; root.classList.add('listening');
    T.spans = T.keys ? T.keys.map(k => root.querySelector('[data-w="' + k + '"]')) : null;
    T.scroller = scrollerOf(root); watchScroll(T);
    T.wi = -1; tick(true);
  }
  function unbindRoot() {
    if (!T) return;
    if (T.unwatch) { T.unwatch(); T.unwatch = null; }
    if (T.root) T.root.classList.remove('listening');
    (T.mode === 'rec' ? T.spans || [] : T.words || []).forEach(s => s && s.classList.remove('on', 's-on'));
    if (T.mode === 'rec') { T.root = null; T.spans = null; }
  }
  function scrollerOf(n) {
    for (let p = n.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
    }
    return null;
  }
  function watchScroll(tr) {
    const sc = tr.scroller; if (!sc) return;
    const mark = () => { tr.userAt = Date.now(); };
    const onScroll = () => { if (tr.off && tr.cur && inView(tr.cur, sc)) setOff(tr, false); };
    const evs = ['wheel', 'touchmove', 'keydown', 'pointerdown'];
    evs.forEach(ev => sc.addEventListener(ev, mark, { passive: true }));
    sc.addEventListener('scroll', onScroll, { passive: true });
    tr.unwatch = () => { evs.forEach(ev => sc.removeEventListener(ev, mark)); sc.removeEventListener('scroll', onScroll); };
  }
  function inView(n, sc) {
    const r = n.getBoundingClientRect(), s = sc.getBoundingClientRect();
    return r.top >= s.top + 40 && r.bottom <= s.bottom - 40;
  }
  function follow(n, force) {
    T.cur = n;
    const sc = T.scroller; if (!sc || !n.isConnected) return;
    if (inView(n, sc)) { if (T.off) setOff(T, false); return; }
    if (!force && Date.now() - T.userAt < 4000) { if (!T.off) setOff(T, true); return; }
    const r = n.getBoundingClientRect(), s = sc.getBoundingClientRect();
    sc.scrollTo({ top: sc.scrollTop + (r.top - s.top) - s.height * 0.3, behavior: force || reduceMotion ? 'auto' : 'smooth' });
    if (T.off) setOff(T, false);
  }
  function setOff(tr, v) { tr.off = v; const f = $('#player .pl-follow'); if (f) f.hidden = !v; }
  function jumpTo(w) {
    if (T.mode === 'rec') {
      const k = T.spans ? T.spans.indexOf(w) : -1; if (k < 0) return;
      T.userAt = 0; el.currentTime = Math.max(0, T.st[k] - 0.02);
      if (el.paused) play();
    } else {
      const k = T.sents.findIndex(s => s.spans.includes(w)); if (k >= 0) ttsJump(k);
    }
  }

  /* ---------- device voice (Wikipedia, and any idea not yet recorded) ---------- */
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/i;
  const GOOD = /samantha|alex|ava|allison|susan|tom|daniel|serena|kate|oliver|moira|karen|tessa|evan|nathan|zoe|joelle|noelle|aaron|nicky|jenny|aria|guy|libby|sonia|ryan/i;
  let voice = null;
  function pickVoice() {
    if (!synth) return null;
    const score = v => (NOVELTY.test(v.name) ? -100 : 0) +
      (/premium/i.test(v.name) ? 60 : /enhanced/i.test(v.name) ? 50 : /natural|neural/i.test(v.name) ? 45 : /siri/i.test(v.name) ? 40 : /google/i.test(v.name) ? 30 : 0) +
      (GOOD.test(v.name) ? 10 : 0) + (/en[-_]us/i.test(v.lang) ? 8 : /en[-_]gb/i.test(v.lang) ? 5 : 0) + (v.localService ? 2 : 0) + (v.default ? 1 : 0);
    const vs = synth.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang)).sort((a, b) => score(b) - score(a));
    voice = vs[0] || null;
    return voice;
  }
  if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice); else synth.onvoiceschanged = pickVoice; }

  // Wrap each word of a block in a span, skipping buttons and links.
  function wrap(block) {
    if (block._words && block._words.length && block._words[0].isConnected) return block._words;
    const out = [], nodes = [];
    const tw = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentElement && n.parentElement.closest('button, a, [data-au]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    while (tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(n => {
      if (!n.nodeValue.trim()) return;
      const f = document.createDocumentFragment();
      n.nodeValue.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) f.appendChild(document.createTextNode(p));
        else { const s = document.createElement('span'); s.className = 'w'; s.textContent = p; f.appendChild(s); out.push(s); }
      });
      n.parentNode.replaceChild(f, n);
    });
    block._words = out;
    return out;
  }
  const ABBR = /^(mr|mrs|ms|dr|st|mt|vs|etc|e\.g|i\.e|u\.s|u\.k|no|jr|sr|c|ca|gen|col|capt|lt|sgt|approx)\.$/i;
  function sentencesFrom(groups) {
    const out = [];
    groups.forEach(g => {
      let cur = [];
      g.forEach((sp, j) => {
        cur.push(sp);
        const w = sp.textContent, bare = w.replace(/["'”’)\]]+$/, '');
        const end = j === g.length - 1 || (/[.!?]$/.test(bare) && !ABBR.test(bare) && !/^[A-Z]\.$/.test(bare));
        if (end) { out.push(sentence(cur)); cur = []; }
      });
    });
    return out;
  }
  function sentence(spans) {
    let text = ''; const offs = [];
    spans.forEach((sp, k) => {
      if (k) text += spans[k - 1].closest('.yr') && !sp.closest('.yr') ? ', ' : ' ';
      offs.push(text.length); text += sp.textContent;
    });
    return { text, spans, offs };
  }
  function speakGroups(groups, opt) {
    if (!synth) { App.toast('This browser can’t read text aloud.'); return; }
    stop();
    const sents = sentencesFrom(groups.filter(g => g.length));
    if (!sents.length) return;
    if (!voice) pickVoice();
    T = { mode: 'tts', id: opt.id || null, title: opt.title || 'Wikipedia', sub: opt.sub || null, root: opt.root,
      sents, si: 0, paused: false, words: sents.flatMap(s => s.spans), cur: null, userAt: 0, off: false };
    T.root.classList.add('listening');
    T.scroller = scrollerOf(T.root); watchScroll(T);
    speakSentence();
    emit();
  }
  function speakCard(c, root) {
    root = root || $('.deep[data-id="' + CSS.escape(c.id) + '"]');
    if (!root) return;
    const g = {};
    $$('.w[data-w]', root).forEach(sp => { const si = +sp.dataset.w.split(':')[0]; (g[si] = g[si] || []).push(sp); });
    speakGroups(Object.keys(g).map(Number).sort((a, b) => a - b).map(k => g[k]), { id: c.id, title: c.title, sub: c.subject, root });
  }
  function speakFrom(b) {
    const root = b.closest(b.dataset.root); if (!root) return;
    if (T && T.mode === 'tts' && T.root === root) { toggle(); return; }
    const blocks = $$(b.dataset.blocks, root);
    const title = b.dataset.title || (blocks[0] ? blocks[0].textContent.trim().slice(0, 80) : 'Wikipedia');
    speakGroups(blocks.map(wrap), { root, title });
  }
  function speakSentence() {
    if (!T || T.mode !== 'tts') return;
    const tr = T, s = tr.sents[tr.si];
    if (!s || !s.spans[0].isConnected) { stop(); return; }
    const my = ++tok;
    tr.words.forEach(w => w.classList.remove('on', 's-on'));
    s.spans.forEach(w => w.classList.add('s-on'));
    follow(s.spans[0], false);
    const u = new SpeechSynthesisUtterance(s.text);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-US';
    u.rate = prefs().rate;
    u.onboundary = e => {
      if (my !== tok || (e.name && e.name !== 'word')) return;
      let k = 0; while (k + 1 < s.offs.length && s.offs[k + 1] <= e.charIndex) k++;
      s.spans.forEach(w => w.classList.remove('on'));
      s.spans[k].classList.add('on'); follow(s.spans[k], false);
    };
    u.onend = () => {
      if (my !== tok || T !== tr) return;
      if (tr.si + 1 < tr.sents.length) { tr.si++; speakSentence(); } else stop();
    };
    u.onerror = e => {
      if (my !== tok || T !== tr || e.error === 'interrupted' || e.error === 'canceled') return;
      App.toast('Your device’s voice stopped. Try again.'); stop();
    };
    tr.u = u; // keep a reference: some browsers drop events of collected utterances
    hush();
    // Chrome can silently drop a speak() issued right after cancel(), so leave a short gap.
    const go = () => { if (my !== tok || T !== tr) return; synth.resume(); synth.speak(u); };
    const wait = 150 - (Date.now() - hushedAt);
    if (wait > 0) setTimeout(go, wait); else go();
    progress();
  }
  let hushedAt = 0;
  function hush() { if (synth && (synth.speaking || synth.pending)) { synth.cancel(); hushedAt = Date.now(); } }
  function ttsPause() { if (!T) return; T.paused = true; tok++; hush(); sync(); }
  function ttsResume() { if (!T) return; T.paused = false; speakSentence(); sync(); }
  function ttsJump(i) { if (!T) return; T.si = Math.max(0, Math.min(T.sents.length - 1, i)); T.paused = false; T.userAt = 0; speakSentence(); sync(); }

  /* ---------- controls ---------- */
  function play() { if (!T) return; if (T.mode === 'rec') el.play().catch(() => {}); else ttsResume(); }
  function pause() { if (!T) return; if (T.mode === 'rec') el.pause(); else ttsPause(); }
  function toggle() { if (!T) return; if (playing()) pause(); else play(); }
  function setRate(r) {
    prefs().rate = r; App.store.save();
    el.defaultPlaybackRate = r;
    if (T && T.mode === 'rec') el.playbackRate = r;
    if (T && T.mode === 'tts' && !T.paused) speakSentence();
    $$('[data-au="rate"]').forEach(b => { b.textContent = rateLabel(r); });
  }
  function cycleRate() { const i = RATES.indexOf(prefs().rate); setRate(RATES[(i + 1) % RATES.length]); }
  function stop() {
    tok++;
    try { hush(); } catch (e) { /* ignore */ }
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (T) unbindRoot();
    T = null;
    if (el.getAttribute('src')) { el.pause(); el.removeAttribute('src'); el.load(); }
    if ('mediaSession' in navigator) { try { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; } catch (e) { /* ignore */ } }
    emit();
  }

  /* ---------- lock screen and headphone controls ---------- */
  function session() {
    if (!('mediaSession' in navigator) || !T || T.mode !== 'rec' || typeof MediaMetadata === 'undefined') return;
    const art = n => ({ src: new URL('icons/icon-' + n + '.png', location.href).href, sizes: n + 'x' + n, type: 'image/png' });
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: T.title, artist: 'Dispatch', album: (App.SUBJECTS && App.SUBJECTS[T.sub]) || 'Dispatch', artwork: [art(512), art(192)] });
    } catch (e) { /* ignore */ }
  }
  function posState() {
    if (!T || T.mode !== 'rec' || !('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
    const d = el.duration; if (!isFinite(d) || !d) return;
    try { navigator.mediaSession.setPositionState({ duration: d, playbackRate: el.playbackRate, position: Math.min(d, el.currentTime) }); } catch (e) { /* ignore */ }
  }
  if ('mediaSession' in navigator) {
    const H = {
      play: () => play(), pause: () => pause(), stop: () => stop(),
      seekbackward: d => skip(-((d && d.seekOffset) || 10)), seekforward: d => skip((d && d.seekOffset) || 10),
      seekto: d => { if (T && T.mode === 'rec' && d && d.seekTime != null) el.currentTime = d.seekTime; },
      previoustrack: () => { if (T && T.mode === 'rec') el.currentTime = 0; }, nexttrack: () => nextIdea()
    };
    Object.keys(H).forEach(k => { try { navigator.mediaSession.setActionHandler(k, H[k]); } catch (e) { /* unsupported action */ } });
  }

  /* ---------- player bar (in the sheet) and mini player (above the tabs) ---------- */
  function sheetOpen() { return document.body.classList.contains('sheet-open'); }
  function playerHTML() {
    const rec = T.mode === 'rec', here = T.root && T.root.isConnected;
    return (here ? '' : '<button class="pl-np" data-au="open">Now playing: <b>' + esc(T.title) + '</b></button>') +
      '<button class="pl-follow" data-au="follow" hidden>' + ic('chev') + 'Back to where I am</button>' +
      '<div class="pl-scrub"><span class="pl-t">0:00</span><input class="pl-range" type="range" data-au-range min="0" max="' + (rec ? 1000 : Math.max(1, T.sents.length - 1)) +
      '" step="1" value="0" aria-label="' + (rec ? 'Position' : 'Sentence') + '"><span class="pl-d">' + (rec ? fmt(T.dur) : 'Device voice') + '</span></div>' +
      '<div class="pl-ctl"><button class="pl-rate" data-au="rate" aria-label="Playback speed">' + rateLabel(prefs().rate) + '</button>' +
      '<div class="pl-mid"><button class="iconbtn" data-au="back" aria-label="' + (rec ? 'Back 10 seconds' : 'Previous sentence') + '">' + ic('back10') + '</button>' +
      '<button class="pl-play" data-au="toggle" aria-label="Pause"></button>' +
      '<button class="iconbtn" data-au="para" aria-label="' + (rec ? 'Next paragraph' : 'Next sentence') + '">' + ic('ff', 'fill') + '</button>' +
      (rec ? '<button class="iconbtn" data-au="next" aria-label="Next idea">' + ic('skip', 'fill') + '</button>' : '') + '</div>' +
      '<button class="iconbtn pl-stop" data-au="stop" aria-label="Stop listening">' + ic('x') + '</button></div>';
  }
  function miniHTML() {
    return '<div class="mini-prog" aria-hidden="true"></div>' +
      '<button class="mini-open s-' + esc(T.sub || 'olive') + '" data-au="open" aria-label="Open what’s playing: ' + esc(T.title) + '"><span class="mini-dot" aria-hidden="true"></span>' +
      '<span class="mini-txt"><b>' + esc(T.title) + '</b><small class="mini-t"></small></span></button>' +
      '<button class="iconbtn" data-au="toggle" aria-label="Pause"></button>' +
      '<button class="iconbtn" data-au="stop" aria-label="Stop listening">' + ic('x') + '</button>';
  }
  let lastSig = '';
  function sync() {
    if (T && T.mode === 'tts' && T.words[0] && !T.words[0].isConnected) { stop(); return; }
    if (T && T.mode === 'rec') bind();
    const player = $('#player'), mini = $('#mini'), open = sheetOpen(), on = !!T, pl = playing();
    if (player) player.hidden = !(on && open);
    if (mini) mini.hidden = !(on && !open);
    document.body.classList.toggle('has-mini', on && !open);
    const sig = on ? [T.mode, T.id, T.title, open, !!(T.root && T.root.isConnected), T.mode === 'tts' ? T.sents.length : T.dur].join('|') : '';
    if (sig !== lastSig) {
      lastSig = sig;
      if (on && open && player) player.innerHTML = playerHTML();
      if (on && !open && mini) mini.innerHTML = miniHTML();
      if (T) T.lastSec = -1;
    }
    $$('[data-au="toggle"]').forEach(b => {
      const k = pl ? 'pause' : 'play', cur = b.dataset.state;
      if (cur !== k) { b.innerHTML = ic(k, 'fill'); b.dataset.state = k; }
      b.setAttribute('aria-label', pl ? 'Pause' : 'Play');
    });
    progress();
    // Listen buttons on ideas
    $$('[data-act="listen"]').forEach(b => {
      const host = b.closest('[data-id]'), id = b.dataset.id || (host && host.dataset.id);
      const act = !!T && T.id === id, p = act && pl;
      if (b.classList.contains('listen-pill')) {
        const l = $('.lp-l', b), d = $('.lp-d', b), i = info(id);
        if (l) l.textContent = p ? 'Pause' : act ? 'Resume' : 'Listen';
        if (d) d.textContent = i ? fmt(i.d) : '';
        const want = p ? 'pause' : 'headphones';
        if (b.dataset.state !== want) { const old = $('svg', b); if (old) old.outerHTML = ic(want, want === 'pause' ? 'fill' : ''); b.dataset.state = want; }
      } else b.setAttribute('aria-pressed', act);
    });
    // Listen buttons on Wikipedia text
    $$('[data-au="speak"]').forEach(b => {
      const r = b.closest(b.dataset.root), act = !!T && T.mode === 'tts' && T.root === r, l = $('.lbl', b);
      if (l) l.textContent = act ? (pl ? 'Pause' : 'Resume') : 'Listen';
      b.setAttribute('aria-pressed', act);
    });
  }
  function setBusy(v) { $$('[data-au="toggle"]').forEach(b => b.classList.toggle('busy', v)); }
  function progress() {
    if (!T) return;
    const rec = T.mode === 'rec';
    const pos = rec ? el.currentTime : T.si, max = rec ? T.dur || el.duration || 0 : Math.max(1, T.sents.length - 1);
    const frac = max ? Math.min(1, pos / max) : 0;
    const r = $('#player .pl-range'); if (r && !T.scrub) r.value = rec ? Math.round(frac * 1000) : T.si;
    const m = $('#mini'); if (m) m.style.setProperty('--p', frac.toFixed(4));
    const sec = rec ? Math.floor(pos) : T.si;
    if (sec !== T.lastSec) {
      T.lastSec = sec;
      const a = $('#player .pl-t'); if (a) a.textContent = rec ? fmt(pos) : T.si + 1 + ' of ' + T.sents.length;
      const b = $('#mini .mini-t'); if (b) b.textContent = rec ? fmt(pos) + ' / ' + fmt(max) : 'Sentence ' + (T.si + 1) + ' of ' + T.sents.length;
    }
  }
  function emit() { sync(); App.emit('audio', { active: !!T, id: T && T.id, mode: T && T.mode }); }

  /* ---------- input ---------- */
  document.addEventListener('click', e => {
    const w = e.target.closest('.w');
    if (w && T && T.root && T.root.contains(w)) { jumpTo(w); return; }
    const b = e.target.closest('[data-au]'); if (!b) return;
    switch (b.dataset.au) {
      case 'toggle': toggle(); break;
      case 'back': skip(-10); break;
      case 'para': nextPara(); break;
      case 'next': nextIdea(); break;
      case 'rate': cycleRate(); break;
      case 'stop': stop(); break;
      case 'speak': speakFrom(b); break;
      case 'follow': if (T && T.cur) { T.userAt = 0; follow(T.cur, true); } break;
      case 'open':
        if (T && T.mode === 'rec' && API.onOpen) API.onOpen(T.id);
        else if (T && T.cur) T.cur.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
        break;
    }
  });
  document.addEventListener('input', e => {
    const r = e.target.closest && e.target.closest('[data-au-range]'); if (!r || !T) return;
    if (T.mode === 'rec') { T.scrub = true; const d = T.dur || el.duration || 0; el.currentTime = (r.value / 1000) * d; }
    else T.scrub = true;
  });
  document.addEventListener('change', e => {
    const r = e.target.closest && e.target.closest('[data-au-range]'); if (!r || !T) return;
    T.scrub = false; if (T.mode === 'tts') ttsJump(+r.value);
  });
  function key(e) {
    if (!T || e.metaKey || e.ctrlKey || e.altKey) return false;
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return false;
    if (e.key === ' ' && !/^(BUTTON|A|SUMMARY)$/.test(tag)) { e.preventDefault(); toggle(); return true; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); skip(-10); return true; }
    if (e.key === 'ArrowRight') { e.preventDefault(); skip(10); return true; }
    return false;
  }

  const API = App.audio = {
    loadIndex, info, fmt, RATES, rateLabel, playCard, toggle, play, pause, stop, setRate, sync, key,
    active: () => !!T, playing,
    nextFor: null, onAdvance: null, onOpen: null   // set by app.js
  };
  loadIndex();
})();
