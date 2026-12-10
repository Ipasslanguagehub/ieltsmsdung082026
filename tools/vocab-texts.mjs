// Lists every text in the vocabulary lessons that needs a recorded voice, one JSON line each: {"key", "id", "text"}.
// Words, example sentences, Speaking prompts, sample answers and the "Listen and complete" model answers that have no recording.
// Usage: node tools/vocab-texts.mjs > /tmp/vocab-texts.jsonl   (then tools/make-vocab-audio.py)
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
const ctx = {window: {}}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../vocab-lessons.js', import.meta.url), 'utf8'), ctx);
// key = the same clean-up as clipKey() in vocabulary.js
const keyOf = t => String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
const speakable = t => String(t).replace(/[“”"]/g, '').replace(/[‘’]/g, "'").replace(/\s+[–—-]\s+/g, ', ').replace(/\s+/g, ' ').trim();
const seen = new Set();
const add = t => {
  if (!t || !String(t).trim()) return;
  const key = keyOf(t); if (seen.has(key)) return; seen.add(key);
  const text = speakable(t);
  // the file name changes when the text changes, so an edited text gets a new recording
  const id = crypto.createHash('sha1').update(text).digest('hex').slice(0, 12);
  console.log(JSON.stringify({key, id, text}));
};
for (const l of ctx.window.VOCAB_LESSONS) for (const p of (l.parts || [l])) {
  for (const w of p.words || []) { add(w[0]); add(w[4]); }
  for (const ex of p.exercises || []) {
    (ex.prompts || []).forEach(add);
    if (ex.sample) add(ex.sample.text);
    if (ex.type === 'cloze' && !ex.audio) add(ex.paras.map(x => x.replace(/\{([^}]+)\}/g, (m, a) => a.split('|')[0])).join(' '));
  }
}
