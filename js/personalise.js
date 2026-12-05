/* Dispatch: decides what you see next, from your sliders plus what you like, stash, skip and dig into. */
(function () {
  'use strict';
  const App = window.App, D = App.date;
  App.SUBJECTS = { history: 'History', geography: 'Geography', science: 'Science' };
  App.THEMES = { military: 'Military & warfare', empires: 'Empires & exploration', spies: 'Spies & intelligence', space: 'Space & engineering' };
  App.THEME_SHORT = { military: 'Military', empires: 'Empires', spies: 'Spies', space: 'Space' };
  App.ERAS = ['Ancient', 'Medieval', 'Early Modern', '19th century', '20th century', 'Modern', 'Timeless'];

  const w = (p, k) => (p.themes[k] == null ? 50 : p.themes[k]) / 100;
  function themeFit(c, p) {
    const ts = (c.themes || []).filter(t => t in App.THEMES);
    if (!ts.length) return w(p, 'surprise');
    return Math.max(...ts.map(t => w(p, t)));
  }
  function affinity(c, s) {
    let a = 0;
    for (const t of App.store.tags(c)) a += s.affinity[t] || 0;
    return Math.max(-1.5, Math.min(1.5, a * 0.12));
  }
  function score(c, s) {
    const e = s.seen[c.id], t = D.today();
    let v = themeFit(c, s.prefs) * 2.2 + affinity(c, s) + Math.random() * 0.7;
    if (e && e.liked) v += 0.3;
    if (!e || !e.first) v += 1.5;
    else {
      const ago = D.diffDays(e.last || e.first, t);
      v -= ago < 1 ? 4 : ago < 4 ? 2.5 : ago < 14 ? 1.2 : 0.5;
    }
    return v;
  }

  // Builds an ordered list of card ids: mostly best-scored, some exploration, no long single-subject runs.
  function build(s, n, exclude) {
    exclude = exclude || new Set();
    const pool = App.cards().filter(c => s.prefs.subjects[c.subject] !== false && !exclude.has(c.id) && !(s.seen[c.id] && s.seen[c.id].down));
    const ranked = pool.map(c => ({ c, v: score(c, s) })).sort((a, b) => b.v - a.v);
    const rate = 0.1 + w(s.prefs, 'surprise') * 0.25;
    const out = [];
    while (out.length < n && ranked.length) {
      let i = 0;
      if (out.length && ranked.length > 4 && Math.random() < rate) i = Math.floor(ranked.length / 2 + Math.random() * (ranked.length / 2));
      else if (out.length >= 2 && out[out.length - 1].subject === out[out.length - 2].subject) {
        const sub = out[out.length - 1].subject;
        const j = ranked.findIndex((x, k) => k < 6 && x.c.subject !== sub);
        if (j > 0) i = j;
      }
      out.push(ranked.splice(i, 1)[0].c);
    }
    return out.map(c => c.id);
  }

  function related(c, k) {
    const ts = new Set(c.themes || []);
    return App.cards().filter(x => x.id !== c.id).map(x => {
      let v = 0;
      (x.themes || []).forEach(t => { if (ts.has(t)) v += 2; });
      if (x.era === c.era) v += 1;
      if (x.region === c.region) v += 1;
      if (x.subject === c.subject) v += 0.5;
      else if (v >= 3) v += 0.75;
      if ((c.related || []).includes(x.id)) v += 5;
      if ((x.related || []).includes(c.id)) v += 3;
      return { x, v: v + Math.random() * 0.3 };
    }).sort((a, b) => b.v - a.v).slice(0, k || 4).map(o => o.x);
  }

  function discover() {
    const src = window.DISCOVER || {}, out = [], seen = new Set();
    for (const key in src) {
      const [subject, theme] = key.split('|');
      String(src[key]).split(';').map(x => x.trim()).filter(Boolean).forEach(title => {
        if (seen.has(title)) return; seen.add(title);
        out.push({ title, subject, theme });
      });
    }
    return out;
  }
  // Weighted shuffle (Efraimidis–Spirakis): higher theme weight floats to the top more often.
  function discoverOrder(s) {
    // Articles behind ideas you have already read, or that you saved, go to the back of the deck.
    const met = new Set(Object.keys(s.custom || {}).map(k => k.replace(/^w:/, '')));
    Object.keys(s.seen || {}).forEach(id => { const c = App.card(id); if (c) c.wiki.forEach(t => met.add(t)); });
    return discover().filter(d => s.prefs.subjects[d.subject] !== false)
      .map(d => ({ d, k: -Math.log(Math.random()) / Math.max(0.05, w(s.prefs, d.theme)) + (met.has(d.title) ? 1e3 : 0) }))
      .sort((a, b) => a.k - b.k).map(o => o.d);
  }

  App.personalise = { build, related, score, discover, discoverOrder, themeFit };
})();
