// Pronunciation → 🔗 Connected speech: short lessons on how sounds change when people speak quickly.
// Each lesson: a rule box, an example sentence, then a "tap the sound you hear" exercise with the real recording.
// Exercise words: [[word]] = a bold word whose last /t/ or /d/ can be tapped; [[word*]] = that sound IS heard clearly (the answer).
// Homework item id: "cs:<lesson id>" (group Pronunciation). Students never see the answer for a sentence they missed (same rule as Listening).
window.CONNECTED = [
 {id: 'td-end', title: 'Connected speech: /t/ and /d/ at the end of words',
  rule: `When people speak quickly and naturally, the gaps between words are often not easy to hear, and people don't always pronounce all the letters in a word.
         For example, they don't always pronounce the <b>/t/</b> or <b>/d/</b> sound at the end of a word if it is part of a <b>cluster of consonants</b>
         (two or more consonant sounds together), especially when the next word <b>starts with a consonant</b>.
         When the next word <b>starts with a vowel</b>, the /t/ or /d/ joins onto it and you can hear it clearly.`,
  // example: {g}= not pronounced clearly (green), {y}= pronounced clearly (yellow)
  example: 'I study differen{g:t} cultures aroun{g:d} the worl{y:d} an{g:d} how social an{g:d} political changes affec{g:t} these cultures.',
  exampleNote: '<b>world and</b> – the next word starts with a vowel, so the /d/ links on and you hear it: “worl-dand”. The others are followed by a consonant, so the /t/ or /d/ almost disappears.',
  task: 'Listen to excerpts from the programme. Tap the <b>/t/</b> and <b>/d/</b> sounds that you can hear <b>clearly</b> to highlight them yellow in the bold words. In one sentence you don\'t need to tap any sounds.',
  audioAll: 'audio/connected/td-all.mp3',
  items: [
   {audio: 'audio/connected/td-1.mp3', s: 'My book is [[about]] the [[effect*]] of modern technology on traditions [[around]] the world.'},
   {audio: 'audio/connected/td-2.mp3', s: 'People [[spent*]] a [[lot*]] of time [[and*]] [[effort]] preparing special meals.'},
   {audio: 'audio/connected/td-3.mp3', s: 'Growing up in [[different]] cultures helps you realize [[that]] customs and traditions are often local.'},
   {audio: 'audio/connected/td-4.mp3', s: 'We still [[spend]] time interacting with other people, [[but*]] it\'s [[not*]] always face-to-face.'},
   {audio: 'audio/connected/td-5.mp3', s: 'In the [[past]], people [[sent*]] each other cards to celebrate [[important*]] events like birthdays and anniversaries.'},
   {audio: 'audio/connected/td-6.mp3', s: 'Traditions [[don\'t*]] always die out – [[but]] customs and traditions do change [[and*]] [[adapt]] to the modern world.'},
  ],
  tip: 'Rule of thumb: /t/ or /d/ + <b>vowel</b> → you hear it (sent‿each, don\'t‿always). /t/ or /d/ + <b>consonant</b> → it often disappears (differen(t) cultures, spen(d) time).'}
];

