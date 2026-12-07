// Lists the Speaking sample answers that need a recorded voice, one JSON line each: {"key", "id", "text"}.
// Usage: node tools/speaking-texts.mjs > /tmp/speaking-texts.jsonl   (then tools/make-speaking-audio.py)
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
const ctx = {window: {}}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../speaking-samples.js', import.meta.url), 'utf8'), ctx);
const P1 = new Set(), P2 = new Set();
vm.runInContext(fs.readFileSync(new URL('../speaking-data.js', import.meta.url), 'utf8'), ctx);
// same clean-up as speakable() in speaking.html
const speakable = t => String(t).replace(/[“”"]/g, '').replace(/[‘’]/g, "'").replace(/\s+[–—-]\s+/g, ', ')
  .replace(/\be\.g\./gi, 'for example').replace(/\bi\.e\./gi, 'that is').replace(/\s*\n+\s*/g, '\n').trim();
for (const [key, s] of Object.entries(ctx.window.SAMPLES)) {
  const text = speakable(s.a);
  // the file name changes when the text changes, so an edited answer gets a new recording
  const id = crypto.createHash('sha1').update(text).digest('hex').slice(0, 12);
  console.log(JSON.stringify({key, id, text}));
}
