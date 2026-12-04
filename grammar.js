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
    help: "Choose the right ending for each line. Think: result / how many → Simple; activity / how long → Continuous.",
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
(function(){
  const root = document.getElementById('grammar'); if(!root || !window.GRAMMAR) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p,q) => p[0]-q[0]).map(x => x[1]);

  root.innerHTML = `<h2 class="colh" style="margin-bottom:6px">📐 Grammar</h2>
    <p class="note" style="margin:0 0 12px">Choose a topic, read the short rules, then do the exercises. Press ✔ Check to see your score.</p>` +
    GRAMMAR.map(sec => `<div class="gsec"><h3 class="gsech">${esc(sec.section)}</h3>${sec.topics.map(t => `
      <details class="gtopic" id="g-${esc(t.id)}"><summary><span>${esc(t.title)}</span><span class="gmeta">${t.exercises.length} exercises</span></summary>
        <div class="gbody" data-topic="${esc(t.id)}"></div></details>`).join('')}</div>`).join('');

  root.querySelectorAll('details.gtopic').forEach(d => d.addEventListener('toggle', () => {
    const body = d.querySelector('.gbody');
    if(d.open && !body.dataset.ready){ body.dataset.ready = 1; renderTopic(body, GRAMMAR.flatMap(s => s.topics).find(t => t.id === body.dataset.topic)); }
  }));

  function renderTopic(body, t){
    body.innerHTML = `<div class="grules">${t.rules.map(r => `<div class="grule"><h4>${esc(r.name)}</h4><p class="gform">${esc(r.form)}</p><p>${r.use}</p>
        <ul>${r.ex.map(e => `<li>${esc(e)}</li>`).join('')}</ul><p class="gkeys"><b>Key words:</b> ${esc(r.keys)}</p></div>`).join('')}</div>
      ${t.note ? `<p class="gnote">⚠ ${t.note}</p>` : ''}
      ${t.exercises.map((ex,i) => `<div class="gex" data-i="${i}"><h4>${esc(ex.title)}</h4><p class="note" style="margin:0 0 10px">${esc(ex.help)}</p><div class="gexbody"></div>
        <div class="row"><button class="btn" type="button" data-act="check">✔ Check</button><button class="btn ghost" type="button" data-act="reset">↺ Start again</button><span class="score"></span></div></div>`).join('')}`;
    body.querySelectorAll('.gex').forEach(box => { const ex = t.exercises[+box.dataset.i]; (ex.type === 'match' ? matchEx : fillEx)(box, ex); });
  }

  // ---------- Match: each group has two starts and two endings ----------
  function matchEx(box, ex){
    const area = box.querySelector('.gexbody'); let choice, tries;
    function draw(){
      choice = ex.groups.map(() => [null, null]); tries = 0;
      area.innerHTML = ex.groups.map((g,gi) => {
        const order = shuffle([0,1]);
        return `<div class="mgroup" data-g="${gi}"><span class="mnum">${gi+1}</span><div class="mrows">${g.a.map((a,ai) => `
          <div class="mrow" data-a="${ai}"><span class="mA">${esc(a)}</span><span class="mB">${order.map(bi => `<button type="button" class="mopt" data-b="${bi}">${esc(g.b[bi])}</button>`).join('')}</span><p class="mwhy" hidden></p></div>`).join('')}</div></div>`;
      }).join('');
      box.querySelector('.score').textContent = '';
    }
    area.addEventListener('click', e => {
      const b = e.target.closest('.mopt'); if(!b) return;
      const row = b.closest('.mrow'), gi = +b.closest('.mgroup').dataset.g, ai = +row.dataset.a, bi = +b.dataset.b;
      choice[gi][ai] = bi; choice[gi][1-ai] = 1-bi;   // the other line gets the other ending
      b.closest('.mgroup').querySelectorAll('.mrow').forEach((r,k) => { r.classList.remove('ok','no'); r.querySelector('.mwhy').hidden = true;
        r.querySelectorAll('.mopt').forEach(o => o.setAttribute('aria-pressed', +o.dataset.b === choice[gi][k])); });
    });
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; let right = 0, total = 0;
      area.querySelectorAll('.mgroup').forEach(g => { const gi = +g.dataset.g; g.querySelectorAll('.mrow').forEach((r,k) => {
        total++; const ok = choice[gi][k] === k; if(ok) right++;
        r.classList.toggle('ok', ok); r.classList.toggle('no', !ok && choice[gi][k] !== null);
        const w = r.querySelector('.mwhy'); w.hidden = !(ok || tries >= 2);
        w.innerHTML = ok ? '✓ ' + esc(ex.groups[gi].why[k]) : '✗ Answer: <b>' + esc(ex.groups[gi].b[k]) + '</b> – ' + esc(ex.groups[gi].why[k]);
      }); });
      box.querySelector('.score').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : tries < 2 ? ' – fix the red ones and check again' : '');
    };
    box.querySelector('[data-act=reset]').onclick = draw;
    draw();
  }

  // ---------- Fill gaps with phrases from boxes ----------
  function fillEx(box, ex){
    const area = box.querySelector('.gexbody');
    const answers = [...ex.text.matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]);
    let fill, sel, tries;
    function draw(){
      fill = answers.map((a,i) => i === 0 ? a : null); sel = 1; tries = 0;
      area.innerHTML = `<div class="fboxes">${ex.boxes.map(bx => `<div class="fbox"><p class="fboxh">${esc(bx.name)}</p><div class="fchips">${bx.items.map(it => `<button type="button" class="fchip" data-p="${esc(it)}">${esc(it)}</button>`).join('')}</div></div>`).join('')}</div>
        <div class="femail"><p class="fhead">${ex.header}</p><div class="ftext"></div></div>`;
      drawText(); box.querySelector('.score').textContent = '';
    }
    function drawText(){
      let g = 0;
      const html = esc(ex.text).replace(/\[\[(.+?)\]\]/g, () => { const i = g++; const v = fill[i];
        return `<button type="button" class="fgap${i===0?' ex':''}${i===sel?' sel':''}${v?' filled':''}" data-gap="${i}"><sup>${i+1}</sup>${v ? esc(v) : '&nbsp;'.repeat(14)}</button>`; });
      area.querySelector('.ftext').innerHTML = html.split('\n').map(l => `<p>${l}</p>`).join('');
      const used = new Set(fill.filter(Boolean));
      area.querySelectorAll('.fchip').forEach(c => c.disabled = used.has(c.dataset.p));
      if(tries) mark(false);
    }
    function nextEmpty(from){ for(let k=1;k<fill.length;k++){ const i = (from + k - 1) % (fill.length - 1) + 1; if(!fill[i]) return i; } return -1; }
    area.addEventListener('click', e => {
      const gap = e.target.closest('.fgap'), chip = e.target.closest('.fchip');
      if(gap){ const i = +gap.dataset.gap; if(i === 0) return; if(fill[i]){ fill[i] = null; } sel = i; drawText(); return; }
      if(chip && !chip.disabled){
        if(sel < 1 || fill[sel]) sel = nextEmpty(1); if(sel < 1) return;
        fill[sel] = chip.dataset.p; sel = nextEmpty(sel); drawText();
      }
    });
    function mark(show){
      area.querySelectorAll('.fgap').forEach(b => { const i = +b.dataset.gap; if(i === 0) return; const ok = fill[i] === answers[i];
        b.classList.toggle('ok', ok); b.classList.toggle('no', !!fill[i] && !ok); });
      const list = area.querySelector('.fwhy'); if(list) list.remove();
      if(show || tries >= 2){
        area.insertAdjacentHTML('beforeend', `<ol class="fwhy">${answers.map((a,i) => i===0 ? '' : `<li value="${i+1}" class="${fill[i]===a?'ok':'no'}"><b>${esc(a)}</b> – ${esc(ex.why[a] || '')}</li>`).join('')}</ol>`);
      }
    }
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; const right = answers.filter((a,i) => i>0 && fill[i] === a).length, total = answers.length - 1;
      mark(tries >= 2 || right === total);
      box.querySelector('.score').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : tries < 2 ? ' – fix the red ones and check again' : '');
    };
    box.querySelector('[data-act=reset]').onclick = draw;
    draw();
  }
})();
