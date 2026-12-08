// Lists every word and sentence of the Minimal pairs (minpairs.js) that needs a recorded voice, one JSON line each: {"key", "id", "text"}.
// Usage: node tools/minpairs-texts.mjs > /tmp/minpairs-texts.jsonl   (then tools/make-minpairs-audio.py)
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
const ctx = {window: {}, document: {getElementById: () => null}}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../minpairs.js', import.meta.url), 'utf8'), ctx);
const seen = new Set();
for (const s of ctx.window.MIN_PAIRS) {
  for (const text of [...s.pairs.flat(), ...s.sentences.flat(), ...s.practice]) {
    const key = text.trim().toLowerCase();   // same key as keyOf() in minpairs.js
    if (seen.has(key)) continue; seen.add(key);
    // the file name changes when the text changes, so an edited word gets a new recording
    const id = crypto.createHash('sha1').update(text.trim()).digest('hex').slice(0, 12);
    console.log(JSON.stringify({key, id, text: text.trim()}));
  }
}