(function(){
  const $ = id => document.getElementById(id);
  const root = $('pConnected'); if(!root) return;
  const L = window.CONNECTED;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let cur = L[0], audio = null;
  const stop = () => { if(window.speechSynthesis) speechSynthesis.cancel(); if(audio){ audio.pause(); audio = null; } root.querySelectorAll('.csplay.on').forEach(b => b.classList.remove('on')); };
  const play = (src, btn) => { const same = btn && btn.classList.contains('on'); stop(); if(same) return;
    audio = new Audio(src); audio.play().catch(() => {}); if(btn){ btn.classList.add('on'); audio.onended = () => btn.classList.remove('on'); } };
  // "[[spent*]]" → tappable word; the target sound is the LAST t or d of the word
  const words = s => { const out = []; s.replace(/\[\[(.+?)(\*?)\]\]/g, (m, w, star) => out.push({w, ok: !!star})); return out; };
  const plain = s => s.replace(/\[\[(.+?)\*?\]\]/g, '$1');
  function sentence(it, i){
    let k = 0;
    return esc(it.s).replace(/\[\[(.+?)\*?\]\]/g, (m, w) => {
      const j = Math.max(w.lastIndexOf('t'), w.lastIndexOf('d'));
      return `<b class="csw">${w.slice(0, j)}<button type="button" class="cst" data-k="${k++}" aria-pressed="false" title="Tap if you hear this sound clearly – it turns yellow">${w[j]}</button>${w.slice(j + 1)}</b>`;
    });
  }
  function draw(){
    const x = cur;
    const ex = esc(x.example).replace(/\{([gy]):(.)\}/g, (m, c, l) => `<span class="cs${c}">${l}</span>`);
    root.innerHTML = `
      ${L.length > 1 ? `<div class="ptabs">${L.map(l => `<button class="chip" type="button" data-cs="${l.id}" aria-pressed="${l === x}">${esc(l.title.replace(/^Connected speech: /, ''))}</button>`).join('')}</div>` : ''}
      <div class="csrule"><h3>🔗 ${esc(x.title)}</h3><p>${x.rule}</p>
        <p class="note" style="margin:10px 0 4px">Look at this sentence. The letters in <span class="csg">green</span> are not pronounced clearly. The letter in <span class="csy">yellow</span> is pronounced clearly.</p>
        <p class="csex">${ex}</p><p class="note" style="margin:6px 0 0">${x.exampleNote}</p></div>
      <div class="cstask"><p><b>Exercise.</b> ${x.task}</p>
        <p class="note" style="margin:4px 0 10px">Press ▶ to listen to each sentence as many times as you like. Tap a letter to highlight it <span class=\"csy\">yellow</span> if you hear it clearly; tap again to remove it. When a sentence is right, the letters you can't hear clearly turn <span class=\"csg\">green</span>. <button type="button" class="btn ghost sm csplay" data-all>▶ Play all</button></p>
        <ol class="csitems">${x.items.map((it, i) => `<li data-i="${i}"><button type="button" class="btn ghost sm csplay" data-p="${i}" title="Listen">▶</button><span class="css">${sentence(it, i)}</span><div class="mwhy" hidden></div>
          <div class="csrec"><button type="button" class="btn ghost sm" data-rec="${i}" title="Record yourself reading this sentence">🎤 Record</button><span class="csres note"></span></div><div class="csjudge" hidden></div></li>`).join('')}</ol>
        <div class="fcrow" style="justify-content:flex-start"><button class="btn" type="button" id="csCheck">Check</button><button class="btn ghost" type="button" id="csReset">Start again</button><span id="csScore" class="note" style="align-self:center"></span></div>
        <p class="note csTip" hidden>💡 ${x.tip}</p></div>`;
    if(!navigator.mediaDevices || !window.MediaRecorder) root.querySelectorAll('.csrec').forEach(r => r.innerHTML = '<span class="note">This browser cannot record. Please use Google Chrome.</span>');
  }
  function check(){
    let right = 0;
    const answers = cur.items.map((it, i) => {
      const li = root.querySelector(`li[data-i="${i}"]`), ws = words(it.s), btns = [...li.querySelectorAll('.cst')];
      const picked = ws.filter((w, k) => btns[k].getAttribute('aria-pressed') === 'true').map(w => w.w);
      const want = ws.filter(w => w.ok).map(w => w.w);
      const ok = ws.every((w, k) => (btns[k].getAttribute('aria-pressed') === 'true') === w.ok); if(ok) right++;
      li.classList.toggle('ok', ok); li.classList.toggle('no', !ok);
      const m = li.querySelector('.mwhy'); m.hidden = false;
      // missed sentences never show the answer: listen again and try once more
      m.innerHTML = ok ? `<span style="color:var(--green)">✓ Correct${want.length ? ': you hear the sound in <b>' + esc(want.join(', ')) + '</b>' : ' – no clear /t/ or /d/ in this sentence'}</span>`
        : '<span style="color:var(--coral)">✗ Not quite – listen again and try once more.</span>';
      return {q: i + 1, s: plain(it.s), a: picked.join(', ') || '(none)', ok, c: want.join(', ') || '(none)'};
    });
    const total = cur.items.length;
    $('csScore').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : ' – listen again and change the red ones');
    root.querySelector('.csTip').hidden = right !== total;
    root.querySelectorAll('.csitems li').forEach(li => { const l = li._last; if(l) assess(l.text, l.heard, l.box, l.i); });   // recording feedback: show / hide the yellow and green marks
    window.Assign && Assign.report('cs:' + cur.id, right, total, answers);
  }
  // ---- record yourself reading a sentence (like Pronunciation practice: saved for the teacher, plain ▶ Play, no AI feedback) ----
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let active = null;
  function stopRec(){ if(active){ const a = active; active = null; a.cancel = true; try{ a.rec && a.rec.abort(); }catch(e){} if(a.vrec) a.vrec.cancel(); clearTimeout(a.timer); a.btn.textContent = '🎤 Record'; a.btn.classList.remove('rec'); } }
  function record(i, btn){
    if(active && active.btn === btn){ active.finish(); return; }
    stopRec(); stop();
    const li = btn.closest('li'), res = li.querySelector('.csres'), judge = li.querySelector('.csjudge'), it = cur.items[i], text = plain(it.s), id = cur.id;
    const vrec = window.Assign && Assign.recStart ? Assign.recStart() : null;
    if(!vrec){ res.textContent = 'This browser cannot record. Please use Google Chrome.'; return; }
    const me = {btn, vrec, heard: [], timer: setTimeout(() => finish(me), 20000)}; me.finish = () => finish(me);
    if(SR){ try{ const rec = new SR(); rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = false; rec.maxAlternatives = 1;
      rec.onresult = ev => { for(let k = ev.resultIndex; k < ev.results.length; k++) me.heard.push(ev.results[k][0].transcript); };
      rec.onerror = ev => { if(ev.error === 'not-allowed') res.textContent = 'The microphone is blocked – allow it in the address bar and try again.'; };
      rec.start(); me.rec = rec; }catch(e){} }
    judge.hidden = true;
    active = me; btn.textContent = '⏹ Stop'; btn.classList.add('rec');
    res.innerHTML = '<b>Recording…</b> read the sentence now, then press ⏹ Stop.';
    function finish(a){
      if(active !== a) return; active = null; clearTimeout(a.timer); try{ a.rec && a.rec.stop(); }catch(e){}
      btn.textContent = '🎤 Record again'; btn.classList.remove('rec');
      setTimeout(() => assess(text, a.heard.join(' ').trim(), judge, i), 600);   // the last words arrive just after stop
      a.vrec.stop().then(blob => {
        if(!blob || !blob.size){ res.textContent = 'I didn\'t get any sound – check the microphone and try again.'; return; }
        const heard = () => a.heard.join(' ').trim();
        res.innerHTML = `<audio controls src="${URL.createObjectURL(blob)}"></audio> <span class="cssent">Sending to your teacher…</span>`;
        const out = res.querySelector('.cssent');
        Assign.voice('cs:' + id, i + 1, text, blob, heard).then(ok => { out.textContent = ok ? '✓ Sent to your teacher' : 'Not sent – log in, then record again'; });
      });
    }
  }
  // automatic assessment, the same as Pronunciation practice: words the app could not hear clearly turn red
  // automatic assessment, the same as Pronunciation practice: words the app could not hear clearly turn red.
  // Once the student has tapped this sentence correctly, it also marks each /t/ /d/: yellow = say it clearly (it links to the
  // next word, which starts with a vowel), green = you can drop it (the next word starts with a consonant).
  // The computer only checks the words; it cannot hear whether the /t/ or /d/ itself was said, so the student compares with ▶.
  function assess(text, heard, box, i){
    const P = window.__pronTest, li = box.closest('li'); box.hidden = false; li._last = {text, heard, box, i};
    if(!SR || !P){ box.innerHTML = '<span class="note">To get a score, use Google Chrome or Microsoft Edge (on a phone: Chrome).</span>'; return; }
    if(!heard){ box.innerHTML = '<span class="note">I didn\'t hear any words – press 🎤 and read a little louder.</span>'; return; }
    const toks = P.tokens(text), c = P.compare(toks, [heard]), pct = Math.round(c.score * 100);
    const show = li.classList.contains('ok'), ws = words(cur.items[i].s), marks = {}; let wi = 0;
    const bare = t => t.replace(/^[^\w']+|[^\w']+$/g, '');
    toks.forEach((t, k) => { if(t.raw && ws[wi] && bare(t.raw) === ws[wi].w){ marks[k] = ws[wi].ok; wi++; } });
    const nextWord = k => { for(let j = k + 1; j < toks.length; j++) if(toks[j].raw) return bare(toks[j].raw); return ''; };
    const mark = (raw, ok) => { const b = bare(raw), st = raw.indexOf(b), j = st + Math.max(b.lastIndexOf('t'), b.lastIndexOf('d'));
      return esc(raw.slice(0, j)) + `<span class="cs${ok ? 'y' : 'g'}">${esc(raw[j])}</span>` + esc(raw.slice(j + 1)); };
    const line = toks.map((t, k) => t.sp !== undefined ? t.sp : `<span class="tk${c.good.has(k) ? ' good' : c.bad.has(k) ? ' bad' : ''}">${show && k in marks ? mark(t.raw, marks[k]) : esc(t.raw)}</span>`).join('');
    const msg = pct === 100 ? '✅ <b>Excellent!</b> You said all the words.' : pct >= 70 ? `👍 <b>${pct}%</b> – press ▶, listen to the red word${c.bad.size > 1 ? 's' : ''} and try again.` : `🔁 <b>${pct}%</b> – press ▶ to listen first, then read slowly and clearly.`;
    const keys = Object.keys(marks).map(Number), clear = keys.filter(k => marks[k]), drop = keys.filter(k => !marks[k]);
    const guide = !show ? '<div class="note">💡 Tap the sounds above and press <b>Check</b>. When this sentence is right, your feedback here shows where to say /t/ /d/ clearly and where you can drop it.</div>'
      : `<div class="csguide">${clear.length ? `<div><span class="csy">yellow</span> <b>Say it clearly and link it to the next word:</b> ${clear.map(k => esc(bare(toks[k].raw)) + '‿' + esc(nextWord(k))).join(', ')}</div>` : '<div><span class="csy">yellow</span> No /t/ or /d/ needs to be said clearly in this sentence.</div>'}
         ${drop.length ? `<div><span class="csg">green</span> <b>You can drop it</b> (the next word starts with a consonant): ${drop.map(k => esc(bare(toks[k].raw)) + ' ' + esc(nextWord(k))).join(', ')}</div>` : ''}
         <div class="note">The computer checks your words. Listen to your recording and to ▶ – did you say the yellow sounds clearly?</div></div>`;
    box.innerHTML = `<div class="ptext">${line}</div><div class="note">${msg} · I heard: “${esc(c.heard)}”</div>${guide}`;
    li.classList.toggle('readok', pct === 100);
  }
  root.addEventListener('click', e => {
    const r = e.target.closest('[data-rec]'); if(r) return record(+r.dataset.rec, r);
    const t = e.target.closest('.cst');
    if(t){ if(t.closest('li').classList.contains('ok')) return; t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true'); const li = t.closest('li'); li.classList.remove('ok', 'no'); li.querySelector('.mwhy').hidden = true; return; }
    const p = e.target.closest('.csplay');
    if(p) return play(p.hasAttribute('data-all') ? cur.audioAll : cur.items[+p.dataset.p].audio, p);
    const c = e.target.closest('[data-cs]'); if(c){ stop(); stopRec(); cur = L.find(l => l.id === c.dataset.cs) || cur; draw(); return; }
    if(e.target.id === 'csCheck') return check();
    if(e.target.id === 'csReset'){ stop(); stopRec(); draw(); }
  });
  draw();
  // deep link: #pron/connected/<lesson id>
  window.showConnected = id => { const x = L.find(l => l.id === id); if(x && x !== cur){ stop(); stopRec(); cur = x; draw(); } };
  window.stopConnected = () => { stop(); stopRec(); };
})();
