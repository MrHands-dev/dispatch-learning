/* Dispatch: active recall. Builds quizzes and schedules reviews with Leitner boxes. */
(function () {
  'use strict';
  const App = window.App, D = App.date;
  // Days until the next review for each box. Box 0 = brand new.
  const INTERVAL = [0, 1, 3, 7, 14, 30, 60];
  const BOX_LABEL = ['New', '1 day', '3 days', '1 week', '2 weeks', '1 month', '2 months'];

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  App.shuffle = shuffle;
  const splitKey = k => { const i = k.lastIndexOf('#'); return [k.slice(0, i), +k.slice(i + 1)]; };

  function itemFor(key) {
    const [id, idx] = splitKey(key);
    if (id.startsWith('w:')) { const c = App.store.state.custom[id]; return c ? { key, id, custom: c } : null; }
    const card = App.card(id);
    if (!card || !card.quiz || !card.quiz[idx]) return null;
    return { key, id, card, q: card.quiz[idx] };
  }

  function firstSentences(t, max) {
    t = String(t || '').trim(); max = max || 260;
    const sents = t.match(/[^.!?]+[.!?]+(\s|$)/g) || [t];
    let out = sents[0].trim();
    if (out.length < 90 && sents[1]) out += ' ' + sents[1].trim();
    return out.length > max ? out.slice(0, max - 1).trim() + '…' : out;
  }

  function question(it, tag, preferFlip) {
    if (it.custom) {
      return { kind: 'flip', key: it.key, cardId: it.id, tag, q: 'What is “' + it.custom.title + '”?', answer: firstSentences(it.custom.extract || it.custom.desc) };
    }
    const q = it.q, base = { key: it.key, cardId: it.id, tag, q: q.q, explain: q.explain || '' };
    if (q.type === 'mcq') {
      const wrong = (q.options || []).filter(o => o !== q.answer).slice(0, 3);
      return Object.assign(base, { kind: 'mcq', answer: q.answer, options: shuffle([q.answer].concat(wrong)) });
    }
    if (q.type === 'tf') return Object.assign(base, { kind: 'tf', answer: !!q.answer });
    return Object.assign(base, { kind: preferFlip ? 'flip' : 'type', answer: q.answer, accept: q.accept || [] });
  }

  /* What today's quiz will contain: questions from today's reading, reviews that are due,
     and one or two random items from your archive (studied before today, not due). */
  function planDaily(s) {
    const t = D.today();
    const all = Object.keys(s.srs).filter(k => itemFor(k)).map(k => ({ k, e: s.srs[k] })).filter(x => x.e.last !== t);
    const fresh = all.filter(x => x.e.intro === t);
    const due = all.filter(x => x.e.intro !== t && x.e.due <= t)
      .sort((a, b) => (a.e.due < b.e.due ? -1 : a.e.due > b.e.due ? 1 : a.e.box - b.e.box));

    const perCard = {}, freshPick = [];
    for (const x of shuffle(fresh)) {
      const id = splitKey(x.k)[0];
      perCard[id] = (perCard[id] || 0) + 1;
      if (perCard[id] <= 2 && freshPick.length < 10) freshPick.push(x.k);
    }
    const duePick = due.slice(0, 8).map(x => x.k);
    const taken = new Set(freshPick.concat(duePick).map(k => splitKey(k)[0]));
    const past = {};
    for (const x of all) {
      if (x.e.intro >= t) continue;
      const id = splitKey(x.k)[0];
      if (!taken.has(id)) (past[id] = past[id] || []).push(x.k);
    }
    const pastPick = shuffle(Object.keys(past)).slice(0, 2).map(id => shuffle(past[id])[0]);
    return { fresh: freshPick, due: duePick, past: pastPick };
  }

  function orderQuestion(s) {
    const t = D.today();
    const studied = App.cards().filter(c => s.seen[c.id] && s.seen[c.id].first && typeof c.year === 'number');
    const todays = studied.filter(c => s.seen[c.id].readOn === t);
    const pick = [], years = new Set();
    for (const c of shuffle(todays).concat(shuffle(studied))) {
      if (!years.has(c.year) && !pick.includes(c)) { pick.push(c); years.add(c.year); }
      if (pick.length === 4) break;
    }
    if (pick.length < 3) return null;
    return { kind: 'order', tag: 'timeline', q: 'Put these in order, earliest first.', items: shuffle(pick.map(c => ({ id: c.id, title: c.title, year: c.year }))) };
  }

  function buildDaily(s) {
    const p = planDaily(s);
    const mk = (k, tag) => {
      const it = itemFor(k); if (!it) return null;
      const box = s.srs[k].box;
      return question(it, tag, tag !== 'new' && box >= 1 && Math.random() < 0.4);
    };
    const fresh = shuffle(p.fresh.map(k => mk(k, 'new')).filter(Boolean));
    const due = shuffle(p.due.map(k => mk(k, 'review')).filter(Boolean));
    const past = p.past.map(k => mk(k, 'past')).filter(Boolean);
    const out = [];
    while (fresh.length || due.length) {
      if (fresh.length) out.push(fresh.shift());
      if (fresh.length) out.push(fresh.shift());
      if (due.length) out.push(due.shift());
    }
    past.forEach((q, i) => out.splice(Math.max(0, out.length - i * 2), 0, q));
    if (out.length >= 3) { const o = orderQuestion(s); if (o) out.splice(Math.floor(out.length / 2), 0, o); }
    return out;
  }

  function buildDrill(s, n) {
    const keys = shuffle(Object.keys(s.srs).filter(k => itemFor(k)));
    n = n || 10;
    const o = keys.length >= 4 ? orderQuestion(s) : null;
    const qs = keys.slice(0, o ? n - 1 : n).map(k => question(itemFor(k), 'drill', Math.random() < 0.35));
    if (o) qs.splice(3, 0, o);
    return qs;
  }

  function buildCard(c) {
    return (c.quiz || []).map((q, i) => question({ key: c.id + '#' + i, id: c.id, card: c, q }, 'drill', false));
  }

  /* quality: 0 = wrong / again, 1 = right / good, 2 = easy. Only the daily quiz moves boxes. */
  function grade(q, quality, mode) {
    const s = App.store.state, t = D.today();
    let xp;
    if (q.retry) xp = quality ? 3 : 0;
    else if (mode === 'daily') {
      xp = quality ? 10 : 2;
      const e = q.key && s.srs[q.key];
      if (e) {
        if (quality === 0) { e.box = 1; e.wrong = (e.wrong || 0) + 1; }
        else { e.box = Math.min(6, (e.box || 0) + (quality === 2 ? 2 : 1)); e.right = (e.right || 0) + 1; }
        e.due = D.addDays(t, INTERVAL[e.box]); e.last = t;
      }
    } else xp = quality ? 4 : 1;
    App.store.act('quiz', xp);
    return xp;
  }
  function finishDaily(right, total) {
    const s = App.store.state, t = D.today(), prev = s.quiz[t];
    s.quiz[t] = { done: true, right: right + (prev ? prev.right : 0), total: total + (prev ? prev.total : 0) };
    App.store.act('quizdone', prev ? 5 : 20);
    return prev ? 5 : 20;
  }

  /* typed answers: forgiving of case, accents, punctuation, articles and small typos, strict on numbers */
  const norm = v => String(v).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ').replace(/\b(the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim();
  function lev(a, b) {
    if (a === b) return 0;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  function check(input, answer, accept) {
    const n = norm(input); if (!n) return false;
    return [answer].concat(accept || []).map(norm).filter(Boolean).some(c => {
      if (c === n) return true;
      const dc = c.replace(/\D/g, ''), dn = n.replace(/\D/g, '');
      if (dc && dc !== dn) return false;
      if (c.length < 4) return false;
      return lev(c, n) <= Math.max(1, Math.floor(c.length / 6));
    });
  }

  function forecast(s, days) {
    const t = D.today(), out = [];
    for (let i = 0; i < days; i++) out.push({ day: D.addDays(t, i), n: 0 });
    for (const k in s.srs) {
      const e = s.srs[k]; if (!itemFor(k)) continue;
      const d = Math.max(0, D.diffDays(t, e.due));
      if (d < days) out[d].n++;
    }
    return out;
  }
  function boxes(s) {
    const out = INTERVAL.map(() => 0);
    for (const k in s.srs) if (itemFor(k)) out[s.srs[k].box || 0]++;
    return out;
  }

  App.quiz = { INTERVAL, BOX_LABEL, planDaily, buildDaily, buildDrill, buildCard, grade, finishDaily, check, itemFor, splitKey, forecast, boxes };
})();
