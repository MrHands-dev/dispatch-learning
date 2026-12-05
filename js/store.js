/* Dispatch: local state, saved in this browser's localStorage. */
(function () {
  'use strict';
  const App = (window.App = window.App || {});
  window.CARDS = window.CARDS || [];

  /* ---------- dates (local calendar days, never UTC) ---------- */
  const pad = n => String(n).padStart(2, '0');
  const dayStr = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseDay = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parseDay(s); d.setDate(d.getDate() + n); return dayStr(d); };
  const diffDays = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
  App.date = { today: () => dayStr(), dayStr, parseDay, addDays, diffDays };

  App.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  App.safeUrl = u => (typeof u === 'string' && /^https:\/\//.test(u) ? u : '');

  /* ---------- tiny event bus ---------- */
  const subs = {};
  App.on = (e, f) => (subs[e] = subs[e] || []).push(f);
  App.emit = (e, d) => (subs[e] || []).forEach(f => { try { f(d); } catch (err) { console.error(err); } });

  /* ---------- card library ---------- */
  let byId = null;
  App.cards = () => window.CARDS.filter(c => c && c.id && c.subject && c.title);
  App.card = id => {
    if (!byId) { byId = {}; App.cards().forEach(c => { byId[c.id] = c; }); }
    return byId[id];
  };

  /* ---------- state ---------- */
  const KEY = 'dispatch.v1';
  const defaults = () => ({
    v: 1, onboarded: false, created: dayStr(),
    prefs: {
      subjects: { history: true, geography: true, science: true },
      themes: { military: 85, empires: 55, spies: 55, space: 55, surprise: 30 },
      goal: 10, appearance: 'auto',
      audio: { rate: 1, next: true }
    },
    affinity: {}, seen: {}, skips: {}, srs: {}, custom: {},
    stashes: [{ id: 'saved', name: 'Saved', items: [] }],
    activity: {}, xp: 0, streak: { count: 0, last: null }, quiz: {}, feed: null
  });
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  function merge(d, s) { for (const k in s) d[k] = isObj(d[k]) && isObj(s[k]) ? merge(d[k], s[k]) : s[k]; return d; }
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) return merge(defaults(), JSON.parse(raw)); } catch (e) { console.warn('Could not read saved progress', e); }
    return defaults();
  }

  const S = { state: load() };
  App.store = S;
  const st = () => S.state;
  const today = () => dayStr();

  let timer = null;
  function flush() {
    clearTimeout(timer); timer = null;
    try { localStorage.setItem(KEY, JSON.stringify(S.state)); } catch (e) { console.warn('Could not save progress', e); }
  }
  S.flush = flush;
  S.save = () => { clearTimeout(timer); timer = setTimeout(flush, 250); App.emit('change'); };
  addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

  /* ---------- activity, XP, streak, level ---------- */
  function act(kind, xp) {
    const s = st(), t = today();
    const a = (s.activity[t] = s.activity[t] || { read: 0, quiz: 0, dig: 0, xp: 0 });
    a[kind] = (a[kind] || 0) + 1;
    a.xp += xp || 0; s.xp += xp || 0;
    if (s.streak.last !== t) {
      s.streak.count = s.streak.last === addDays(t, -1) ? s.streak.count + 1 : 1;
      s.streak.last = t;
    }
  }
  S.act = (kind, xp) => { act(kind, xp); S.save(); };
  S.streak = () => { const k = st().streak, t = today(); return k.last === t || k.last === addDays(t, -1) ? k.count : 0; };
  S.todayStats = () => st().activity[today()] || { read: 0, quiz: 0, dig: 0, xp: 0 };
  // Level L starts at 40·L·(L−1) XP: 0, 80, 240, 480, 800, 1200…
  S.level = () => {
    const xp = st().xp; let L = 1;
    while (40 * (L + 1) * L <= xp) L++;
    const lo = 40 * L * (L - 1), hi = 40 * (L + 1) * L;
    return { level: L, xp, lo, hi, pct: (xp - lo) / (hi - lo) };
  };

  /* ---------- personal taste ---------- */
  S.tags = c => ['subject:' + c.subject, ...(c.themes || []).map(t => 'theme:' + t), 'era:' + c.era, 'region:' + c.region];
  S.nudge = (c, amt) => {
    const a = st().affinity;
    for (const t of S.tags(c)) a[t] = Math.max(-6, Math.min(6, Math.round(((a[t] || 0) + amt) * 100) / 100));
  };
  const ensureSeen = c => st().seen[c.id] || (st().seen[c.id] = { first: null, last: null, views: 0 });

  // Returns true the first time a card is read on a given day.
  S.markRead = c => {
    if (!c) return false;
    const s = st(), t = today(), e = ensureSeen(c);
    const firstEver = !e.first;
    if (firstEver) {
      e.first = t;
      (c.quiz || []).forEach((q, i) => {
        const k = c.id + '#' + i;
        if (!s.srs[k]) s.srs[k] = { box: 0, due: t, intro: t, right: 0, wrong: 0, last: null };
      });
    }
    e.last = t; e.views = (e.views || 0) + 1;
    if (e.readOn !== t) { e.readOn = t; act('read', firstEver ? 5 : 2); S.save(); return true; }
    S.save(); return false;
  };
  S.like = c => { const e = ensureSeen(c); e.liked = !e.liked; S.nudge(c, e.liked ? 1 : -1); S.save(); return e.liked; };
  S.down = c => { const e = ensureSeen(c); e.down = !e.down; S.nudge(c, e.down ? -1.5 : 1.5); S.save(); return e.down; };
  S.deeper = c => {
    const e = ensureSeen(c), t = today();
    if (e.deepOn !== t) { e.deepOn = t; S.nudge(c, 0.5); act('dig', 3); S.save(); }
  };
  S.dwell = (c, ms) => {
    const s = st(), e = s.seen[c.id], t = today();
    if (ms > 12000 && e && e.first && e.dwOn !== t) { e.dwOn = t; S.nudge(c, 0.3); S.save(); }
    else if (ms < 1200 && !(e && e.first) && s.skips[c.id] !== t) { s.skips[c.id] = t; S.nudge(c, -0.15); S.save(); }
  };

  /* ---------- stashes ---------- */
  S.stashesOf = item => st().stashes.filter(x => x.items.includes(item)).map(x => x.id);
  S.toggleStash = (sid, item) => {
    const x = st().stashes.find(z => z.id === sid); if (!x) return false;
    const i = x.items.indexOf(item);
    if (i >= 0) x.items.splice(i, 1);
    else { x.items.unshift(item); const c = App.card(item); if (c) S.nudge(c, 1.5); }
    S.save(); return i < 0;
  };
  S.newStash = name => {
    const id = 's' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
    st().stashes.push({ id, name: String(name).trim().slice(0, 40) || 'Untitled', items: [] });
    S.save(); return id;
  };
  S.renameStash = (id, name) => { const x = st().stashes.find(z => z.id === id); if (x && name.trim()) { x.name = name.trim().slice(0, 40); S.save(); } };
  S.deleteStash = id => { if (id === 'saved') return; const s = st(); s.stashes = s.stashes.filter(z => z.id !== id); if (!s.stashes.length) s.stashes.push({ id: 'saved', name: 'Saved', items: [] }); S.save(); };

  /* ---------- Wikipedia items: stash and flashcards ---------- */
  S.rememberWiki = sum => {
    if (!sum || !sum.title) return null;
    const k = 'w:' + sum.title, c = st().custom[k] || {};
    st().custom[k] = Object.assign(c, { title: sum.title, desc: sum.desc || '', extract: String(sum.extract || '').slice(0, 700), url: sum.url || '' });
    S.save(); return k;
  };
  S.addRecall = sum => {
    const k = S.rememberWiki(sum); if (!k) return false;
    const s = st(), t = today(), key = k + '#0';
    if (s.srs[key]) return false;
    s.srs[key] = { box: 0, due: t, intro: t, right: 0, wrong: 0, last: null };
    act('dig', 3); S.save(); return true;
  };

  /* ---------- backup ---------- */
  S.exportJSON = () => JSON.stringify(Object.assign({ app: 'dispatch', exported: new Date().toISOString() }, st()));
  S.importJSON = txt => {
    const d = JSON.parse(txt);
    if (!d || d.app !== 'dispatch' || !isObj(d.prefs) || !isObj(d.srs)) throw new Error('That is not a Dispatch backup.');
    delete d.app; delete d.exported;
    S.state = merge(defaults(), d); flush(); App.emit('reset');
  };
  S.reset = () => { S.state = defaults(); flush(); App.emit('reset'); };
})();
