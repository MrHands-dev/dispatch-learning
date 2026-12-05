/* Dispatch: what gets read aloud. One source of truth for both the recordings
   (tools/make_audio.py reads this file) and the word highlighting in the app. */
(function () {
  'use strict';
  const App = (window.App = window.App || {});

  // Bump when the spoken structure changes, so every idea is re-recorded.
  const VERSION = 1;

  /* Ordered segments: [kind, text]. Labels are spoken and highlighted too. */
  function segments(c) {
    const s = [['title', c.title]];
    if (c.hook) s.push(['hook', c.hook]);
    if (c.body) s.push(['body', c.body]);
    if (c.fact) { s.push(['label', 'Key fact']); s.push(['fact', c.fact]); }
    if (c.deeper && c.deeper.length) {
      s.push(['label', 'The full story']);
      c.deeper.forEach(p => s.push(['p', p]));
    }
    return s;
  }

  const words = t => String(t || '').trim().split(/\s+/).filter(Boolean);

  App.narration = { VERSION, segments, words };
})();
