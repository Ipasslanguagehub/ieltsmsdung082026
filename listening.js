// Listening practices (English skills → Listening).
// Each practice: an audio file + multiple-choice questions. "a" = the correct option (0 = A, 1 = B, 2 = C); null = answer key not set yet.
window.LISTENING = [
 {id: "practice1", title: "Practice 1", level: "B1",
  instructions: "For each question, choose the correct answer.",
  audio: "audio/listening-practice1.mp3",
  questions: [
   {n: 16, context: "You will hear a woman talking to a friend about getting to work.", q: "Why did the woman arrive at the office late?",
    opts: ["The road was closed.", "There was a problem with her car.", "She couldn't find her car keys."], a: 1},
   {n: 17, context: "You will hear a man, Peter, talking to a friend about his plans.", q: "Where will Peter be this Saturday?",
    opts: ["at a party", "in another country", "on a boat"], a: 1},
   {n: 18, context: "You will hear a man talking about a music festival.", q: "What's different about the festival this year?",
    opts: ["how long it is", "where it is", "when it is"], a: 1},
   {n: 19, context: "You will hear two people talking about their school days.", q: "Which subject did they both enjoy at school?",
    opts: ["history", "geography", "science"], a: 0},
   {n: 20, context: "You will hear someone speaking to customers in a supermarket.", q: "What's cheaper in the supermarket this week?",
    opts: ["desserts", "soft drinks", "fruit"], a: 2},
  ]},
 {id: "practice2", title: "Practice 2", level: "B1",
  instructions: "For each question, choose the correct answer. You will hear a man, Ben, and a woman, Emma, talking about Ben's new flat.",
  audio: "audio/listening-practice2.mp3",
  questions: [
   {n: 11, context: "", q: "When did Ben go to live in his new flat?", opts: ["two days ago", "two weeks ago", "two months ago"], a: 1},
   {n: 12, context: "", q: "How is Ben's new flat different from his old one?", opts: ["It is nearer to his job.", "It has better views.", "It is larger."], a: 0},
   {n: 13, context: "", q: "Which room in the new flat does Ben like best?", opts: ["the bathroom", "the living room", "the bedroom"], a: 1},
   {n: 14, context: "", q: "What has Emma given Ben for his new flat?", opts: ["shelves", "carpets", "curtains"], a: 0},
   {n: 15, context: "", q: "Who lives in the flat next to Ben's?", opts: ["a mechanic", "a journalist", "a police officer"], a: 1},
  ]},
 {id: "practice3", title: "Practice 3", level: "B1",
  instructions: "For each question, choose the correct answer.",
  audio: "audio/listening-practice3.mp3",
  questions: [
   {n: 16, context: "You will hear a man asking for help with his computer.", q: "What's the problem with it?",
    opts: ["The computer won't turn off.", "The keyboard isn't working.", "The screen isn't bright enough."], a: 2},
   {n: 17, context: "You will hear a woman talking to her husband.", q: "Where are they planning to meet the woman's brother?",
    opts: ["at the railway station", "at the airport", "at their home"], a: 1},
   {n: 18, context: "You will hear an explorer talking on the radio.", q: "What was the last place that he visited?",
    opts: ["a mountain", "a desert", "an island"], a: 0},
   {n: 19, context: "You will hear a man talking to his sister about his new phone.", q: "Why did he choose this phone?",
    opts: ["because it's really light", "because it looks modern", "because it has a good camera"], a: 2},
   {n: 20, context: "You will hear two colleagues talking about a meeting.", q: "How do they feel after the meeting?",
    opts: ["pleased", "worried", "tired"], a: 0},
  ]},
 {id: "a2-unit5-listening4", title: "A2_Unit5_Listening 4", level: "A2",
  instructions: "For each question, choose the correct answer.",
  audio: "audio/a2-unit5-listening4.mp3",
  questions: [
   {n: 1, context: "You will hear a girl talking to her friend about a pair of shoes.", q: "Why does she buy them?",
    opts: ["Because they are comfortable.", "Because she likes the colour.", "Because they are good for sports."], a: 2},
   {n: 2, context: "You will hear a football manager talking to his team at half-time.", q: "What does he want them to do?",
    opts: ["Keep the ball for longer.", "Try harder to get the ball.", "Run faster with the ball."], a: 0},
   {n: 3, context: "You will hear a woman talking to her son.", q: "Why doesn't she want him to go out?",
    opts: ["Because she wants him to eat first.", "Because it's not light enough.", "Because the weather is bad."], a: 1},
   {n: 4, context: "You will hear a woman talking about surfing.", q: "What advice does she give to someone who wants to start the sport?",
    opts: ["Don't try to learn without a teacher.", "Don't spend too much money on a board.", "Don't think that it is easy to learn."], a: 2},
   {n: 5, context: "You will hear a girl talking about running.", q: "While she's training, what does she think about?",
    opts: ["Running as fast as possible.", "How to win the next race.", "Many different things."], a: 2},
  ]},
 {id: "a2-unit6-listening3", title: "A2_Unit6_Listening3", level: "A2",
  instructions: "For these questions, choose the correct answer. You will hear Louis and Rachel talking about their new schools.",
  audio: "audio/a2-unit6-listening3.mp3",
  questions: [
   {n: 1, context: "", q: "What does Louis wear to school?", opts: ["jeans and trainers", "the school uniform", "trousers and a T-shirt"], a: 2},
   {n: 2, context: "", q: "Lessons at his school start at", opts: ["half past eight", "a quarter to nine", "nine o'clock"], a: 2},
   {n: 3, context: "", q: "Rachel likes her maths teacher because she", opts: ["speaks quietly", "makes her laugh", "is good at explaining things"], a: 2},
   {n: 4, context: "", q: "For her English homework, Rachel is going to write about", opts: ["her family", "a famous actor", "a sports star"], a: 2},
   {n: 5, context: "", q: "What sport is Louis playing at school now?", opts: ["basketball", "badminton", "hockey"], a: 0},
  ]},
 // ---- A2 (KET - Part 2 & Part 3). section = the small heading these practices are listed under.
 // Part 2 is matching: "bank" = the letters A–H shown once; each question's "a" = index in the bank (0 = A … 7 = H).
 {id: "a2-ket-t3-part2", title: "Test 3 – Part 2: Sports at a new centre", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  instructions: "Listen to Jack and Mark talking about a new sports centre. Which sport can they do each day at the centre? For questions 6–10, choose a letter A–H for each day. You will hear the conversation twice.",
  example: "Example: 0 Monday – D golf",
  audio: "audio/a2-ket-t3-part2.mp3",
  bank: ["badminton", "basketball", "football", "golf", "hockey", "swimming", "tennis", "volleyball"],
  questions: [
   {n: 6, q: "Tuesday", a: 1},
   {n: 7, q: "Wednesday", a: 5},
   {n: 8, q: "Thursday", a: 2},
   {n: 9, q: "Friday", a: 7},
   {n: 10, q: "Saturday", a: 6},
  ]},
 {id: "a2-ket-t3-part3", title: "Test 3 – Part 3: A trip to London", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  instructions: "Listen to Diane talking to a friend about a trip to London. For questions 11–15, choose A, B or C. You will hear the conversation twice.",
  example: "Example: 0 Diane went to London yesterday … C evening.",
  audio: "audio/a2-ket-t3-part3.mp3",
  questions: [
   {n: 11, q: "Diane went to London by", opts: ["car.", "bus.", "underground."], a: 1},
   {n: 12, q: "Diane and her friends ate", opts: ["Mexican food.", "Chinese food.", "Spanish food."], a: 1},
   {n: 13, q: "Diane says the restaurant was", opts: ["full.", "expensive.", "quiet."], a: 0},
   {n: 14, q: "After the meal, Diane and her friends", opts: ["sat and talked.", "saw a film.", "walked by the water."], a: 2},
   {n: 15, q: "During Diane's trip to London,", opts: ["it rained.", "it snowed.", "it was windy."], a: 2},
  ]},
 {id: "a2-ket-t4-part2", title: "Test 4 – Part 2: Problems at a sports centre", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  instructions: "Listen to Sarah talking to a friend about a sports centre. What is the problem with the different things at the sports centre? For questions 6–10, choose a letter A–H for each thing. You will hear the conversation twice.",
  example: "Example: 0 T-shirt – A big",
  audio: "audio/a2-ket-t4-part2.mp3",
  bank: ["big", "cold", "dirty", "expensive", "hot", "late", "noisy", "small"],
  questions: [
   {n: 6, q: "swimming pool", a: 6},
   {n: 7, q: "car park", a: 7},
   {n: 8, q: "café", a: 2},
   {n: 9, q: "football club", a: 5},
   {n: 10, q: "tennis lessons", a: 3},
  ]},
 {id: "a2-ket-t4-part3", title: "Test 4 – Part 3: A photography course", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  instructions: "Listen to Philip talking to a friend about his photography course. For questions 11–15, choose A, B or C. You will hear the conversation twice.",
  example: "Example: 0 Where does Philip do the photography classes? … B City College",
  audio: "audio/a2-ket-t4-part3.mp3",
  questions: [
   {n: 11, q: "What time do the photography classes begin?", opts: ["5.15 p.m.", "6.00 p.m.", "6.45 p.m."], a: 2},
   {n: 12, q: "How much does Philip pay for the photography course?", opts: ["£55", "£75", "£95"], a: 1},
   {n: 13, q: "Philip's happy with the course because he's", opts: ["learning about famous photographers.", "using a new camera.", "getting better at photography."], a: 2},
   {n: 14, q: "Philip thinks it's easy to take photographs of", opts: ["trees.", "animals.", "children."], a: 0},
   {n: 15, q: "After the course, Philip will", opts: ["buy a new camera.", "get a job in photography.", "make photography his hobby."], a: 2},
  ]},
 {id: "a2-ket5-t3-part2", title: "KET 5 Test 3 – Part 2: Janet's party", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  instructions: "Listen to Janet talking to her friend about a party. What did each person wear? For questions 6–10, choose a letter A–H for each person. You will hear the conversation twice.",
  example: "Example: 0 Janet – E skirt",
  audio: "audio/a2-ket5-t3-part2.mp3",
  bank: ["blouse", "dress", "jacket", "jeans", "skirt", "suit", "sweater", "T-shirt"],
  questions: [
   {n: 6, q: "Emma", a: 6},
   {n: 7, q: "Mike", a: 3},
   {n: 8, q: "Michelle", a: 1},
   {n: 9, q: "Rachel", a: 0},
   {n: 10, q: "Jason", a: 7},
  ]},
 {id: "a2-ket5-t3-part3", title: "KET 5 Test 3 – Part 3: Zak's sports bag", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  instructions: "Listen to Zak talking to Maria about his sports bag. For questions 11–15, choose A, B or C. You will hear the conversation twice.",
  example: "Example: 0 What colour is Zak's bag? … A blue",
  audio: "audio/a2-ket5-t3-part3.mp3",
  questions: [
   {n: 11, q: "The bag is", opts: ["small.", "old.", "dirty."], a: 2},
   {n: 12, q: "Where is the bag?", opts: ["in the classroom", "on the sports field", "at the hospital"], a: 0},
   {n: 13, q: "What is inside the bag?", opts: ["money", "a watch", "clothes"], a: 2},
   {n: 14, q: "Maria should take the bag to Zak", opts: ["this afternoon.", "this evening.", "tomorrow morning."], a: 1},
   {n: 15, q: "Zak hurt himself when he was", opts: ["playing football.", "running.", "changing his clothes."], a: 1},
  ]},
 {id: "ept-ket-test01-part3", title: "Luis's computer game", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  source: "Source: englishpracticetest.net – KET Listening Test 01, Part 3",
  instructions: "You will hear Luis talking to his friend Charlotte about a computer game. For questions 11–15, choose A, B or C. You will hear the conversation twice.",
  audio: "audio/ept-ket-test01-part3.mp3",
  questions: [
   {n: 11, q: "Where did Luis first find out about the game?", opts: ["from a game website", "from a school friend", "from a magazine advertisement"], a: 2},
   {n: 12, q: "Charlotte likes the game because", opts: ["it's funny.", "it's hard.", "it's new."], a: 1},
   {n: 13, q: "Who does Luis want to play the game with?", opts: ["his brother", "his granddad", "his cousin"], a: 1},
   {n: 14, q: "How long did Charlotte play the game for last Saturday?", opts: ["forty-five minutes", "one hour", "one hour and thirty minutes"], a: 0},
   {n: 15, q: "Which part of the game does Luis like best?", opts: ["finding food", "building a hut", "crossing the river"], a: 0},
  ]},
 {id: "ept-ket-test01-part5", title: "Friends' future jobs", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  source: "Source: englishpracticetest.net – KET Listening Test 01, Part 5",
  instructions: "You will hear Lucas talking to his mum about the jobs his friends want to do. What job does each friend want to do? For questions 21–25, choose a letter A–H for each person. You will hear the conversation twice.",
  example: "Example: Lucas – F pilot",
  audio: "audio/ept-ket-test01-part5.mp3",
  bank: ["actor", "coach", "dentist", "journalist", "mechanic", "pilot", "receptionist", "tour guide"],
  questions: [
   {n: 21, q: "Tyler", a: 2},
   {n: 22, q: "Ava", a: 7},
   {n: 23, q: "Mark", a: 4},
   {n: 24, q: "Victoria", a: 3},
   {n: 25, q: "Bobby", a: 0},
  ]},
 {id: "ept-ket-test02-part3", title: "Jasmine's camping trip", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  source: "Source: englishpracticetest.net – KET Listening Test 02, Part 3",
  instructions: "You will hear Jasmine talking to her aunt about a camping trip. For questions 11–15, choose A, B or C. You will hear the conversation twice.",
  audio: "audio/ept-ket-test02-part3.mp3",
  questions: [
   {n: 11, q: "Where did Jasmine and her aunt go swimming?", opts: ["in the sea", "in the river", "in the lake"], a: 2},
   {n: 12, q: "How did Jasmine feel about sleeping in a tent to start with?", opts: ["excited", "afraid", "unhappy"], a: 1},
   {n: 13, q: "What did Jasmine's aunt like cooking?", opts: ["omelette", "steak", "pasta"], a: 1},
   {n: 14, q: "Jasmine's aunt thought the campsite", opts: ["needed a shop.", "had good showers.", "was too small."], a: 0},
   {n: 15, q: "Which activity did Jasmine like best?", opts: ["cycling", "fishing", "running"], a: 1},
  ]},
 {id: "ept-ket-test02-part5", title: "Friends' hobbies", level: "A2", section: "A2 (KET - Part 2 & Part 3)",
  source: "Source: englishpracticetest.net – KET Listening Test 02, Part 5",
  instructions: "You will hear a girl talking to her mum about her friends and their hobbies. What hobby does each friend have? For questions 21–25, choose a letter A–H for each person. You will hear the conversation twice.",
  example: "Example: Mateo – H watching movies",
  audio: "audio/ept-ket-test02-part5.mp3",
  bank: ["acting", "being in a band", "building models", "climbing", "learning languages", "photography", "swimming", "watching movies"],
  questions: [
   {n: 21, q: "Hannah", a: 1},
   {n: 22, q: "Christopher", a: 4},
   {n: 23, q: "Samantha", a: 6},
   {n: 24, q: "Andrew", a: 0},
   {n: 25, q: "Grace", a: 5},
  ]},
];
// Every practice that is not in a folder goes in the folder "Older listening practices" (DD 2026-12-20).
window.LISTENING.forEach(p => { if(!p.folder) p.folder = 'Older listening practices'; });
// New KET Listening tests (folder): 44 full A2 Key tests. Questions, keys and audioscripts load from ket/testNN.json when a test is opened.
for(let n = 1; n <= 44; n++){ const nn = String(n).padStart(2, '0');
  window.LISTENING.push({id: 'ket-test' + nn, title: 'KET Test ' + n, level: 'A2', folder: 'New KET Listening tests', file: 'ket/test' + nn + '.json', count: 25, questions: []}); }

