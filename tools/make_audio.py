#!/usr/bin/env python3
"""Record Dispatch's ideas as narrated audio with per-word timings.

Uses Kokoro-82M (open-source, Apache 2.0). What is spoken comes from js/narration.js,
so the highlighted words in the app always match the recording.

  tools/.venv/bin/python tools/make_audio.py --sample          # short clip in several voices
  tools/.venv/bin/python tools/make_audio.py --voice bm_george  # record every new or changed idea
  tools/.venv/bin/python tools/make_audio.py --only h-cannae    # just one idea

Output: audio/<id>.mp3, audio/<id>.json ({v, dur, seg:[[[startMs, endMs], ...per word], ...]})
and audio/index.json ({voice, ids:{id:{v, d}}}).
"""
import argparse, hashlib, json, os, re, subprocess, sys, time, warnings

warnings.filterwarnings('ignore')
os.environ.setdefault('PYTORCH_ENABLE_MPS_FALLBACK', '1')

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, 'audio')
SR = 24000
PIPELINE_VERSION = 1           # bump when this script's output changes
PAUSE = {'title': 0.55, 'hook': 0.4, 'body': 0.5, 'label': 0.3, 'fact': 0.55, 'p': 0.45}
SAMPLE_VOICES = ['bm_george', 'bm_fable', 'af_heart', 'am_michael']
WORDCH = re.compile(r'[A-Za-z0-9]')


def load_cards():
    out = subprocess.run(['osascript', '-l', 'JavaScript', os.path.join(ROOT, 'tools', 'dump_cards.js'), ROOT],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def load_pronounce():
    p = os.path.join(ROOT, 'tools', 'pronounce.json')
    return json.load(open(p)) if os.path.exists(p) else {}


_pipes = {}
def pipe_for(voice):
    from kokoro import KPipeline
    lang = voice[0]  # a = American, b = British
    if lang not in _pipes:
        _pipes[lang] = KPipeline(lang_code=lang, repo_id='hexgrad/Kokoro-82M')
    return _pipes[lang]


def spoken_text(text, kind, pron):
    """Text sent to Kokoro. Display words are unchanged; only pronunciation markup and end punctuation are added."""
    t = text.strip()
    for word, phon in pron.items():
        t = re.sub(r'(?<![\w\[])' + re.escape(word) + r'(?![\w\]])', '[' + word + '](/' + phon + '/)', t)
    if kind in ('title', 'label') and not re.search(r'[.!?:]$', t):
        t += '.'
    return t


def word_spans(text):
    spans, pos = [], 0
    for w in text.strip().split():
        a = text.index(w, pos); spans.append((a, a + len(w))); pos = a + len(w)
    return spans


def align(text, tokens):
    """tokens: [(text, start, end)] in seconds. Returns ([[start, end] per word], matched_fraction)."""
    spans = word_spans(text)
    times = [None] * len(spans)
    cur = 0
    for tt, s, e in tokens:
        if s is None or e is None or not WORDCH.search(tt):
            continue
        k = text.find(tt, cur)
        if k < 0 or k - cur > 40:
            continue
        a, b = k, k + len(tt); cur = b
        for i, (wa, wb) in enumerate(spans):
            if wa < b and a < wb:
                if times[i] is None: times[i] = [s, e]
                else: times[i] = [min(times[i][0], s), max(times[i][1], e)]
    matched = sum(t is not None for t in times)
    # Fill gaps by interpolating on character position between known neighbours.
    n = len(times)
    for i in range(n):
        if times[i] is not None: continue
        j = i - 1
        while j >= 0 and times[j] is None: j -= 1
        k = i + 1
        while k < n and times[k] is None: k += 1
        t0 = times[j][1] if j >= 0 else (tokens[0][1] if tokens and tokens[0][1] is not None else 0.0)
        t1 = times[k][0] if k < n else max([x[2] for x in tokens if x[2] is not None] or [t0 + 0.4])
        c0 = spans[j][1] if j >= 0 else spans[0][0]
        c1 = spans[k][0] if k < n else spans[-1][1]
        f = lambda c: t0 + (t1 - t0) * ((c - c0) / max(1, c1 - c0))
        times[i] = [f(spans[i][0]), f(spans[i][1])]
    return times, (matched / n if n else 1.0)


def synth_segment(voice, text, kind, pron, speed):
    pipe = pipe_for(voice)
    audio, tokens, off = [], [], 0.0
    for r in pipe(spoken_text(text, kind, pron), voice=voice, speed=speed, split_pattern=None):
        a = r.audio.numpy() if hasattr(r.audio, 'numpy') else np.asarray(r.audio)
        for t in (r.tokens or []):
            tokens.append((t.text, None if t.start_ts is None else t.start_ts + off,
                           None if t.end_ts is None else t.end_ts + off))
        audio.append(a); off += len(a) / SR
    return (np.concatenate(audio) if audio else np.zeros(0, np.float32)), tokens


def encode_mp3(samples, path):
    import lameenc
    enc = lameenc.Encoder()
    enc.set_bit_rate(48); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2)
    pcm = (np.clip(samples, -1, 1) * 32767).astype('<i2').tobytes()
    data = enc.encode(pcm) + enc.flush()
    with open(path, 'wb') as f: f.write(data)
    return len(data)


