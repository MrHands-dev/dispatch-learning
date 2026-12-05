// Prints every idea's narration segments as JSON, using the app's own js/narration.js.
// Usage: osascript -l JavaScript tools/dump_cards.js "<app folder>"
ObjC.import('Foundation');
function read(p) {
  const s = $.NSString.stringWithContentsOfFileEncodingError(p, $.NSUTF8StringEncoding, null);
  if (!s) throw new Error('Cannot read ' + p);
  return s.js;
}
function run(argv) {
  const root = argv[0];
  globalThis.window = {};
  ['data/history.js', 'data/geography.js', 'data/science.js', 'js/narration.js']
    .forEach(f => (0, eval)(read(root + '/' + f)));
  const N = window.App.narration;
  return JSON.stringify({
    version: N.VERSION,
    cards: window.CARDS.map(c => ({
      id: c.id, title: c.title, subject: c.subject,
      seg: N.segments(c).map(s => ({ k: s[0], t: s[1], n: N.words(s[1]).length }))
    }))
  });
}
