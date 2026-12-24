// Builds listening-vocab.js: the vocabulary for every part of every Listening practice.
// Usage: node tools/make-listening-vocab.mjs [--show]
// Words come from tools/listening-vocab-words.txt. For each part it chooses
//   1. "in"  = words the student hears or reads in this part, and
//   2. "new" = new A2 words about the same topic that are NOT in the recording.
// The words must never give the answers away (DD's rule):
//   • gap fills: a word that is an answer anywhere in the test is never shown;
//   • words from the sentence that proves an answer, or from its explanation, are not shown,
//     unless they are printed in the options – then ALL the options' words that are in the word list are shown, right or wrong.
import fs from 'node:fs';
import vm from 'node:vm';
const at = p => new URL('../' + p, import.meta.url);
const norm = s => String(s || '').replace(/[’‘]/g, "'").replace(/&#8217;|&rsquo;/g, "'").replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// words with more than one meaning: only these patterns mean the word in our list (small letters only)
const ONLY = {
  building: /\b(buildings|(a|the|new|old|modern|tall|office|this|that|our|your) building)\b/, crossing: null, match: /\b(a|the|football|tennis|our|next|hockey|rugby|basketball) match(es)?\b/, win: /\bwin(s|ning)?\b|\bwon\b(?!')/, player: /\b(football|tennis|best|good|hockey|basketball|rugby|the|chess) players?\b/,
  train: /\btraining\b/, mark: /\b(marks|grades|bad mark|good mark)\b/, change: /\bget your change\b/, kind: /\bwas kind of him\b/, fit: null, pass: /\bpass his driving|passed my test\b/,
  rest: null, star: /\bstar of the show\b/, cover: /\bcover\b/, space: /\bfrom space\b|\babout space\b/, bill: /\bbills?\b/, record: /\bcould record\b|\bgoing to record\b/,
  miss: /\bmiss(ed)? (the|my|her|our) (train|bus|flight|film|party|sports)\b/, lift: /\b(a|the|ski) lifts?\b/, coach: /\b(sports|football|volleyball|new|his|my) coach\b/, exercise: /\bexercises?\b/,
  charge: null, switch: null, play: /\b(school play|in a play|be in plays|the play|a play)\b/, book: /\bbook(ed|ing)\b|\bbook (our|a|the|your) (ticket|room|table|place|seat)|\bbook one\b/,
  break: /\b(have a|lunch|the|during|a) break\b/, show: /\b((fashion|costume|the|a|all the|at a) shows?|see shows)\b/, light: null, free: /\bfree\b/, race: /\braces?\b/, sweet: /\bsweet\b/,
  course: /\b(painting|other|interesting|English|language|cooking|computer|photography|summer|your|same|this|my|second|the|a|Most) courses?\b/, order: /\border(ed)?\b/, lose: /\b(lost|lose|losing)\b/,
  catch: /\bcatch (the|a) (bus|train)\b/, pack: /\bpack(ed|ing)? (the|a|board|so)\b/, 'get on': /\bget on (the|a) (bus|train|coach|plane)\b/, 'be on': null, taste: /\btast(e|es|ed|y)\b/, field: /\bfield\b/,
  key: /\bkeys?\b/, dish: /\b(pasta|chicken|local|new|vegetable|wrong) dish(es)?\b/, brush: null, fan: /\bfans?\b/, 'wash up': /\bwash(ing)?[- ]up\b/, flat: /\bflats?\b|\bapartment\b/, ice: /\bon ice\b/,
  frame: null, view: /\bgreat view\b/, dry: /\bdry\b(?! clean)/, cross: /\bcross the\b/, 'try on': /\btr(y|ied|ying) (it |them |this |these )?on\b/, 'pick up': /\bpick(ed|ing)? (\w+ )?up\b/, corner: /\bcorner\b/, square: /\b(main|centre) square\b/,
  practice: /\b(football|piano|tennis|volleyball|basketball|hockey|swimming) practice\b/, practise: /\bpractis(e|es|ed|ing)\b/, present: /\b(presents?|gifts?)\b/, surprise: /\bsurprise\b/, save: null, goal: /\bgoals\b/, score: /\bscored?\b/, stage: /\bstage\b/, offer: /\boffer(ed|ing)?\b/, team: /\bteams?\b/,
  staff: /\bstaff\b/, floor: /\bfloor\b/, spend: /\bspen(d|t|ds|ding)\b/, special: /\bspecial\b/, smart: /\bsmart\b/, camera: /\bcameras?\b/, ticket: /\btickets?\b/, 'on foot': /\bon foot\b/, actor: /\bactors?\b/, underground: /\bunderground\b/, 'turn on': /\bturn(ed|ing)? (it |the \w+ )?on\b/, 'turn off': /\bturn(ed|ing)? (it |the \w+ )?off\b/, quarter: /\bquarter (past|to)\b/, paint: /\bpaint(ed)? (the|a|it|my)\b/, painting: /\b(paintings|a painting|the painting|painting)\b/, climbing: /\bclimb(ing|s)?\b/, sofa: /\bsofa\b/,
};
const W = fs.readFileSync(at('tools/listening-vocab-words.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => {
  const [word, topic, pos, ipa, vi, def, ex, more] = l.split('|');
  const f = [word, ...(more ? more.split(';') : [])];
  const re = word in ONLY ? ONLY[word] : new RegExp('\\b(' + f.map(rx).join('|') + (/^(noun)$/.test(pos) ? '|' + rx(word) + 's' : '') + ')\\b', 'i');
  return {word, topic, pos, ipa, vi, def, ex, re, any: new RegExp('\\b(' + f.map(rx).join('|') + ')(s|es|ed|ing)?\\b', 'i')};
});

const ctx = {window: {}, document: {getElementById: () => null}}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(at('listening.js'), 'utf8'), ctx);
// topics of the practices that have no audioscript, and corrections for parts where counting words picks the wrong topic
const TOPICS = JSON.parse(fs.readFileSync(at('tools/listening-vocab-topics.json'), 'utf8'));

const list = ctx.window.LISTENING.map(p => {
  if (!p.file) return {id: p.id, parts: [{...p, noScript: true, script: [p.title, p.example, p.instructions, ...p.questions.map(q => (q.context || '') + ' . ' + (q.q || ''))].join(' . ')}]};
  return {id: p.id, parts: JSON.parse(fs.readFileSync(at(p.file), 'utf8')).parts};
});
const optsOf = p => [...(p.bank || []), ...p.questions.flatMap(q => q.opts || [])].join(' . ');
const df = {}; list.forEach(t => t.parts.forEach(p => { const s = norm(p.script) + ' . ' + norm(optsOf(p)); W.forEach(w => { if (w.re && w.re.test(s)) df[w.word] = (df[w.word] || 0) + 1; }); }));

const usedNew = {}, out = {}, IN = 8, MIN = 11, NEW = 4, show = process.argv.includes('--show');
for (const t of list) {
  const answers = ' ' + t.parts.flatMap(p => p.questions.flatMap(q => q.acc || [])).map(norm).join(' . ') + ' ';
  const seen = new Set();
  out[t.id] = t.parts.map((p, k) => {
    const raw = String(p.script), full = norm(raw) + ' . ' + norm(p.intro) + ' . ' + norm(p.title), opts = norm(optsOf(p));
    // the proof of each answer is underlined in the audioscript
    const proof = norm((raw.match(/<u>[\s\S]*?<\/u>/g) || []).join(' . ')) + ' . ' + norm(p.questions.map(q => q.why || '').join(' . '));
    const ok = w => !w.any.test(answers);
    const inOpts = W.filter(w => w.re && w.re.test(opts));   // all of them, so nothing shows which option is right
    const heard = W.filter(w => w.re && w.re.test(full) && ok(w) && !w.any.test(proof) && !inOpts.includes(w))
      .sort((a, b) => (seen.has(a.word) - seen.has(b.word)) || ((a.topic === 'plans') - (b.topic === 'plans')) || df[a.word] - df[b.word]).slice(0, Math.max(3, IN - inOpts.length));
    const ins = [...inOpts, ...heard];
    const all = full + ' . ' + opts, cnt = {};
    W.forEach(w => { if (w.topic !== 'plans' && w.re && w.re.test(all)) cnt[w.topic] = (cnt[w.topic] || 0) + 1 + (w.re.test(norm(p.intro) + ' ' + norm(p.title) + ' ' + norm(p.heading)) ? 3 : 0); });
    const topics = TOPICS[t.id + ':' + (p.n || 1)] || TOPICS[t.id] || Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, p.n === 1 || p.n === 4 ? 3 : 2).map(x => x[0]);
    const want = Math.max(NEW, MIN - ins.length), news = [];
    const pool = topics.concat('plans').map(tp => W.filter(w => w.topic === tp && ok(w) && !w.any.test(all) && !(w.re && w.re.test(all)) && !seen.has(w.word)).sort((a, b) => (usedNew[a.word] || 0) - (usedNew[b.word] || 0)));
    for (let r = 0; news.length < want && r < 30; r++) { const q = pool[r % topics.length] || []; const w = q.shift(); if (w) news.push(w); else if (pool.slice(0, topics.length).every(x => !x.length)) { const z = pool[pool.length - 1].shift(); if (!z) break; news.push(z); } }
    news.forEach(w => { usedNew[w.word] = (usedNew[w.word] || 0) + 1; });
    [...ins, ...news].forEach(w => seen.add(w.word));
    if (show) console.log(`${t.id}:${p.n || 1} [${topics}] ${norm(p.title || p.intro).slice(0, 60)}\n   IN ${inOpts.map(w => w.word.toUpperCase()).concat(heard.map(w => w.word)).join(', ')}\n   NEW ${news.map(w => w.word).join(', ')}`);
    return [ins.map(w => w.word), news.map(w => w.word)];
  });
}
const used = new Set(Object.values(out).flat(2 + 1));
const words = Object.fromEntries(W.filter(w => used.has(w.word)).map(w => [w.word, [w.pos, w.ipa, w.vi, w.def, w.ex]]));
fs.writeFileSync(at('listening-vocab.js'), `// Vocabulary beside every Listening part. Made by tools/make-listening-vocab.mjs from tools/listening-vocab-words.txt – don't edit by hand.
// words: word -> [part of speech, IPA, Vietnamese, meaning, example]; practices: id -> one [words in this listening, new A2 words] for each part.
window.LISTENING_VOCAB = {"words": {
${Object.entries(words).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n')}
}, "practices": {
${Object.entries(out).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n')}
}};
`);
const n = Object.values(out).flat().map(x => x[0].length + x[1].length);
console.log(Object.keys(words).length + ' words, ' + n.length + ' parts, ' + Math.min(...n) + '–' + Math.max(...n) + ' words in a part; unused: ' + W.filter(w => !used.has(w.word)).map(w => w.word).join(', '));
