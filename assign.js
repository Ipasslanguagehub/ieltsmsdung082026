// Assignments (student side): loads the class's current assignments, shows "My assignments",
// and sends a result to the teacher's report when an assigned exercise is finished.
// Data is kept in the Google Sheet through the Worker (/class). See teacher.html for the teacher side.
(function(){
  const URL_ = ((window.ROLL_SPEAK_CONFIG && window.ROLL_SPEAK_CONFIG.aiUrl) || 'https://ielts082026.dothithanhdung.workers.dev').replace(/\/+$/, '') + '/class';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const student = () => { try{ const s = JSON.parse(localStorage.getItem('rs_student')||'null'); return s && s.name && s.cls ? s : null; }catch(e){ return null; } };
  const CACHE = 'asg_cache_v1';

  // ---------- catalogue of everything that can be assigned ----------
  function catalogue(){
    const list = [];
    (window.GRAMMAR || []).forEach(sec => sec.topics.forEach(t => t.exercises.forEach((ex,i) => list.push({
      id: `grammar:${t.id}:${i}`, group: 'Grammar', label: `${t.title} – Exercise ${i+1}`, link: `index.html#grammar/${t.id}/${i}` }))));
    (window.PRON_SOUNDS || []).forEach(s => list.push({
      id: `pron:${s.ipa}`, group: 'Pronunciation', label: `Pronunciation /${s.ipa}/ as in “${s.key}”`, link: `index.html#pron/${encodeURIComponent(s.ipa)}` }));
    (window.CONNECTED || []).forEach(c => list.push({
      id: `cs:${c.id}`, group: 'Pronunciation', label: `Pronunciation · ${c.title}`, link: `index.html#pron/connected/${c.id}` }));
    (window.LISTENING || []).forEach(p => list.push({
      id: `listening:${p.id}`, group: p.folder || 'Listening', label: `Listening · ${p.folder ? p.folder + ' · ' : ''}${p.title}${p.section ? " (A2 KET)" : ""}${p.source ? " – " + p.source.replace("Source: ", "") : ""}`, link: `index.html#listening/${p.id}` }));
    // the words of each Listening practice (listening-vocab.js): word quiz on its 📚 Vocabulary tab
    (window.LISTENING || []).filter(p => window.LISTENING_VOCAB && LISTENING_VOCAB.practices[p.id]).forEach(p => list.push({
      id: `lvocab:${p.id}`, group: 'Listening vocabulary (word quiz)', label: `Listening vocabulary · ${p.title}`, link: `index.html#listening/${p.id}/vocab` }));
    // ✍️ dictation of the New KET tests (listen-dictation.js): 5 phrases after each part = 25
    (window.LISTENING || []).filter(p => /^ket-test/.test(p.id)).forEach(p => list.push({
      id: `ldict:${p.id}`, group: 'Listening dictation (New KET tests)', label: `Listening dictation · ${p.title}`, link: `index.html#listening/${p.id}/dictation` }));
    [['reading','Reading'],['listening','Listening'],['speaking','Speaking']].forEach(([k,n]) => list.push({
      id: `lesson2:${k}`, group: 'Lesson 2 – Technology', label: `Lesson 2 · ${n}`, link: `lesson2-technology.html#${k}` }));
    // Vocabulary lessons (vocab-lessons.js): one item per activity, "lesson:<lesson>-<part>:<n>"; the link opens that activity as homework
    (window.VOCAB_LESSONS || []).forEach(l => (l.parts || [l]).forEach(p => (p.exercises || []).forEach((ex, i) => {
      const id = l.parts ? l.id + '-' + p.id : l.id, name = l.title + (l.parts ? ' – ' + p.name : ''), what = (i + 1) + '. ' + ({gap: 'Complete the sentences', deftest: 'Vocabulary test (20 words)', match: 'Word Rush', cloze: 'Listen and complete', speak: 'Speaking Part 2 (record)', mcq: 'Listening', pick: 'Choose', dialogue: 'Dialogue'}[ex.type] || 'Activity');
      list.push({id: `lesson:${id}:${i}`, group: `${l.unit ? l.unit + ' – ' : ''}${l.title}`, label: `${l.unit || 'Lesson'} · ${name} · ${what}`,
        link: `vocabulary.html#${l.parts ? l.id + '/' + p.id : l.id}/hw=${i}`, speak: ex.type === 'speak'}); })));
    [[1, window.SPEAK_P1], [2, window.SPEAK_P2]].forEach(([p, topics]) => (topics || []).forEach(t => list.push({
      id: `speak:p${p}:${t.id}`, group: `Speaking Part ${p}`, label: `Speaking Part ${p} · ${t.name}`, link: `speaking.html#p${p}/${t.id}` })));
    return list;
  }
  // labels known even on pages that don't load grammar / pronunciation data
  const FALLBACK = id => {
    const m = id.match(/^lesson2:(\w+)/); if(m) return {label: 'Lesson 2 · ' + m[1][0].toUpperCase() + m[1].slice(1), link: 'lesson2-technology.html#' + m[1]};
    const g = id.match(/^grammar:([\w-]+):(\d+)/); if(g) return {label: 'Grammar – Exercise ' + (+g[2]+1), link: `index.html#grammar/${g[1]}/${g[2]}`};
    const cd = id.match(/^speak:p2:([\w-]+):c(\d+)$/); if(cd){ const t = (window.SPEAK_P2 || []).find(x => x.id === cd[1]);   // one cue card (3 parts: ideas, words, test)
      return {label: 'Speaking Part 2 · ' + (t ? t.name : cd[1].replace(/^./, c => c.toUpperCase())) + ' · Cue card ' + cd[2], link: `speaking.html#p2/${cd[1]}/${cd[2]}`}; }
    const sp = id.match(/^speak:p([12]):([\w-]+)/); if(sp) return {label: 'Speaking Part ' + sp[1] + ' · ' + sp[2].replace(/-p\d$/, '').replace(/-/g, ' ').replace(/^./, c => c.toUpperCase()), link: `speaking.html#p${sp[1]}/${sp[2]}`};
    const li = id.match(/^listening:(.+)/); if(li) return {label: 'Listening · ' + li[1].replace(/practice(\d+)/, 'Practice $1').replace(/^ket-test0?(\d+)$/, 'New KET Listening tests · KET Test $1'), link: 'index.html#listening/' + li[1]};
    const lv = id.match(/^lvocab:(.+)/); if(lv) return {label: 'Listening vocabulary · ' + lv[1].replace(/practice(\d+)/, 'Practice $1').replace(/^ket-test0?(\d+)$/, 'KET Test $1'), link: 'index.html#listening/' + lv[1] + '/vocab'};
    const ld = id.match(/^ldict:(.+)/); if(ld) return {label: 'Listening dictation · ' + ld[1].replace(/^ket-test0?(\d+)$/, 'KET Test $1'), link: 'index.html#listening/' + ld[1] + '/dictation'};
    const vl = id.match(/^lesson:([\w-]+):(\w+)/); if(vl) return {label: 'Vocabulary lesson · ' + vl[1].replace(/-/g, ' ') + ' · activity ' + (isNaN(vl[2]) ? vl[2] : +vl[2] + 1), link: 'vocabulary.html'};
    const cs = id.match(/^cs:(.+)/); if(cs) return {label: 'Pronunciation · Connected speech (' + cs[1] + ')', link: 'index.html#pron/connected/' + cs[1]};
    const p = id.match(/^pron:(.+)/); if(p) return {label: 'Pronunciation /' + p[1] + '/', link: 'index.html#pron/' + encodeURIComponent(p[1])};
    return {label: id, link: 'index.html'};
  };
  // Offline exercises (not on the site, e.g. "Workbook p. 42") are items "task:<code>:<text>". The student ticks them when done.
  const isTask = id => /^task:/.test(id);
  const taskText = id => String(id).replace(/^task:[^:]*:/, '');
  // Chosen questions: "speak:p1:hometown~0.2.4" = only questions 1, 3 and 5 of that topic (no "~" = all questions).
  const baseOf = id => String(id).split('~')[0];
  const qsOf = id => { const m = String(id).match(/~([\d.]+)$/); return m ? m[1].split('.').map(Number) : null; };
  function info(id){
    if(isTask(id)) return {id, group: 'Offline', label: '📝 ' + taskText(id), link: '', offline: true};
    const qs = qsOf(id), base = baseOf(id);
    const x = catalogue().find(x => x.id === base) || FALLBACK(base);
    if(!qs) return x;
    const p2 = /^speak:p2:/.test(base);
    return {...x, id, label: x.label + ` · ${p2 ? 'card' : 'Q'}${qs.length > 1 ? (p2 ? 's ' : '') : (p2 ? ' ' : '')}${qs.map(n => n + 1).join(', ')}`};
  }

  async function call(body){
    const r = await fetch(URL_, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)});
    const j = await r.json().catch(() => ({}));
    if(!j.ok){
      const err = new Error(j.error || ('HTTP ' + r.status));
      err.why = j.why || ''; err.sheet = j.sheet || ''; err.version = j.version || 0;
      throw err;
    }
    // An old sheet script answers {ok:true} to everything without doing anything – catch that.
    const need = {asg_list: 'assignments', asg_all: 'assignments', asg_save: 'id', asg_report: 'assignment'}[body.type];
    if(need && !(need in j)) throw new Error('OLD_SCRIPT');
    return j;
  }

  // ---------- load ----------
  let fbList = null;   // teacher feedback for the student who is signed in (see loadFb below)
  // Homework for chosen students only: the assignment has one extra item "only:<username>,<username>" (no such item = the whole class).
  // split(): takes that item out → {...assignment, items, only: [usernames] or null}; join(): puts it back when the teacher saves.
  const ONLY = /^only:/;
  const split = a => { const m = (a.items || []).find(i => ONLY.test(i)); return {...a, items: (a.items || []).filter(i => !ONLY.test(i)), only: m ? m.slice(5).split(',').filter(Boolean) : a.only || null}; };
  const join = (items, only) => only ? items.concat('only:' + only.join(',')) : items;
  const userOf = st => st.user || String(st.name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]/g, '');
  const forMe = (list, st) => (list || []).map(split).filter(a => !a.only || (st && a.only.includes(userOf(st))));
  let state = (() => { try{ const s = JSON.parse(localStorage.getItem(CACHE)||'null'); return s && {...s, assignments: forMe(s.assignments, student())}; }catch(e){ return null; } })() || {assignments: [], results: []};
  let loaded = null, lastError = '', everLoaded = false;
  function load(){
    const st = student(); if(!st) return Promise.resolve(state);
    if(state.who && state.who !== st.name + '|' + st.cls){ state = {assignments: [], results: []}; fbList = null; render(); }   // another student signed in here
    loadFb();   // the teacher's feedback (home page only)
    loaded = call({type:'asg_list', name: st.name, cls: st.cls}).then(j => {
      state = {assignments: forMe(j.assignments, st), results: j.results || [], who: st.name + '|' + st.cls}; everLoaded = true; lastError = '';
      try{ localStorage.setItem(CACHE, JSON.stringify(state)); }catch(e){}
      render(); return state;
    }).catch(e => { lastError = e.message; render(true); return state; });
    return loaded;
  }
  const active = () => state.assignments;   // started assignments; past ones stay visible (marked late) until the teacher deletes them
  const assignedIds = () => new Set(active().flatMap(a => a.items));
  // the assigned item for an exercise (an exercise page reports "speak:p1:hometown"; the homework may say "speak:p1:hometown~0.2")
  // every exercise's result and recording is saved, assigned or not (DD, 2026-12-10); an assigned exercise uses its assigned id
  const resolve = item => { if(!item) return null; const ids = [...assignedIds()]; return ids.includes(item) ? item : ids.find(i => baseOf(i) === item) || item; };
  // chosen(item): the question numbers (from 0) the teacher chose for this exercise, or null = all questions
  const chosen = item => { const ids = [...assignedIds()].filter(i => baseOf(i) === item); if(!ids.length || ids.some(i => !qsOf(i))) return null;
    return [...new Set(ids.flatMap(qsOf))].sort((a,b) => a - b); };
  const ready = () => { if(!loaded) load(); return loaded || Promise.resolve(state); };
  function best(item){ const r = state.results.filter(x => x.item === item); return r.length ? r.reduce((b,x) => (x.score/x.total) > (b.score/b.total) ? x : b) : null; }

  // a Part 2 cue card is finished when all 3 parts are done (3/3); every other exercise when there is a result
  const isCard = item => /^speak:p2:[\w-]+:c\d+$/.test(item);
  const isDone = item => { const b = best(item); return !!b && (!isCard(item) || b.score >= b.total); };

  // ---------- report a result (only for assigned exercises) ----------
  // answers (optional) = [{q: number, s: question, a: student's answer, ok: true/false, c: correct answer}] – shown to the teacher
  async function report(item, score, total, answers){
    const st = student(); if(!st || !total) return;
    if(!loaded) load(); try{ await loaded; }catch(e){}
    item = resolve(item); if(!item) return;
    const prev = best(item);
    state.results.push({t: new Date().toISOString(), item, score, total}); render();
    // every check is sent when it carries answers (the teacher sees each try); otherwise only the first try or a better score
    if(!answers && prev && score / total <= prev.score / prev.total) return;
    const clip = v => String(v == null ? '' : v).slice(0, 400);
    const ans = answers ? answers.slice(0, 60).map(x => ({q: clip(x.q), s: clip(x.s), a: clip(x.a), ok: !!x.ok, c: clip(x.c)})) : undefined;
    try{ await call({type:'res_add', name: st.name, cls: st.cls, item, label: info(item).label, score, total, answers: ans}); }catch(e){}
  }

  // ---------- students' voice recordings → the teacher's Google Drive (only for assigned speaking exercises) ----------
  // wants(item): is this exercise assigned to the student who is signed in? (then we record the voice)
  const wants = item => !!student() && !!resolve(item);
  // recStart(): records the microphone next to the speech-to-text. Returns {stop() → Promise<Blob|null>, cancel()}.
  let noVoiceRec = false;
  function recStart(){
    if(noVoiceRec || !navigator.mediaDevices || !window.MediaRecorder) return null;
    let stream = null, mr = null, chunks = [], done = null, resolve;
    const p = new Promise(r => resolve = r);
    navigator.mediaDevices.getUserMedia({audio: true}).then(st => {
      stream = st; mr = new MediaRecorder(st); mr.ondataavailable = e => e.data.size && chunks.push(e.data);
      mr.onstop = () => { st.getTracks().forEach(t => t.stop()); resolve(chunks.length ? new Blob(chunks, {type: mr.mimeType || 'audio/webm'}) : null); };
      mr.start(); if(done) stop();
    }).catch(() => resolve(null));
    function stop(){ done = true; if(mr && mr.state !== 'inactive') mr.stop(); else if(!mr && stream) stream.getTracks().forEach(t => t.stop()); return p; }
    return {stop, cancel: () => { stop(); }, disable: () => { noVoiceRec = true; }};
  }
  // voice(item, q, text, blob, heard): sends one recording (heard = what the computer heard, read a moment later)
  async function voice(item, q, text, blob, heard){
    try{
      const st = student(); if(!st || !blob || !blob.size) return false;
      if(blob.size > 2000000 && window.shrinkAudio) blob = await shrinkAudio(blob);   // long phone recordings
      if(blob.size > 2000000) return false;
      if(!loaded) load(); try{ await loaded; }catch(e){}
      item = resolve(item); if(!item) return false;
      await new Promise(r => setTimeout(r, 800));
      const data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.onerror = rej; fr.readAsDataURL(blob); });
      let h = ''; try{ h = heard ? String(heard() || '') : ''; }catch(e){}
      return !!(await call({type:'voice_add', name: st.name, cls: st.cls, item, q: String(q), text: String(text || '').slice(0, 400), heard: h.slice(0, 2000),
        mime: (blob.type || 'audio/webm').split(';')[0], data}));
    }catch(e){ return false; }
  }

  // ---------- "My assignments" panel (homepage) ----------
  function fmt(d){ return new Date(d).toLocaleString('en-GB', {weekday:'short', day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}); }
  function left(d){
    const ms = new Date(d) - Date.now(); if(ms <= 0) return '⏰ Deadline passed';
    const h = Math.floor(ms/3600000), dd = Math.floor(h/24);
    return dd >= 1 ? `${dd} day${dd>1?'s':''} ${h%24} h left` : h >= 1 ? `${h} h ${Math.floor(ms/60000)%60} min left` : `${Math.max(1,Math.floor(ms/60000))} min left`;
  }
  // tasks are shown in groups (Grammar, Listening, Speaking…); a group opens when the student taps it
  const GICON = {'Vocabulary lessons':'📚','Grammar':'✏️','Pronunciation':'👄','Listening':'🎧','Listening vocabulary':'📚','Listening dictation':'✍️','Speaking':'🗣','Lesson 2':'💻','Word games':'🎮','Offline exercises':'📝'};
  function groupOf(id){
    const t = String(id).split(':')[0];
    return {grammar:'Grammar', pron:'Pronunciation', cs:'Pronunciation', listening:'Listening', lvocab:'Listening vocabulary', ldict:'Listening dictation', speak:'Speaking', lesson2:'Lesson 2', lesson:'Vocabulary lessons', game:'Word games', task:'Offline exercises'}[t] || 'Other';
  }
  function groups(items){ const m = new Map(); items.forEach(i => { const g = groupOf(i); if(!m.has(g)) m.set(g, []); m.get(g).push(i); }); return [...m]; }
  const openGrp = new Set();
  document.addEventListener('toggle', e => { const d = e.target; if(d.classList && (d.classList.contains('asg-grp') || d.classList.contains('asg-older'))) { d.open ? openGrp.add(d.dataset.k) : openGrp.delete(d.dataset.k); const h = d.classList.contains('asg-older') && d.querySelector('.asg-older-hint'); if(h) h.textContent = d.open ? 'Tap to close' : 'Tap to see them all'; } }, true);
  function item(i){ const b = best(i), x = info(i);
    if(x.offline) return b ? `<span class="asg-item asg-task ok" title="You ticked this ${esc(fmt(b.t))}">✓ ${esc(taskText(i))} <span class="asg-score">done</span></span>`
      : `<button type="button" class="asg-item asg-task" data-task="${esc(i)}" title="Not on the website. Do it, then tap here.">☐ ${esc(taskText(i))} <span class="asg-tap">tap when done</span></button>`;
    return `<a class="asg-item${isDone(i)?' ok':''}" href="${esc(x.link)}">${isDone(i) ? '✓' : '○'} ${esc(x.label)}${b ? ` <span class="asg-score">${b.score}/${b.total}${isCard(i) ? ' parts' : ''}</span>` : ''}</a>`;
  }
  // ---------- 💬 feedback from the teacher + RECORD AGAIN (sheet tab "Feedback", sheet script version 11) ----------
  // The teacher writes feedback on the teacher page (to one student or the whole class), or asks for a new recording (kind "redo").
  const FB_LV = {excellent: '⭐ Excellent', good: '👍 Good', ok: '🙂 OK', work: '⚠️ Needs more work'};
  const seenKey = () => 'fb_seen_' + (student() || {}).name;
  const seenSet = () => { try{ return new Set(JSON.parse(localStorage.getItem(seenKey()) || '[]')); }catch(e){ return new Set(); } };
  async function loadFb(readIds){
    const st = student(); if(!st || st.user === 'teacher' || !document.getElementById('myAsg')) return;
    try{ const j = await call({type:'asg_list', feedback: true, name: st.name, cls: st.cls, readIds});
      if(Array.isArray(j.feedback)){ fbList = j.feedback.sort((a,b) => String(b.t).localeCompare(String(a.t))); render(); markSeen(); } }catch(e){}
  }
  // feedback shown for 4 seconds counts as read (the teacher sees "read")
  let seenT;
  function markSeen(){ clearTimeout(seenT); seenT = setTimeout(() => { const S = seenSet(), fresh = (fbList || []).filter(f => f.kind !== 'redo' && !S.has(f.id)); if(!fresh.length) return;
    fresh.forEach(f => S.add(f.id)); try{ localStorage.setItem(seenKey(), JSON.stringify([...S])); }catch(e){}
    const ids = fresh.filter(f => f.kind === 'student').map(f => f.id); if(ids.length) loadFb(ids); }, 4000); }
  // pressing RECORD AGAIN tells the teacher page, then opens the exercise to record again
  document.addEventListener('click', e => { const a = e.target.closest('a[data-redo]'); if(!a) return; const st = student(); if(!st) return;
    try{ fetch(URL_, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({type:'asg_list', feedback: true, name: st.name, cls: st.cls, readIds: [a.dataset.redo]}), keepalive: true}); }catch(err){}
    fbList = (fbList || []).map(f => f.id === a.dataset.redo ? {...f, read: new Date().toISOString()} : f); setTimeout(render, 50); });
  function fbHTML(){
    const all = fbList || [], L = all.filter(f => f.kind !== 'redo'), R = all.filter(f => f.kind === 'redo' && !f.read);
    const br = t => esc(t || '').replace(/\n/g, '<br>');
    const redo = R.length ? `<div class="redobox"><h2 class="colh recagain-t">🎙️ RECORD AGAIN</h2><p class="asg-note">Your teacher asks you to record ${R.length > 1 ? 'these answers' : 'this answer'} again.</p>${R.map(f =>
      `<div class="fbc"><b>${esc(f.about || 'Speaking')}</b><p>${br(f.good)}</p><a class="btn-redo" data-redo="${esc(f.id)}" href="${esc(f.level || 'speaking.html')}">🎙️ RECORD AGAIN ›</a></div>`).join('')}</div>` : '';
    if(!L.length) return redo;
    const S = seenSet(), day = t => new Date(t).toLocaleDateString('en-GB', {weekday:'short', day:'numeric', month:'short'});
    const card = f => `<div class="fbc ${esc(f.kind)}"><div class="fbh">${S.has(f.id) ? '' : '<span class="fb-new">New</span>'}<b>${f.kind === 'class' ? '📣 To the whole class' : '💬 To you'}</b> <span class="fb-meta">· ${esc(f.about || 'General')} · ${day(f.t)}</span>${f.level ? ` <span class="fb-lv lv-${esc(f.level)}">${esc(FB_LV[f.level] || f.level)}</span>` : ''}</div>
      <p>${br([f.good, f.improve ? (f.good ? 'To improve: ' : '') + f.improve : ''].filter(Boolean).join('\n'))}</p>${f.areas && f.areas.length ? `<p>${f.areas.map(a => `<span class="fb-area">${esc(a)}</span>`).join('')}</p>` : ''}</div>`;
    return redo + `<h2 class="colh">💬 Feedback from your teacher</h2><div class="fblist">${L.slice(0, 3).map(card).join('')}${L.length > 3 ? `<details class="fbold"><summary>Older feedback (${L.length - 3})</summary>${L.slice(3).map(card).join('')}</details>` : ''}</div>`;
  }
  // "Do your homework now": from 12 hours before the deadline, for assignments the student hasn't finished
  const NOW_MS = 12 * 3600000;
  const hwNow = a => a.due && Date.now() >= new Date(a.due) - NOW_MS && a.items.some(i => !isDone(i));

  function render(offline){
    const box = document.getElementById('myAsg'); if(!box) return;
    const st = student(); const list = active();
    if(!st){ box.hidden = true; return; }
    box.hidden = false;
    const fb = fbHTML();
    if(!list.length){
      box.innerHTML = fb + `<h2 class="colh">📌 My assignments</h2><div class="asg asg-empty">${
        offline && !everLoaded ? `⚠ Couldn't load your assignments right now. Check the internet and reload the page.<span class="asg-err">${esc(lastError)}</span>`
        : everLoaded ? '🎉 No assignments right now. When your teacher gives you homework, it will appear here.' : 'Loading your assignments…'}</div>`;
      return;
    }
    const sorted = list.slice().sort((a,b) => new Date(a.due||8e15) - new Date(b.due||8e15));
    const urgent = sorted.filter(hwNow);
    // newest assigned (latest start) is shown; all older ones go in a folder, newest first (homework only for chosen students never hides the newest class homework)
    const t = a => new Date(a.start || a.created || a.due || 0).getTime() || 0;
    const byNew = list.slice().sort((a,b) => t(b) - t(a) || new Date(b.due||0) - new Date(a.due||0));
    const k = byNew.findIndex(a => !a.only) + 1 || byNew.length, latest = byNew.slice(0, k), older = byNew.slice(k);
    const card = a => {
      const done = a.items.filter(isDone).length, late = a.due && new Date(a.due) < Date.now();
      return `<div class="asg${done===a.items.length?' asg-done':''}${late?' asg-late':''}${hwNow(a)?' asg-now':''}">${hwNow(a) ? '<span class="tag-hwnow">⏰ Do your homework now</span>' : ''}<div class="asg-top"><b>${esc(a.title)}</b>
        <span class="asg-due">${a.due ? `Due ${esc(fmt(a.due))} · <span class="asg-left">${esc(left(a.due))}</span>` : 'No deadline'}</span></div>
        ${a.note ? `<p class="asg-note">${esc(a.note)}</p>` : ''}
        <div class="asg-groups">${groups(a.items).map(([g, its]) => { const n = its.filter(isDone).length, k = a.id + '|' + g;
          return `<details class="asg-grp${n===its.length?' ok':''}" data-k="${esc(k)}"${openGrp.has(k)?' open':''}><summary><span>${GICON[g]||'📘'} ${esc(g)}</span><span class="asg-gn">${n===its.length?'✓ ':''}${n} / ${its.length}</span></summary>
          <div class="asg-items">${its.map(item).join('')}</div></details>`; }).join('')}</div>
        <p class="asg-prog">${done} / ${a.items.length} done${offline ? ' · ⚠ offline' : ''}</p></div>`; };
    const notDone = older.filter(a => a.items.some(i => !isDone(i))).length, oldUrgent = older.filter(hwNow).length;
    const folder = older.length ? `<details class="asg-older" data-k="__older"${openGrp.has('__older')?' open':''}><summary><span class="asg-older-t">📁 Older homework (${older.length})</span>${
        notDone ? `<span class="asg-older-n${oldUrgent ? ' hot' : ''}">${oldUrgent ? '⏰ ' : ''}${notDone} not finished</span>` : '<span class="asg-older-n ok">✓ all done</span>'}<span class="asg-older-hint">Tap to ${openGrp.has('__older') ? 'close' : 'see them all'}</span></summary>
      <div class="asg-list">${older.map(card).join('')}</div></details>` : '';
    box.innerHTML = fb + `<h2 class="colh">📌 My assignments</h2>${urgent.length ? `<div class="hwnow-bar">⏰ <b>Do your homework now!</b> ${urgent.length > 1 ? urgent.length + ' assignments are' : '“' + esc(urgent[0].title) + '” is'} not finished and the deadline is ${urgent.some(a => new Date(a.due) < Date.now()) ? 'over' : 'soon'}.${oldUrgent ? ` <span class="hwnow-old">${oldUrgent === urgent.length ? 'Open' : 'Some are in'} 📁 Older homework below.</span>` : ''}</div>` : ''}<div class="asg-list">${latest.map(card).join('')}</div>${folder}`;
  }

  // ---------- tick an offline exercise as done (sent to the teacher's report as 1/1) ----------
  async function tick(item){
    const st = student(); if(!st || best(item)) return;
    if(!confirm(`Mark "${taskText(item)}" as done?\n\nYour teacher will see the tick in the report.`)) return;
    const r = {t: new Date().toISOString(), item, score: 1, total: 1};
    state.results.push(r); render();
    try{ await call({type:'res_add', name: st.name, cls: st.cls, item, label: taskText(item), score: 1, total: 1}); }
    catch(e){ state.results = state.results.filter(x => x !== r); render(); alert("⚠ Couldn't save your tick. Check the internet and try again."); return; }
    try{ localStorage.setItem(CACHE, JSON.stringify(state)); }catch(e){}
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-task]'); if(b && b.closest('#myAsg')) tick(b.dataset.task); });

  // ---------- removed by the teacher? (checked once per visit) → log out and go to the log-in ----------
  (async function(){
    const st = student(); if(!st || !st.user || /teacher\.html$/.test(location.pathname)) return;
    const k = 'acc_ok_' + st.user; try{ if(sessionStorage.getItem(k)) return; }catch(e){}
    try{
      const r = await fetch(URL_.replace(/\/class$/, '/account'), {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({action:'exists', user: st.user})});
      const j = await r.json();
      if(!j || !j.acc || !(j.v >= 10) || !j.ok) return;   // older Worker or a problem: do nothing
      if(j.exists === false){ localStorage.setItem('rs_student', ''); location.replace('index.html?removed=1'); }
      else { try{ sessionStorage.setItem(k, '1'); }catch(e){} }
    }catch(e){}
  })();

  window.Assign = {split, join, load, ready, isCard, has: item => assignedIds().has(item), chosen, baseOf, qsOf, isTask, taskText, report, catalogue, info, call, wants, recStart, voice, get state(){ return state; }};
  document.addEventListener('DOMContentLoaded', () => { render(); load(); });
  // back to this tab (maybe after working on another device): get the latest scores
  let lastLoad = Date.now();
  document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible' && Date.now() - lastLoad > 20000){ lastLoad = Date.now(); load(); } });
  setInterval(() => render(), 60000);     // keep the countdown fresh
})();
