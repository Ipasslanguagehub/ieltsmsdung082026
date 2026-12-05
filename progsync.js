// ProgSync – keeps a student's progress the same on every phone, browser and computer.
// What it keeps: Pronunciation items passed ("pron:<sound>:<n>"), Lesson 2 speaking questions done ("l2sp:<n>")
// and the student's newest Lesson 2 speaking answers ("l2ans:<n>", for the band score).
// (The word bank is kept by WordSync; assignment scores come from the Google Sheet.)
// Saved in this browser AND in the Google Sheet, tab "Word banks", as a second row for the student
// with the class "<class> (progress)" – through the same Worker route (/words), so nothing new has to be deployed.
(function(){
  if (window.ProgSync) return;
  const URL_ = ((window.ROLL_SPEAK_CONFIG && window.ROLL_SPEAK_CONFIG.aiUrl) || 'https://ielts082026.dothithanhdung.workers.dev').replace(/\/+$/, '') + '/words';
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const parse = (s, d) => { try { return JSON.parse(s) ?? d; } catch (e) { return d; } };
  const student = () => { const s = parse(get('rs_student'), null); return s && s.name && s.cls ? s : null; };
  const id = st => (String(st.name).trim().replace(/\s+/g, ' ') + '|' + String(st.cls).trim()).toLowerCase();
  const KEY = st => 'rs_prog_' + id(st);
  const SHEET_CLS = st => String(st.cls).trim() + ' (progress)';

  // data = {id: [1 or 0, time changed, optional saved value]} – the newest change of each item wins
  function merge(a, b){
    const out = {...a};
    for (const k in b || {}) if (!out[k] || (b[k][1] || 0) > (out[k][1] || 0)) out[k] = b[k];
    return out;
  }
  function read(){
    const st = student(); if (!st) return {};
    const d = parse(get(KEY(st)), {});
    // first time on this browser: bring in progress saved before ProgSync existed (it was not per student)
    if (!get(KEY(st) + '_old')) {
      set(KEY(st) + '_old', '1');
      const old = {};
      const pron = parse(get('pron_done_v1'), {});
      for (const s in pron) for (const n in pron[s]) old['pron:' + s + ':' + n] = [1, 1];
      for (const n of parse(get('l2_done'), [])) old['l2sp:' + n] = [1, 1];
      const m = merge(old, d); set(KEY(st), JSON.stringify(m)); schedule(800); return m;
    }
    return d;
  }
  const has = k => { const v = read()[k]; return !!(v && v[0]); };
  // all item ids that start with prefix and are done, e.g. list('pron:θ:') → ['pron:θ:0', ...]
  const list = prefix => Object.entries(read()).filter(([k, v]) => k.startsWith(prefix) && v[0]).map(([k]) => k);
  function mark(k, on = true){
    const st = student(); if (!st) return;
    const d = read(); if (d[k] && !!d[k][0] === !!on) return;
    d[k] = [on ? 1 : 0, Date.now()]; set(KEY(st), JSON.stringify(d)); schedule(1500);
  }

  // an item with a value (e.g. an answer text): ProgSync.put('l2ans:0', {a, secs}, time) / ProgSync.get('l2ans:0')
  const value = k => { const v = read()[k]; return v && v[0] ? v[2] : undefined; };
  function put(k, val, t){
    const st = student(); if (!st) return;
    const d = read(), when = t || Date.now();
    if (d[k] && (d[k][1] || 0) >= when) return;   // already have this or a newer one
    d[k] = [1, when, val]; set(KEY(st), JSON.stringify(d)); schedule(1500);
  }

  async function call(body){
    const r = await fetch(URL_, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
    const j = await r.json().catch(() => ({}));
    if (!j.ok) throw new Error(j.error || ('HTTP ' + r.status));
    return j;
  }
  const listeners = [];
  let timer = null, running = null, again = false, lastWho = null;
  async function sync(){
    const st = student(); if (!st) return;
    if (running) { again = true; return running; }
    const who = id(st), switched = lastWho !== null && who !== lastWho; lastWho = who;
    running = (async () => {
      if (switched) listeners.forEach(f => { try { f(); } catch (e) {} });   // another student signed in on this device
      try {
        const remote = parse((await call({action: 'get', name: st.name, cls: SHEET_CLS(st)})).data, {}) || {};
        const local = read(), merged = merge(local, remote.items || {});
        const changedHere = JSON.stringify(merged) !== JSON.stringify(local);
        set(KEY(st), JSON.stringify(merged));
        if (JSON.stringify(merged) !== JSON.stringify(remote.items || {}))
          await call({action: 'put', name: st.name, cls: SHEET_CLS(st), data: JSON.stringify({v: 1, items: merged}),
                      count: Object.values(merged).filter(v => v[0]).length});
        if (changedHere) listeners.forEach(f => { try { f(); } catch (e) {} });
      } catch (e) { /* offline: try again later */ }
    })();
    try { await running; } finally { running = null; if (again) { again = false; schedule(200); } }
  }
  function schedule(ms){ clearTimeout(timer); timer = setTimeout(sync, ms || 0); }
  // onChanged: progress arrived from another device – redraw
  const watch = f => listeners.push(f);

  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') schedule(300); });
  window.addEventListener('online', () => schedule(300));
  window.ProgSync = {has, list, mark, get: value, put, sync, schedule, watch};
  setTimeout(sync, 600);
})();