// ------------------------------------------------------------------ engine
(function(){
  const root = document.getElementById('listening'); if(!root || !window.LISTENING) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const L = window.LISTENING, LET = 'ABCDEFGH';
  L.forEach(p => { if(p.bank) p.questions.forEach(q => { q.opts = p.bank; }); });
  let audio = null;

  const FOLDERS = [...new Set(L.filter(p => p.folder).map(p => p.folder))].sort((x, y) => (x === 'Older listening practices') - (y === 'Older listening practices'));   // older practices last
  const ketDone = id => { try{ const st = JSON.parse(localStorage.getItem('ket_state_v1_' + id) || 'null'); return st && st.scores ? Object.values(st.scores).reduce((a, b) => a + b, 0) : null; }catch(e){ return null; } };
  // 🖨 handout to print or download as Word (questions only, no answers) – one per practice, on its card and at the top when it is open
  const printLink = (p, cls, txt) => `<a class="${cls}" href="listening-print.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener" title="Print ${esc(p.title)} or download it as a Word file" aria-label="Print or Word: ${esc(p.title)}">${txt}</a>`;
  function showFolder(name){
    if(audio){ audio.pause(); audio = null; }
    window.ListenVocab && ListenVocab.stop();
    const tests = L.filter(p => p.folder === name), ket = tests.every(p => p.file);
    const card = p => { if(!p.file) return `<button type="button" class="gcard" data-p="${esc(p.id)}"><b>${esc(p.title)}</b><span class="gmeta">${p.level ? esc(p.level) + ' · ' : ''}${p.questions.length} questions${p.source ? '<br>' + esc(p.source) : ''}</span><span class="go">›</span></button>`;
      const sc = ketDone(p.id); return `<button type="button" class="gcard" data-p="${esc(p.id)}"><b>${esc(p.title)}</b><span class="gmeta">5 parts · 25 questions · ✍️ dictation${sc != null ? ' · <span style="color:var(--green)">✓ ' + sc + '/25</span>' : ''}</span><span class="go">›</span></button>`; };
    root.innerHTML = `<div class="gtop"><button type="button" class="btn ghost sm gback">← All practices</button><h2 class="colh" style="margin:0">📁 ${esc(name)}</h2></div>
      <p class="note" style="margin:0 0 14px">${ket ? `${tests.length} full A2 Key (KET) listening tests. Each test has 5 parts and 25 questions. Choose a test.` : `${tests.length} listening practices. Choose a practice.`}</p>
      ${[...new Set(tests.map(p => p.section || ''))].map(sec => `${sec ? `<h3 class="lsec">${esc(sec)}</h3>` : ''}<div class="gcards">${tests.filter(p => (p.section || '') === sec).map(p => `<div class="lcard">${card(p)}${printLink(p, 'lprint', '🖨 Print / Word')}</div>`).join('')}</div>`).join('')}`;
  }
  function showList(){
    if(audio){ audio.pause(); audio = null; }
    window.ListenVocab && ListenVocab.stop();
    root.innerHTML = `<h2 class="colh" style="margin-bottom:6px">🎧 Listening</h2>
      <p class="note" style="margin:0 0 14px">Choose a practice. Read the questions first, then listen and choose the answers.</p>
      ${FOLDERS.length ? `<div class="gcards">${FOLDERS.map(f => `<button type="button" class="gcard lfolder" data-f="${esc(f)}"><b>📁 ${esc(f)}</b><span class="gmeta">${L.filter(p => p.folder === f).every(p => p.file) ? L.filter(p => p.folder === f).length + ' tests · A2 Key (KET) · 5 parts each' : L.filter(p => p.folder === f).length + ' practices'}</span><span class="go">›</span></button>`).join('')}</div>` : ''}
      ${[...new Set(L.filter(p => !p.folder).map(p => p.section || ''))].map(sec => `${sec ? `<h3 class="lsec">${esc(sec)}</h3>` : ''}<div class="gcards">${L.filter(p => !p.folder && (p.section || '') === sec).map(p => `<button type="button" class="gcard" data-p="${esc(p.id)}"><b>${esc(p.title)}</b><span class="gmeta">${p.level ? esc(p.level) + ' · ' : ''}${p.questions.length} questions${p.source ? '<br>' + esc(p.source) : ''}</span><span class="go">›</span></button>`).join('')}</div>`).join('')}`;
  }
  root.addEventListener('click', e => {
    const f = e.target.closest('.lfolder'); if(f){ showFolder(f.dataset.f); return; }
    const c = e.target.closest('.gcard'); if(c){ open(L.find(p => p.id === c.dataset.p)); return; }
    const b = e.target.closest('.gback'); if(b){ b.dataset.f ? showFolder(b.dataset.f) : showList(); return; }
    const t = e.target.closest('.kpart'); if(t && curTest){ t.dataset.k === 'v' ? showVocab(curTest) : showTest(curTest, +t.dataset.k); return; }
    if(e.target.closest('.lvback')) open(curVoc);
  });

  // plays only one short piece of the recording (dictation 🔊); pressing the same 🔊 again stops it
  let clip = null;
  function stopClip(){ if(!clip) return; const c = clip; clip = null; c.a.removeEventListener('timeupdate', c.tick); c.a.removeEventListener('pause', c.end); if(!c.a.paused) c.a.pause(); c.b && c.b.classList.remove('on'); }
  function playClip(from, to, b){
    const again = clip && clip.b === b; stopClip(); if(again || !audio) return;
    window.ListenVocab && ListenVocab.stop(); audio.pause();
    const a = audio, c = clip = {a, b, tick: () => { if(a.currentTime >= to) stopClip(); }, end: () => { if(clip === c) stopClip(); }};
    b && b.classList.add('on'); a.currentTime = from;
    // a pause event from before this clip must not stop it, so listen for it only once the clip is playing
    a.play().then(() => { if(clip === c){ a.addEventListener('timeupdate', c.tick); a.addEventListener('pause', c.end); } }).catch(() => { if(clip === c) stopClip(); });
  }
  // homework link #listening/<test>/dictation: the first finished part whose dictation is not done yet, or the first part still to do
  async function openDictation(p){
    if(!p.file) return open(p);
    if(!(await loadTest(p))) return;
    const st = readSt(p), n = cache[p.id].parts.map((x, k) => k), done = k => (st.dict[k] || {}).done || (st.dict[k] || {}).seen;
    const ready = k => (st.tries[k] || 0) >= 2 || st.scores[k] === cache[p.id].parts[k].questions.length || window.TEACHER_PREVIEW;
    const k = [n.find(k => ready(k) && !done(k)), n.find(k => !done(k)), 0].find(x => x !== undefined);
    showTest(p, k, true);
  }
  function fmtT(t){ t = Math.max(0, Math.floor(t || 0)); return Math.floor(t/60) + ':' + String(t%60).padStart(2,'0'); }
  // ctx (KET full tests only): {folder, part, parts, picks, check(right, total, answers, tries), extra: element id for answers/script}
  const nrm = s => String(s == null ? '' : s).toLowerCase().replace(/[’']/g, "'").replace(/[.,!?"]/g, '').replace(/\s+/g, ' ').trim();
  const gapOk = (q, v) => !!nrm(v) && q.acc.some(a => nrm(a) === nrm(v) || nrm(a).replace(/[\s:]/g, '') === nrm(v).replace(/[\s:]/g, ''));
  const optText = (q, k) => q.pics ? 'picture ' + LET[k] : LET[k] + ' – ' + q.opts[k];
  // Key information box under every question except gap fills (like IELTS 19-20): what did the student hear that shows the answer?
  const whyBox = (i, v) => `<textarea class="lwhy" rows="2" data-i="${i}" placeholder="Key information: what did you hear that shows the answer?" aria-label="Key information">${esc(v || '')}</textarea>`;
  function qHTML(q, i){
    if(q.acc){ const [lab, txt] = q.q || ['', '{}'];
      return `${lab ? `<p class="lqq">${esc(lab)}</p>` : ''}<p class="lgap">${esc(txt).replace(/\{\d+\}/, `<input class="lgapin" type="text" autocomplete="off" spellcheck="false" data-i="${i}" aria-label="Answer ${q.n}">`)}</p>`; }
    if(q.pics) return `${q.context ? `<p class="lctx">${esc(q.context)}</p>` : ''}<p class="lqq">${esc(q.q)}</p><div class="lopts lpics">${q.pics.map((src,k) => `<button type="button" class="lopt lpic" data-k="${k}"><b>${LET[k]}</b><img src="${esc(src)}" alt="Picture ${LET[k]}" loading="lazy" referrerpolicy="no-referrer"></button>`).join('')}</div>`;
    return `${q.context ? `<p class="lctx">${esc(q.context)}</p>` : ''}<p class="lqq">${esc(q.q)}</p>
            <div class="lopts">${q.opts.map((o,k) => `<button type="button" class="lopt" data-k="${k}"><b>${LET[k]}</b> ${esc(o)}</button>`).join('')}</div>`;
  }
  // 📚 Vocabulary tab (after Part 5): every word of the test
  const vocTab = (p, on) => window.ListenVocab && ListenVocab.has(p.id) ? `<button type="button" class="kpart kvoc${on ? ' on' : ''}" role="tab" aria-selected="${on}" data-k="v">📚 Vocabulary</button>` : '';
  let curVoc = null;
  async function showVocab(p){
    if(audio){ audio.pause(); audio = null; }
    window.ListenVocab && ListenVocab.stop();
    if(!window.ListenVocab || !ListenVocab.has(p.id)) return open(p);
    if(p.file && !(await loadTest(p))) return;
    curVoc = p;
    const T = p.file && cache[p.id], st = T && readSt(p);
    root.innerHTML = `<div class="gtop"><button type="button" class="btn ghost sm gback" data-f="${esc(p.folder)}">← ${esc(p.folder)}</button><h2 class="colh" style="margin:0">🎧 ${esc(p.title)} · Vocabulary</h2></div>
      <div class="kparts" role="tablist">${T ? partTabs(T, st).map((t, k) => `<button type="button" class="kpart" role="tab" aria-selected="false" data-k="${k}">${esc(t)}</button>`).join('') + vocTab(p, true) : '<button type="button" class="btn ghost sm lvback">← Back to the listening</button>'}</div><div id="lvPage"></div>`;
    ListenVocab.page(root.querySelector('#lvPage'), p);
    try{ history.replaceState(null, '', '#listening/' + p.id + '/vocab'); }catch(e){}
    window.scrollTo(0, root.getBoundingClientRect().top + window.scrollY - 10);
  }
  function showPractice(p, ctx){
    const back = ctx ? ctx.folder : p.folder;
    let pick = ctx ? ctx.picks : p.questions.map(() => null), tries = ctx ? ctx.tries || 0 : 0, why = ctx ? ctx.whys : p.questions.map(() => '');
    const keySet = p.questions.every(q => q.acc || (q.a !== null && q.a !== undefined));
    root.innerHTML = `<div class="gtop"><button type="button" class="btn ghost sm gback"${back ? ` data-f="${esc(back)}"` : ''}>← ${back ? esc(back) : 'All practices'}</button><h2 class="colh" style="margin:0">🎧 ${esc(p.title)}</h2>${printLink(ctx ? curTest : p, 'btn ghost sm lprint-top', '🖨 Print / Word handout')}</div>
      ${ctx ? `<div class="kparts" role="tablist">${ctx.parts.map((t, k) => `<button type="button" class="kpart${k === ctx.part ? ' on' : ''}" role="tab" aria-selected="${k === ctx.part}" data-k="${k}">${esc(t)}</button>`).join('')}${vocTab(curTest, false)}</div>` : ''}
      <div class="two-side lview">
        <div class="left">
          <div class="lplayer">
            <p class="note" style="margin:0 0 8px">${esc(p.instructions)} Read the questions on the right first, then press ▶.</p>
            ${p.questions.some(q => !q.acc) ? '<p class="note lwhy-tip">🔑 Under each question, write the <b>key information</b> you heard that shows your answer.' + (p.questions.some(q => q.acc) ? ' (Gap fills have no key information box – the words you write are the key information.)' : '') + '</p>' : ''}
            <div class="lp-row"><button type="button" class="btn lp-play" id="lpPlay">▶ Play</button>
              <button type="button" class="btn ghost sm" id="lpBack" title="Back 5 seconds">⏪ 5s</button>
              <button type="button" class="btn ghost sm" id="lpFwd" title="Forward 5 seconds">5s ⏩</button>
              <label class="note">Speed <select id="lpRate"><option value="0.85">0.85×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option></select></label></div>
            <input type="range" id="lpSeek" min="0" max="1000" value="0" aria-label="Position in the recording">
            <div class="lp-time"><span id="lpNow">0:00</span><span id="lpLen">0:00</span></div>
            <p class="note" id="lpMsg"></p>
          </div>
          <div id="lvBox"></div>
        </div>
        <div class="right">
          <div class="lqnav"><span class="note">Go to question:</span>${p.questions.map((q,i) => `<button type="button" class="lqjump" data-i="${i}">${q.n || i+1}</button>`).join('')}
            <span class="lqarrows"><button type="button" class="btn ghost sm" id="lqUp" title="Previous question">▲</button><button type="button" class="btn ghost sm" id="lqDown" title="Next question">▼</button></span></div>
          ${p.source ? `<p class="lex note">${esc(p.source)}</p>` : ''}${p.heading ? `<p class="lhead">${esc(p.heading)}</p>` : ''}${p.example ? `<p class="lex note">${esc(p.example)}</p>` : ''}<div class="lqwrap"><div class="lqbox" id="lqBox"><ol class="lq${p.bank ? ' lmatch' : ''}">${p.questions.map((q,i) => `<li class="lqi" data-i="${i}" value="${q.n || i+1}">${qHTML(q, i)}${q.acc ? '' : whyBox(i, why[i])}<p class="mwhy" hidden></p></li>`).join('')}</ol></div><div class="lqrail" aria-hidden="true"><div class="lqthumb"></div></div></div>
          <p class="lq-hint note">⇅ Scroll inside the box, drag the blue bar on the right, or use ▲ ▼ to see all the questions.</p>
          <div class="row"><button class="btn" type="button" id="lqCheck">✔ Check</button><button class="btn ghost" type="button" id="lqReset">↺ Start again</button><span class="score" id="lqScore"></span></div>
          ${keySet ? '' : '<p class="note">ℹ Your teacher will add the answers soon – you can already listen and choose.</p>'}
          ${ctx ? `<div id="${ctx.extra}"></div>` : ''}
        </div>
      </div>`;
    // ----- audio -----
    audio = new Audio(p.audio); audio.preload = 'metadata';
    const $ = id => root.querySelector('#' + id);
    const sync = () => { $('lpNow').textContent = fmtT(audio.currentTime); if(audio.duration) $('lpSeek').value = Math.round(audio.currentTime / audio.duration * 1000); };
    audio.addEventListener('loadedmetadata', () => { $('lpLen').textContent = fmtT(audio.duration); });
    audio.addEventListener('timeupdate', sync);
    audio.addEventListener('play', () => $('lpPlay').textContent = '⏸ Pause');
    audio.addEventListener('pause', () => $('lpPlay').textContent = '▶ Play');
    audio.addEventListener('ended', () => $('lpPlay').textContent = '▶ Play again');
    audio.addEventListener('error', () => $('lpMsg').textContent = '⚠ The recording could not be loaded. Check the internet and reload the page.');
    $('lpPlay').onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
    $('lpBack').onclick = () => { audio.currentTime = Math.max(0, audio.currentTime - 5); };
    $('lpFwd').onclick = () => { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5); };
    $('lpRate').onchange = e => audio.playbackRate = +e.target.value;
    $('lpSeek').oninput = e => { if(audio.duration) audio.currentTime = e.target.value / 1000 * audio.duration; };
    // ----- vocabulary for this part (listen-vocab.js) -----
    if(window.ListenVocab) ListenVocab.box($('lvBox'), ctx ? curTest : p, ctx ? ctx.part : 0, {pause: () => audio && audio.pause(), openAll: () => showVocab(ctx ? curTest : p)});
    audio.addEventListener('play', () => window.ListenVocab && ListenVocab.stop());
    // ----- questions -----
    const list = root.querySelector('.lq');
    list.onclick = e => {
      const b = e.target.closest('.lopt'); if(!b) return;
      const li = b.closest('.lqi'), i = +li.dataset.i; pick[i] = +b.dataset.k;
      li.querySelectorAll('.lopt').forEach(o => o.setAttribute('aria-pressed', o === b)); li.classList.remove('ok','no'); li.querySelector('.mwhy').hidden = true;
      ctx && ctx.save();
    };
    list.oninput = e => {
      const w = e.target.closest('.lwhy'); if(w){ why[+w.dataset.i] = w.value; w.classList.remove('miss'); ctx && ctx.save(); return; }
      const g = e.target.closest('.lgapin'); if(!g) return;
      const li = g.closest('.lqi'); pick[+g.dataset.i] = g.value; li.classList.remove('ok','no'); li.querySelector('.mwhy').hidden = true;
      ctx && ctx.save();
    };
    // answers kept from before (KET tests: switching parts or coming back later)
    list.querySelectorAll('.lqi').forEach(li => { const v = pick[+li.dataset.i]; if(v == null || v === '') return;
      const g = li.querySelector('.lgapin'); if(g) g.value = v; else li.querySelectorAll('.lopt').forEach(o => o.setAttribute('aria-pressed', +o.dataset.k === v)); });
    $('lqCheck').onclick = () => {
      if(!keySet){ $('lqScore').textContent = 'The answers are not ready yet – your teacher will add them soon.'; return; }
      root.querySelectorAll('.lwhy.miss').forEach(w => w.classList.remove('miss'));
      const noWhy = p.questions.map((q, i) => i).filter(i => { const q = p.questions[i]; return !q.acc && pick[i] !== null && pick[i] !== undefined && !String(why[i] || '').trim(); });
      if(noWhy.length){
        noWhy.forEach(i => { const w = list.querySelector(`.lwhy[data-i="${i}"]`); if(w) w.classList.add('miss'); });
        $('lqScore').textContent = `🔑 ${noWhy.length} question${noWhy.length > 1 ? 's need' : ' needs'} the key information – write what you heard under your answer.`;
        go(noWhy[0]); return;
      }
      tries++; let right = 0;
      list.querySelectorAll('.lqi').forEach(li => {
        const i = +li.dataset.i, q = p.questions[i], ok = q.acc ? gapOk(q, pick[i]) : pick[i] === q.a; if(ok) right++;
        const none = pick[i] === null || pick[i] === undefined || (q.acc && !nrm(pick[i]));
        // Missed questions never show the right answer: students listen again and retry as many times as they like.
        li.classList.toggle('ok', ok); li.classList.toggle('no', !ok);
        const w = li.querySelector('.mwhy'); w.hidden = false;
        w.innerHTML = ok ? '<span style="color:var(--green)">✓ Correct: <b>' + esc(q.acc ? pick[i] : optText(q, q.a)) + '</b></span>' + (q.why ? ' – ' + esc(q.acc ? q.why : q.why.replace(/^[A-H]\.?\s+(?:[a-z][\w ’'-]*\.\s+)?(?=[A-Z"])/, '')) : '')
          : '<span style="color:var(--coral)">✗ ' + (none ? 'Not answered' : 'Not quite') + ' – listen again and try once more.</span>';
      });
      const total = p.questions.length;
      $('lqScore').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : ' – listen again and change the red ones');
      if(ctx){
        const answers = p.questions.map((q,i) => { const ok = q.acc ? gapOk(q, pick[i]) : pick[i] === q.a;
          return {q: q.n || i+1, s: Array.isArray(q.q) ? q.q.join(' ').replace(/\{\d+\}/, '___') : q.q, a: q.acc ? (pick[i] || '') : (pick[i] == null ? '' : optText(q, pick[i])), ok, c: q.acc ? q.acc.join(' / ') : optText(q, q.a), ...(q.acc ? {} : {k: why[i] || ''})}; });
        ctx.check(right, total, answers, tries); return;
      }
      const answers = p.questions.map((q,i) => ({q: q.n || i+1, s: q.q, a: pick[i] === null ? '' : LET[pick[i]] + ' ' + q.opts[pick[i]], ok: pick[i] === q.a, c: LET[q.a] + ' ' + q.opts[q.a], k: why[i] || ''}));
      window.Assign && Assign.report('listening:' + p.id, right, total, answers);
    };
    $('lqReset').onclick = () => { pick.fill(null); why.fill(''); tries = 0; list.querySelectorAll('.lwhy').forEach(w => { w.value = ''; w.classList.remove('miss'); }); $('lqScore').textContent = '';
      list.querySelectorAll('.lqi').forEach(li => { li.classList.remove('ok','no'); li.querySelector('.mwhy').hidden = true; li.querySelectorAll('.lopt').forEach(o => o.setAttribute('aria-pressed', false)); const g = li.querySelector('.lgapin'); if(g) g.value = ''; });
      ctx && ctx.reset(); };
    window.scrollTo(0, root.getBoundingClientRect().top + window.scrollY - 10);
    // ----- question box: fits the screen and scrolls; jump buttons and ▲ ▼ -----
    const box = $('lqBox'), items = [...list.querySelectorAll('.lqi')];
    const wide = () => window.innerWidth > 860;
    const fit = () => {
      if(!box.isConnected) return window.removeEventListener('resize', fitAll);
      if(!wide()){ box.style.maxHeight = ''; return; }
      const rootTop = root.getBoundingClientRect().top + window.scrollY - 10;
      const boxTop = box.getBoundingClientRect().top + window.scrollY - rootTop;
      const below = box.parentElement.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom;
      box.style.maxHeight = Math.max(280, Math.min(600, window.innerHeight - boxTop - below - 16)) + 'px';   // never taller than 600px, so the questions always scroll
    };
    // our own scrollbar on the right (always visible – Mac and some browsers hide the normal one)
    const rail = root.querySelector('.lqrail'), thumb = rail.querySelector('.lqthumb');
    const bar = () => {
      const max = box.scrollHeight - box.clientHeight, H = rail.clientHeight;
      rail.hidden = !wide(); if(rail.hidden) return;
      const h = max <= 1 ? H : Math.max(40, H * box.clientHeight / box.scrollHeight);
      thumb.style.height = h + 'px'; thumb.style.top = (max <= 1 ? 0 : (H - h) * box.scrollTop / max) + 'px';
    };
    box.addEventListener('scroll', bar, {passive: true});
    rail.addEventListener('pointerdown', e => {
      e.preventDefault(); const H = rail.clientHeight, h = thumb.offsetHeight, max = box.scrollHeight - box.clientHeight;
      const r = rail.getBoundingClientRect(), onThumb = e.target === thumb;
      const grab = onThumb ? e.clientY - thumb.getBoundingClientRect().top : h / 2;
      const to = y => { box.style.scrollBehavior = 'auto'; box.scrollTop = (y - r.top - grab) / Math.max(1, H - h) * max; };
      if(!onThumb) to(e.clientY);
      rail.classList.add('drag'); rail.setPointerCapture && rail.setPointerCapture(e.pointerId);
      const mv = ev => to(ev.clientY);
      const upf = () => { rail.classList.remove('drag'); box.style.scrollBehavior = ''; rail.removeEventListener('pointermove', mv); rail.removeEventListener('pointerup', upf); rail.removeEventListener('pointercancel', upf); };
      rail.addEventListener('pointermove', mv); rail.addEventListener('pointerup', upf); rail.addEventListener('pointercancel', upf);
    });
    const fitAll = () => { fit(); bar(); };
    fitAll(); window.addEventListener('resize', fitAll);
    if(window.ResizeObserver) new ResizeObserver(bar).observe(box.querySelector('.lq'));
    const current = () => {
      if(wide()){ const t = box.getBoundingClientRect().top; const k = items.findIndex(li => li.getBoundingClientRect().bottom > t + 30); return k < 0 ? items.length - 1 : k; }
      const pl = root.querySelector('.lplayer').getBoundingClientRect().bottom; const k = items.findIndex(li => li.getBoundingClientRect().bottom > pl + 30); return k < 0 ? items.length - 1 : k;
    };
    let last = null, lastT = 0;
    const onScroll = () => { if(Date.now() - lastT > 900) last = null; };
    box.addEventListener('scroll', onScroll); window.addEventListener('scroll', onScroll, {passive: true});
    const go = i => {
      i = Math.max(0, Math.min(items.length - 1, i)); const li = items[i]; last = i; lastT = Date.now();
      if(wide()) box.scrollTo({top: li.offsetTop - box.querySelector('.lq').offsetTop, behavior: 'smooth'});
      else { const pl = root.querySelector('.lplayer').getBoundingClientRect().height; window.scrollTo({top: li.getBoundingClientRect().top + window.scrollY - pl - 8, behavior: 'smooth'}); }
      root.querySelectorAll('.lqjump').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    };
    root.querySelector('.lqnav').onclick = e => { const b = e.target.closest('.lqjump'); if(b) go(+b.dataset.i); };
    $('lqUp').onclick = () => go((last ?? current()) - 1);
    $('lqDown').onclick = () => go((last ?? current()) + 1);
  }

  // ---------- KET full tests (folder "New KET Listening tests") ----------
  let curTest = null; const cache = {};
  function open(p){ if(!p) return; if(p.file) showTest(p, 0); else showPractice(p); }
  // loads the test's questions once; false = could not be loaded, or the student opened something else meanwhile
  async function loadTest(p){
    curTest = p;
    if(cache[p.id]) return true;
    root.innerHTML = `<div class="gtop"><button type="button" class="btn ghost sm gback" data-f="${esc(p.folder)}">← ${esc(p.folder)}</button><h2 class="colh" style="margin:0">🎧 ${esc(p.title)}</h2></div><p class="note">Loading the test…</p>`;
    try{ const r = await fetch(p.file); if(!r.ok) throw new Error('HTTP ' + r.status); cache[p.id] = await r.json(); }
    catch(e){ root.querySelector('.note').textContent = '⚠ The test could not be loaded (' + e.message + '). Check the internet and try again.'; return false; }
    return curTest === p;
  }
  const stKey = p => 'ket_state_v1_' + p.id;
  function readSt(p){ let st; try{ st = JSON.parse(localStorage.getItem(stKey(p)) || 'null'); }catch(e){}
    st = st || {}; ['picks', 'scores', 'tries', 'answers', 'whys', 'dict'].forEach(k => { st[k] = st[k] || {}; }); return st; }
  const partTabs = (T, st) => T.parts.map((x, k) => 'Part ' + x.n + (st.scores[k] != null ? ` ✓${st.scores[k]}/${x.questions.length}` : ''));
  async function showTest(p, part, toDict){
    if(audio){ audio.pause(); audio = null; }
    window.ListenVocab && ListenVocab.stop();
    if(!(await loadTest(p))) return;
    const T = cache[p.id], KEY = stKey(p), st = readSt(p);
    const saveSt = () => { try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} };
    const P = T.parts[part];
    const qs = P.questions.map(q => P.bank ? {...q, opts: P.bank} : q);
    st.picks[part] = st.picks[part] || qs.map(() => null);
    st.whys[part] = st.whys[part] || qs.map(() => '');
    const intro = [P.instr, P.intro].filter(Boolean).join(' ');
    const prac = {id: p.id + '-p' + P.n, title: p.title + ' · Part ' + P.n, audio: P.audio, bank: P.bank, heading: P.title || '',
      example: P.example ? P.example + (P.bankTitle ? '' : '') : '', instructions: intro + ' You will hear it twice.', questions: qs};
    const extraId = 'kExtra';
    // ✍️ dictation of this part (listen-dictation.js): opens with the answers; the full audioscript opens after the dictation is checked
    const D = window.ListenDictation && P.dictation, dst = D && (st.dict[part] = st.dict[part] || {});
    const report = () => { const all = T.parts.flatMap((x, k) => (st.dict[k] || {}).answers || []);
      window.Assign && Assign.report('ldict:' + p.id, all.filter(a => a.ok).length, T.parts.reduce((n, x) => n + (x.dictation || []).length, 0), all); };
    const unlocked = () => (st.tries[part] || 0) >= 2 || st.scores[part] === qs.length || window.TEACHER_PREVIEW;
    const drawExtra = () => {
      const box = root.querySelector('#' + extraId); if(!box) return;
      const key = `<ol class="kkey">${qs.map(q => `<li value="${q.n}"><b>${esc(q.acc ? q.acc.join(' / ') : optText(q, q.a))}</b>${q.why ? ' – ' + esc(q.acc ? q.why : q.why.replace(/^[A-H]\.?\s+(?:[a-z][\w ’'-]*\.\s+)?(?=[A-Z"])/, '')) : ''}</li>`).join('')}</ol>`;
      if(!unlocked()){ box.innerHTML = `<p class="note klock">🔒 The answers${D ? ', the ✍️ listening dictation' : ''} and the audioscript open after you press ✔ Check twice (or get everything right).</p>`; return; }
      box.innerHTML = `${window.TEACHER_PREVIEW ? '<p class="note">👩‍🏫 Teacher view: the answer key and audioscript are always open.</p>' : ''}
        <details class="kdet"><summary>🔑 Answers and explanations – Part ${P.n}</summary>${key}</details>
        <div id="kDict"></div><div id="kScript"></div>`;
      const script = () => { root.querySelector('#kScript').innerHTML = !D || dst.done || dst.seen || window.TEACHER_PREVIEW ? `<details class="kdet"><summary>📜 Audioscript – Part ${P.n}</summary><div class="kscript">${P.script}</div></details>` : '<p class="note klock">🔒 The full audioscript opens after you check the dictation.</p>'; };
      script();
      if(D) ListenDictation.draw(root.querySelector('#kDict'), {test: p.title, part: P.n, script: P.script, items: D, st: dst, save: saveSt, report, opened: script, play: playClip, stop: stopClip});
    };
    const tabs = partTabs(T, st);
    showPractice(prac, {folder: p.folder, part, parts: tabs, picks: st.picks[part], whys: st.whys[part], tries: st.tries[part] || 0, extra: extraId,
      save: saveSt,
      reset: () => { delete st.tries[part]; saveSt(); drawExtra(); },
      check: (right, total, answers, tries) => {
        st.scores[part] = right; st.tries[part] = tries; st.answers[part] = answers; saveSt();
        const t = root.querySelector(`.kpart[data-k="${part}"]`); if(t) t.textContent = 'Part ' + P.n + ` ✓${right}/${total}`;
        drawExtra();
        // the whole test is one homework item: score = all parts checked so far, out of 25
        const all = T.parts.flatMap((x, k) => st.answers[k] || []), sum = Object.values(st.scores).reduce((a, b) => a + b, 0);
        const sc = root.querySelector('#lqScore'), done = Object.keys(st.scores).length;
        if(sc) sc.textContent += ` · Test so far: ${sum}/25${done < T.parts.length ? ` (${done} of ${T.parts.length} parts checked)` : ''}`;
        window.Assign && Assign.report('listening:' + p.id, sum, 25, all);
      }});
    drawExtra();
    try{ history.replaceState(null, '', '#listening/' + p.id); }catch(e){}
    if(toDict){ const d = root.querySelector('.ldict'); if(d) d.scrollIntoView({block: 'start'}); }
  }

  showList();
  // deep link #listening/<practice id>; stop the audio when leaving the part
  document.addEventListener('partchange', e => {
    const path = (e.detail && e.detail.path) || [];
    if(path[0] !== 'listening'){ if(audio) audio.pause(); window.ListenVocab && ListenVocab.stop(); return; }
    if(path[1]){ const p = L.find(x => x.id === path[1]); if(p) path[2] === 'vocab' ? showVocab(p) : path[2] === 'dictation' ? openDictation(p) : open(p); }
  });
})();
