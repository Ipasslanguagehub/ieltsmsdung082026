// Grammar tab: sections (e.g. Tenses) → topics → a short rule box + exercises.
// Exercise types: "match" (two starts + two endings per group) and "boxfill" (fill gaps with phrases from boxes).
// To add a topic, add an object to GRAMMAR below.
window.GRAMMAR = [
{section: "⏱ Tenses", topics: [
 {id: "pp-ppc", title: "Present Perfect Simple vs Present Perfect Continuous",
  rules: [
   {name: "Present Perfect Simple", form: "have / has + past participle", use: "Focus on the <b>result</b> or <b>how many / how much</b>: the action is finished.",
    ex: ["I've cleaned my room. (It's clean now.)", "She's read four books this month."], keys: "already, yet, just, ever, never, so far, how many / how much"},
   {name: "Present Perfect Continuous", form: "have / has been + verb-ing", use: "Focus on the <b>activity</b> and <b>how long</b>: it may still be going on, or it has just stopped and you can see the effect.",
    ex: ["I've been cleaning my room all morning. (I'm tired!)", "She's been reading that book since Monday."], keys: "for, since, how long, all day, recently, lately"},
  ],
  note: "State verbs (know, like, love, want, believe, own…) normally use the Simple form: <i>I've known her for years</i> (not <s>I've been knowing</s>).",
  exercises: [
   {type: "match", title: "1 · Match a line in A with a line in B",
    help: "Drag each ending from the box into the gap after the right line (or tap a card, then tap a gap). Think: result / how many → Simple; activity / how long → Continuous.",
    groups: [
     {a: ["I've been cleaning my room", "I've cleaned my room,"], b: ["all morning. I'm so tired.", "so now it looks great."],
      why: ["Continuous: the activity and how long (all morning) – that's why I'm tired.", "Simple: the result – the room is clean now."]},
     {a: ["She's been reading that novel", "She's read"], b: ["since Monday – it's really long.", "four novels this month."],
      why: ["Continuous: how long (since Monday), she hasn't finished.", "Simple: how many (four novels) – finished actions."]},
     {a: ["They've been playing football", "They've played"], b: ["for two hours. Look how dirty they are!", "five matches this season and won all of them."],
      why: ["Continuous: the activity for two hours, and we can see the effect (dirty).", "Simple: how many matches – finished results."]},
     {a: ["My brother has been saving money", "He's saved"], b: ["since January because he wants a new bike.", "nearly three million dong already."],
      why: ["Continuous: an activity that started in January and is still going on.", "Simple: how much (three million dong) + already."]},
    ]},
   {type: "boxfill", title: "2 · Complete the email from Linh to her friend Mai with a phrase from the boxes",
    help: "Tap a gap, then tap a phrase. Tap a filled gap to empty it. Number 1 is an example.",
    boxes: [
     {name: "Present Perfect Simple", items: ["haven't written", "has passed", "haven't decided", "has she found", "have sent"]},
     {name: "Present Perfect Continuous", items: ["have you been doing", "have been studying", "has been raining", "has been learning", "has been practising"]},
    ],
    textName: "Email",
    header: "From: linh.tran@mailbox.vn &nbsp;&nbsp; To: mai.nguyen@mailbox.vn<br>Subject: Long time no see!",
    // [[gap]] = a gap; the first gap is the example (already filled)
    text: "Hi Mai,\nHow are you? Sorry I [[haven't written]] to you for so long. What [[have you been doing]] since the summer holidays?\nLife here is really busy. I [[have been studying]] for the end-of-term exams for two weeks, so I'm exhausted! And it [[has been raining]] every day, so I can't even go out to relax.\nGood news about my brother Nam – he [[has passed]] his driving test! Now he wants a motorbike, but my parents [[haven't decided]] yet.\nMy little sister Hoa [[has been learning]] to play the guitar since September. She [[has been practising]] every evening – the neighbours aren't very happy!\nAnd your cousin – [[has she found]] a job in Hanoi yet?\nWrite soon!\nLinh\nPS I [[have sent]] you some photos from our class trip to Sa Pa. Hope you like them!",
    why: {
     "have you been doing": "Continuous question: what activities – over a period (since the summer).",
     "have been studying": "Continuous: an activity + how long (for two weeks) – and the effect: I'm exhausted.",
     "has been raining": "Continuous: an activity that has continued (every day) until now.",
     "has passed": "Simple: a finished action with a result now (he wants a motorbike).",
     "haven't decided": "Simple: the result so far – no decision + yet.",
     "has been learning": "Continuous: an activity + since September, still going on.",
     "has been practising": "Continuous: a repeated activity recently (every evening).",
     "has she found": "Simple question with yet: is the result there?",
     "have sent": "Simple: a finished action – the photos are sent now.",
    }},
  ]},
]},
];

