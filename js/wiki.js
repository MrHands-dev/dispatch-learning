/* Dispatch: free, keyless Wikipedia lookups (REST + Action API with CORS), cached locally. */
(function () {
  'use strict';
  const App = window.App;
  const CK = 'dispatch.wiki';
  const TTL = 14 * 864e5;
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CK) || '{}') || {}; } catch (e) { cache = {}; }
  const mem = {};
  let pt = null;
  function persist() {
    clearTimeout(pt);
    pt = setTimeout(() => {
      try {
        const keys = Object.keys(cache);
        if (keys.length > 400) keys.sort((a, b) => cache[a].t - cache[b].t).slice(0, keys.length - 320).forEach(k => delete cache[k]);
        localStorage.setItem(CK, JSON.stringify(cache));
      } catch (e) { cache = {}; try { localStorage.removeItem(CK); } catch (_) { /* storage full or blocked */ } }
    }, 400);
  }
  async function getJSON(url) {
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch(url, { signal: ctl.signal, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { clearTimeout(to); }
  }
  function cached(key, ttl, loader) {
    if (mem[key]) return mem[key];
    const c = cache[key];
    if (c && Date.now() - c.t < ttl) return (mem[key] = Promise.resolve(c.d));
    const p = loader().then(d => { cache[key] = { t: Date.now(), d }; persist(); return d; })
      .catch(err => { delete mem[key]; console.warn('Wikipedia:', key, err.message); return c ? c.d : null; });
    return (mem[key] = p);
  }
  const pageUrl = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(String(t).replace(/ /g, '_'));
  App.wikiUrl = pageUrl;

  function pickImg(j) {
    const o = j.originalimage, th = j.thumbnail;
    if (th && th.source && o && o.width >= 800) return th.source.replace(/\/\d+px-/, '/800px-');
    if (o && o.source && o.width <= 1600) return o.source;
    return th ? th.source : '';
  }

  function summary(title) {
    if (!title) return Promise.resolve(null);
    return cached('s:' + title, TTL, async () => {
      const j = await getJSON('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(String(title).replace(/ /g, '_')) + '?redirect=true');
      return {
        title: j.title || title,
        desc: j.description || '',
        extract: j.extract || '',
        img: App.safeUrl(pickImg(j)),
        thumb: App.safeUrl(j.thumbnail && j.thumbnail.source),
        url: App.safeUrl(j.content_urls && j.content_urls.desktop && j.content_urls.desktop.page) || pageUrl(title)
      };
    });
  }

  const KW = {
    military: /\b(war|battle|army|armies|navy|naval|invasion|invade|siege|troops|forces|bomb|bombing|missile|military|soldiers?|surrender|fleet|offensive|general|admiral|regiment|coup|rebellion|revolt|armistice|warship|submarine|tank)\b/i,
    empires: /\b(empire|emperor|empress|king|queen|dynasty|explorer|expedition|colony|colonial|conquer|conquest|discover|voyage|sultan|tsar|czar|crowned|throne|treaty|annex)\b/i,
    spies: /\b(spy|spies|espionage|intelligence|cia|kgb|mi6|mi5|code|cipher|secret|defect|assassinat)/i,
    space: /\b(space|satellite|rocket|launch|nasa|moon|lunar|orbit|astronaut|cosmonaut|apollo|spacecraft|mars|shuttle|telescope|probe)\b/i
  };
  async function onThisDay(date, prefs) {
    const mm = String(date.getMonth() + 1).padStart(2, '0'), dd = String(date.getDate()).padStart(2, '0');
    const list = await cached('otd:' + mm + dd, 5 * 864e5, async () => {
      const j = await getJSON('https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/' + mm + '/' + dd);
      return (j.events || []).map(e => {
        const p = (e.pages || [])[0];
        return { year: e.year, text: e.text, page: p ? ((p.titles && p.titles.normalized) || String(p.title || '').replace(/_/g, ' ')) : '' };
      }).filter(e => e.text);
    });
    if (!list) return null;
    const w = (prefs && prefs.themes) || {};
    return list.map(e => {
      let s = Math.random() * 0.4;
      for (const k in KW) if (KW[k].test(e.text)) s += (w[k] == null ? 50 : w[k]) / 50;
      return Object.assign({ s }, e);
    }).sort((a, b) => b.s - a.s);
  }

  function morelike(title) {
    return cached('m:' + title, TTL, async () => {
      const u = 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*' +
        '&generator=search&gsrnamespace=0&gsrlimit=8&gsrsearch=' + encodeURIComponent('morelike:' + title) +
        '&prop=pageimages|description&piprop=thumbnail&pithumbsize=160';
      const j = await getJSON(u);
      const pages = (j.query && j.query.pages) || [];
      return pages.sort((a, b) => (a.index || 0) - (b.index || 0)).map(p => ({
        title: p.title, desc: p.description || '', thumb: App.safeUrl(p.thumbnail && p.thumbnail.source)
      }));
    });
  }

  App.wiki = { summary, onThisDay, morelike, pageUrl };
})();