def record(card, voice, pron, speed):
    pieces, seg_times, cov = [], [], []
    t = 0.0
    for s in card['seg']:
        audio, tokens = synth_segment(voice, s['t'], s['k'], pron, speed)
        times, c = align(s['t'], tokens)
        if len(times) != s['n']:
            raise RuntimeError(f"{card['id']}: word count mismatch in {s['k']}")
        seg_times.append([[round((t + a) * 1000), round((t + b) * 1000)] for a, b in times])
        cov.append((c, s['n']))
        pause = np.zeros(int(PAUSE.get(s['k'], 0.4) * SR), np.float32)
        pieces += [audio, pause]
        t += (len(audio) + len(pause)) / SR
    samples = np.concatenate(pieces)
    coverage = sum(c * n for c, n in cov) / max(1, sum(n for _, n in cov))
    return samples, seg_times, coverage


def card_hash(card, voice, speed, pron):
    used = {w: p for w, p in pron.items() if any(w in s['t'] for s in card['seg'])}
    blob = json.dumps([PIPELINE_VERSION, voice, speed, card['seg'], used], sort_keys=True, ensure_ascii=False)
    return hashlib.sha1(blob.encode()).hexdigest()[:10]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--voice', default=None)
    ap.add_argument('--speed', type=float, default=1.0)
    ap.add_argument('--only', nargs='*')
    ap.add_argument('--sample', action='store_true')
    ap.add_argument('--force', action='store_true')
    a = ap.parse_args()
    data, pron = load_cards(), load_pronounce()
    cards = {c['id']: c for c in data['cards']}

    if a.sample:
        outdir = os.path.join(ROOT, 'tools', 'samples'); os.makedirs(outdir, exist_ok=True)
        c = dict(cards['h-ghost-army']); c['seg'] = c['seg'][:3]
        for v in ([a.voice] if a.voice else SAMPLE_VOICES):
            t0 = time.time(); samples, _, cov = record(c, v, pron, a.speed)
            p = os.path.join(outdir, f'sample-{v}.mp3'); encode_mp3(samples, p)
            print(f'{v}: {len(samples)/SR:.1f}s audio in {time.time()-t0:.1f}s, word timing match {cov:.0%} -> {p}', flush=True)
        return

    os.makedirs(AUDIO, exist_ok=True)
    idx_path = os.path.join(AUDIO, 'index.json')
    idx = json.load(open(idx_path)) if os.path.exists(idx_path) else {'voice': None, 'ids': {}}
    voice = a.voice or idx.get('voice')
    if not voice:
        sys.exit('Choose a narrator with --voice (try --sample first).')
    if idx.get('voice') and idx['voice'] != voice:
        print(f"Voice changed from {idx['voice']} to {voice}: re-recording everything.")
        idx['ids'] = {}
    idx['voice'] = voice
    todo = a.only or list(cards)
    total_t, low = time.time(), []
    for n, cid in enumerate(todo, 1):
        c = cards[cid]; h = card_hash(c, voice, a.speed, pron)
        mp3, js = os.path.join(AUDIO, cid + '.mp3'), os.path.join(AUDIO, cid + '.json')
        if not a.force and idx['ids'].get(cid, {}).get('v') == h and os.path.exists(mp3) and os.path.exists(js):
            continue
        t0 = time.time()
        samples, seg_times, cov = record(c, voice, pron, a.speed)
        size = encode_mp3(samples, mp3)
        dur = round(len(samples) / SR, 2)
        json.dump({'v': h, 'dur': dur, 'seg': seg_times}, open(js, 'w'), separators=(',', ':'))
        idx['ids'][cid] = {'v': h, 'd': dur}
        json.dump(idx, open(idx_path, 'w'), separators=(',', ':'), sort_keys=True)
        if cov < 0.97: low.append((cid, round(cov, 3)))
        print(f'[{n}/{len(todo)}] {cid}: {dur:.0f}s audio, {size/1024:.0f} KB, timing match {cov:.1%}, {time.time()-t0:.1f}s', flush=True)
    # Drop ideas that no longer exist.
    for cid in list(idx['ids']):
        if cid not in cards:
            idx['ids'].pop(cid)
            for ext in ('.mp3', '.json'):
                p = os.path.join(AUDIO, cid + ext)
                if os.path.exists(p): os.remove(p)
    json.dump(idx, open(idx_path, 'w'), separators=(',', ':'), sort_keys=True)
    print(f'Done in {time.time()-total_t:.0f}s. Ideas with timing match under 97%: {low or "none"}')


if __name__ == '__main__':
    main()