// ------------------------------------------------------------------ engine
// Layout: list of topics → one topic: theory on the left, practice on the right.
// When an exercise has a long text (e.g. the email), the text is on the left and the questions on the right.
(function(){
  const root = document.getElementById('grammar'); if(!root || !window.GRAMMAR) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p,q) => p[0]-q[0]).map(x => x[1]);
  const topics = GRAMMAR.flatMap(s => s.topics);

  function showList(){
    root.innerHTML = `<h2 class="colh" style="margin-bottom:6px">📐 Grammar</h2>
      <p class="note" style="margin:0 0 14px">Choose a topic. You will see the rules on the left and the exercises on the right.</p>` +
      GRAMMAR.map(sec => `<div class="gsec"><h3 class="gsech">${esc(sec.section)}</h3><div class="gcards">${sec.topics.map(t => `
        <button type="button" class="gcard" data-topic="${esc(t.id)}"><b>${esc(t.title)}</b><span class="gmeta">📘 Rules · ✏️ ${t.exercises.length} exercises</span><span class="go">›</span></button>`).join('')}</div></div>`).join('');
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('.gcard'); if(c){ showTopic(topics.find(t => t.id === c.dataset.topic)); return; }
    if(e.target.closest('.gback')) showList();
  });

  function showTopic(t){
    root.innerHTML = `<div class="gtop"><button type="button" class="btn ghost sm gback">← All topics</button><h2 class="colh" style="margin:0">${esc(t.title)}</h2></div>
      <div class="two-side gtwo">
        <div class="left">
          <div class="ltabs"><button type="button" class="chip" data-l="rules" aria-pressed="true">📘 Rules</button><button type="button" class="chip" data-l="text" aria-pressed="false" hidden>📄 Text</button></div>
          <div class="lpane" data-pane="rules">
            ${t.rules.map(r => `<div class="grule"><h4>${esc(r.name)}</h4><p class="gform">${esc(r.form)}</p><p>${r.use}</p>
              <ul>${r.ex.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="gkeys"><b>Key words:</b> ${esc(r.keys)}</p></div>`).join('')}
            ${t.note ? `<p class="gnote">⚠ ${t.note}</p>` : ''}
          </div>
          ${t.exercises.map((ex,i) => ex.text ? `<div class="lpane" data-pane="text${i}" hidden></div>` : '').join('')}
        </div>
        <div class="right">
          <div class="extabs">${t.exercises.map((ex,i) => `<button type="button" class="chip" data-ex="${i}" aria-pressed="${i===0}">✏️ Exercise ${i+1}</button>`).join('')}</div>
          ${t.exercises.map((ex,i) => `<div class="gex" data-i="${i}"${i?' hidden':''}><h4>${esc(ex.title)}</h4><p class="note" style="margin:0 0 10px">${esc(ex.help)}</p><div class="gexbody"></div>
            <div class="row"><button class="btn" type="button" data-act="check">✔ Check</button><button class="btn ghost" type="button" data-act="reset">↺ Start again</button><span class="score"></span></div><div class="gexafter"></div></div>`).join('')}
        </div>
      </div>`;
    const L = root.querySelector('.left'), R = root.querySelector('.right');
    function leftShow(which){
      L.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === (which==='rules'?'rules':'text')));
      L.querySelectorAll('.lpane').forEach(p => p.hidden = p.dataset.pane !== which);
    }
    function exShow(i){
      R.querySelectorAll('[data-ex]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.ex === i));
      R.querySelectorAll('.gex').forEach(g => g.hidden = +g.dataset.i !== i);
      const hasText = !!t.exercises[i].text, tb = L.querySelector('[data-l=text]');
      tb.hidden = !hasText;
      if(hasText){ tb.textContent = '📄 ' + (t.exercises[i].textName || 'Text'); tb.dataset.target = 'text'+i; leftShow('text'+i); } else leftShow('rules');
    }
    L.querySelector('.ltabs').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if(!b) return; leftShow(b.dataset.l==='rules' ? 'rules' : b.dataset.target); });
    R.querySelector('.extabs').addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if(b) exShow(+b.dataset.ex); });
    R.querySelectorAll('.gex').forEach(box => { const i = +box.dataset.i, ex = t.exercises[i]; ex.type === 'match' ? matchEx(box, ex) : fillEx(box, ex, L.querySelector(`[data-pane=text${i}]`)); });
    exShow(0);
    window.scrollTo(0, root.getBoundingClientRect().top + window.scrollY - 10);
  }

  // ---------- Match (drag and drop): drag each ending from the box into the gap after the right start ----------
  // Works with mouse and touch (pointer events). Tap a card, then tap a gap, also works.
  function matchEx(box, ex){
    const area = box.querySelector('.gexbody');
    let place, tries, picked = null;           // place: slot "g-a" → ending "g-b"
    const slots = ex.groups.flatMap((g,gi) => g.a.map((_,ai) => gi+'-'+ai));
    const endText = id => { const [gi,bi] = id.split('-').map(Number); return ex.groups[gi].b[bi]; };
    const chip = id => `<span class="dchip${picked===id?' picked':''}" data-e="${id}">${esc(endText(id))}</span>`;
    function draw(){
      const used = new Set(Object.values(place));
      const pool = order.filter(id => !used.has(id));
      area.innerHTML = `<div class="dpool" data-zone="pool">${pool.length ? pool.map(chip).join('') : '<span class="dempty">All cards are placed – press ✔ Check</span>'}</div>
        ${ex.groups.map((g,gi) => `<div class="mgroup" data-g="${gi}"><span class="mnum">${gi+1}</span><div class="mrows">${g.a.map((a,ai) => { const sl = gi+'-'+ai;
          return `<div class="mrow" data-slot-row="${sl}"><span class="mA">${esc(a)}</span><span class="dslot${place[sl]?' full':''}" data-slot="${sl}">${place[sl] ? chip(place[sl]) : '<span class="dhint">drop here</span>'}</span><p class="mwhy" hidden></p></div>`; }).join('')}</div></div>`).join('')}`;
      if(tries) mark(false);
    }
    let order;
    function reset(){ place = {}; tries = 0; picked = null; order = shuffle(ex.groups.flatMap((g,gi) => g.b.map((_,bi) => gi+'-'+bi))); box.querySelector('.score').textContent = ''; draw(); }
    // move ending `id` to slot `to` (or back to the pool when to === 'pool')
    function move(id, to){
      const from = Object.keys(place).find(k => place[k] === id);
      if(to === 'pool'){ if(from) delete place[from]; }
      else{
        const other = place[to];
        if(from) delete place[from];
        if(other && from) place[from] = other;      // swap with the card already there
        place[to] = id;
      }
      picked = null; draw();
    }
    function mark(show){
      let right = 0;
      slots.forEach(sl => {
        const row = area.querySelector(`[data-slot-row="${sl}"]`), ok = place[sl] === sl, [gi,ai] = sl.split('-').map(Number);
        if(ok) right++;
        row.classList.toggle('ok', ok); row.classList.toggle('no', !ok && !!place[sl]);
        const w = row.querySelector('.mwhy'), why = ex.groups[gi].why[ai];
        w.hidden = !(ok || show);
        w.innerHTML = ok ? '✓ ' + esc(why) : '✗ Answer: <b>' + esc(ex.groups[gi].b[ai]) + '</b> – ' + esc(why);
      });
      return right;
    }
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; const right = mark(tries >= 2), total = slots.length;
      box.querySelector('.score').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : tries < 2 ? ' – move the red ones and check again' : '');
    };
    box.querySelector('[data-act=reset]').onclick = reset;

    // ----- dragging with mouse or finger -----
    let drag = null;
    area.addEventListener('pointerdown', e => {
      const c = e.target.closest('.dchip'); if(!c || e.button > 0) return;
      drag = {id: c.dataset.e, el: c, x: e.clientX, y: e.clientY, moving: false, ghost: null, over: null};
      c.setPointerCapture && c.setPointerCapture(e.pointerId);
    });
    area.addEventListener('pointermove', e => {
      if(!drag) return;
      if(!drag.moving){
        if(Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
        drag.moving = true;
        const r = drag.el.getBoundingClientRect();
        drag.ghost = drag.el.cloneNode(true); drag.ghost.classList.add('ghost');
        drag.ghost.style.width = r.width + 'px'; drag.dx = drag.x - r.left; drag.dy = drag.y - r.top;
        document.body.appendChild(drag.ghost); drag.el.classList.add('dragging');
      }
      e.preventDefault();
      drag.ghost.style.left = (e.clientX - drag.dx) + 'px'; drag.ghost.style.top = (e.clientY - drag.dy) + 'px';
      // near the top / bottom of the screen: scroll the page so far-away gaps can be reached
      drag.cx = e.clientX; drag.cy = e.clientY;
      if(!drag.scroller) drag.scroller = setInterval(() => {
        if(!drag) return; const edge = 70, h = window.innerHeight;
        const v = drag.cy > h - edge ? (drag.cy - (h - edge)) / 3 : drag.cy < edge ? -(edge - drag.cy) / 3 : 0;
        if(v) window.scrollBy(0, v);
      }, 16);
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const zone = under && (under.closest('.dslot') || under.closest('.dpool'));
      if(drag.over !== zone){ drag.over && drag.over.classList.remove('over'); drag.over = zone && area.contains(zone) ? zone : null; drag.over && drag.over.classList.add('over'); }
    });
    function endDrag(e, cancel){
      if(!drag) return;
      const d = drag; drag = null; clearInterval(d.scroller);
      if(d.ghost) d.ghost.remove(); d.el.classList.remove('dragging'); d.over && d.over.classList.remove('over');
      if(!d.moving){ picked = picked === d.id ? null : d.id; draw(); return; }       // a tap: pick / unpick the card
      if(!cancel && d.over) move(d.id, d.over.dataset.slot || 'pool');
    }
    area.addEventListener('pointerup', e => endDrag(e, false));
    area.addEventListener('pointercancel', e => endDrag(e, true));
    // tap a card, then tap a gap (or the box) to put it there
    area.addEventListener('click', e => {
      if(!picked || e.target.closest('.dchip')) return;
      const zone = e.target.closest('.dslot') || e.target.closest('.dpool');
      if(zone) move(picked, zone.dataset.slot || 'pool');
    });
    reset();
  }

  // ---------- Fill gaps with phrases from boxes: text (with gaps) on the left, boxes on the right ----------
  function fillEx(box, ex, textPane){
    const area = box.querySelector('.gexbody'), after = box.querySelector('.gexafter');
    const answers = [...ex.text.matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]);
    let fill, sel, tries;
    function draw(){
      fill = answers.map((a,i) => i === 0 ? a : null); sel = 1; tries = 0;
      area.innerHTML = `<p class="note" style="margin:0 0 8px">👈 The ${esc((ex.textName||'text').toLowerCase())} is on the left. Tap a gap there, then tap a phrase here.</p>
        <div class="fboxes">${ex.boxes.map(bx => `<div class="fbox"><p class="fboxh">${esc(bx.name)}</p><div class="fchips">${shuffle(bx.items).map(it => `<button type="button" class="fchip" data-p="${esc(it)}">${esc(it)}</button>`).join('')}</div></div>`).join('')}</div>`;
      textPane.innerHTML = `<div class="femail"><p class="fhead">${ex.header || ''}</p><div class="ftext"></div></div>`;
      after.innerHTML = ''; drawText(); box.querySelector('.score').textContent = '';
    }
    function drawText(){
      let g = 0;
      const html = esc(ex.text).replace(/\[\[(.+?)\]\]/g, () => { const i = g++; const v = fill[i];
        return `<button type="button" class="fgap${i===0?' ex':''}${i===sel?' sel':''}${v?' filled':''}" data-gap="${i}"><sup>${i+1}</sup>${v ? esc(v) : '&nbsp;'.repeat(14)}</button>`; });
      textPane.querySelector('.ftext').innerHTML = html.split('\n').map(l => `<p>${l}</p>`).join('');
      const used = new Set(fill.filter(Boolean));
      area.querySelectorAll('.fchip').forEach(c => c.disabled = used.has(c.dataset.p));
      if(tries) mark(false);
    }
    function nextEmpty(from){ for(let k=1;k<fill.length;k++){ const i = (from + k - 1) % (fill.length - 1) + 1; if(!fill[i]) return i; } return -1; }
    textPane.addEventListener('click', e => {
      const gap = e.target.closest('.fgap'); if(!gap) return;
      const i = +gap.dataset.gap; if(i === 0) return; if(fill[i]) fill[i] = null; sel = i; drawText();
    });
    area.addEventListener('click', e => {
      const chip = e.target.closest('.fchip'); if(!chip || chip.disabled) return;
      if(sel < 1 || fill[sel]) sel = nextEmpty(1); if(sel < 1) return;
      fill[sel] = chip.dataset.p; sel = nextEmpty(sel); drawText();
    });
    function mark(show){
      textPane.querySelectorAll('.fgap').forEach(b => { const i = +b.dataset.gap; if(i === 0) return; const ok = fill[i] === answers[i];
        b.classList.toggle('ok', ok); b.classList.toggle('no', !!fill[i] && !ok); });
      after.innerHTML = (show || tries >= 2) ? `<ol class="fwhy">${answers.map((a,i) => i===0 ? '' : `<li value="${i+1}" class="${fill[i]===a?'ok':'no'}"><b>${esc(a)}</b> – ${esc(ex.why[a] || '')}</li>`).join('')}</ol>` : '';
    }
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; const right = answers.filter((a,i) => i>0 && fill[i] === a).length, total = answers.length - 1;
      mark(tries >= 2 || right === total);
      box.querySelector('.score').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : tries < 2 ? ' – fix the red ones and check again' : '');
    };
    box.querySelector('[data-act=reset]').onclick = draw;
    draw();
  }

  showList();
})();
