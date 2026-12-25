// Where listening-print.html gets a test from (IELTS site). HANDOUT.load(id) → {title, pair, parts}; HANDOUT.pic(url) → our own copy of a picture.
document.write('<script src="listening.js"><\/script>');
window.HANDOUT = {
  pic: url => 'ket/pics/' + url.split('/').pop(),
  async load(id){
    const p = (window.LISTENING || []).find(x => x.id === id);
    if(!p) throw new Error('unknown practice');
    if(!p.file) return {title: p.title, parts: [{instr: p.instructions, bank: p.bank, example: p.example, questions: p.questions}]};
    const r = await fetch(p.file);
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return {title: p.title, pair: true, parts: (await r.json()).parts};
  }
};
