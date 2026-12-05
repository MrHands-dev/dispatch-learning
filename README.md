# Dispatch

Short, sharp ideas from **history, geography and science**, tuned toward military history, empires and exploration, spies and intelligence, and space and engineering. It is free and needs no account. It runs in any browser, and you can add it to your phone's home screen.

**Open the app:** https://mrhands-dev.github.io/dispatch-learning/

## What it does

- **Today.** A swipeable feed of idea cards. It opens with live "On this day" events from Wikipedia. Like, stash or "less like this" on any card and the feed learns your taste.
- **Go deeper.** Every idea has three levels:
  1. the full story;
  2. live Wikipedia summaries and related ideas;
  3. a rabbit hole that follows one article to the next.
- **Explore.** Browse the library by subject, theme, era or region, or flip through the Discover deck of real Wikipedia articles weighted toward your themes.
- **Listen.** Every idea can be heard like an audiobook. A natural neural voice reads it while each word lights up as it is spoken. Tap any word to jump there. Choose the speed, skip a paragraph, and let it carry on into the next idea. A mini player keeps going while you browse, and lock-screen and headphone controls work. Listening past halfway counts as reading. Wikipedia summaries, rabbit-hole articles and "On this day" can be read aloud too, using your device's own voice.
- **Recall.** A daily quiz on what you read today, items due for review, and a random idea from your archive. It mixes multiple choice, true/false, typed answers, flashcards and timelines. Spaced repetition brings each question back after 1, 3, 7, 14, 30 and 60 days.
- **Stash.** Save ideas and Wikipedia articles into your own named collections.
- **Profile.** Streak, XP and levels, mastery per subject, a 12-week activity map, feed tuning, light and dark mode, and backup.

Progress is stored in your browser only. To move it to another device, use **Profile → Backup** to download a file, then import it on the other device. You can also import from the welcome screen.

## Adding your own ideas

Cards live in `data/history.js`, `data/geography.js` and `data/science.js`. Copy an existing card and change it:

```js
{
  id: "h-my-idea",                 // h- / g- / s- prefix, unique
  subject: "history",              // history | geography | science
  themes: ["military", "spies"],   // any of: military, empires, spies, space
  title: "Short Title",
  hook: "One line that makes you want to read on.",
  body: "60 to 100 words: the idea itself.",
  fact: "One standout fact.",
  deeper: ["Paragraph 1", "Paragraph 2"],
  year: 1944,                      // negative for BC, null if not a single moment
  era: "20th century",             // Ancient, Medieval, Early Modern, 19th century, 20th century, Modern, Timeless
  region: "Europe",
  wiki: ["Exact Wikipedia article title"],
  related: ["h-other-card-id"],
  quiz: [
    { type: "mcq", q: "Question?", answer: "Right", options: ["Wrong 1", "Wrong 2", "Wrong 3"] },
    { type: "short", q: "Question?", answer: "Answer", accept: ["alternative spelling"] },
    { type: "tf", q: "Statement.", answer: true, explain: "Why." }
  ]
}
```

Discover articles are listed in `data/discover.js`, grouped by subject and theme.

## Recording audio for new ideas

Narration is pre-recorded with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), an open-source voice model, and served from `audio/`. Each idea has an MP3 and a JSON file of word timings that drive the highlighting. The words that are spoken come from `js/narration.js`, so the recording and the highlighted text always match. Ideas without a recording fall back to the device's voice.

One-time setup on a Mac (Python 3.10 to 3.12):

```bash
brew install espeak-ng
python3.11 -m venv tools/.venv
tools/.venv/bin/pip install -r tools/requirements.txt
```

Then record every new or changed idea (unchanged ones are skipped). This takes about 15 seconds per idea:

```bash
tools/.venv/bin/python tools/make_audio.py
```

- `--only h-my-idea` records one idea.
- `--sample` renders a short clip in several voices to `tools/samples/`.
- `--voice bm_george` switches the narrator and re-records everything. The current voice is `af_heart`.
- If a name is mispronounced, add it to `tools/pronounce.json` as `{"Cannae": "kˈæni"}` (misaki phonemes).

Commit the new files in `audio/` along with the idea.

## Running it locally

There is no build step. Serve the folder and open it in a browser:

```bash
python3 -m http.server 8765
```

Then go to http://localhost:8765. Python's simple server doesn't support range requests, so scrubbing the narration only works properly on GitHub Pages or another full web server.

## Credits

Ideas are hand-written. "On this day", Discover and rabbit-hole content comes live from [Wikipedia](https://www.wikipedia.org/) under [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). Narration voice: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) by hexgrad, Apache 2.0. Fonts: Saira and Inter from Google Fonts.
