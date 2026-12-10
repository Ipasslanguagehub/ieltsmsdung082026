// Roll & Speak – saves student work into this Google Sheet (one tab per topic).
// Paste this into the sheet: Extensions → Apps Script. See README.md, "Saving student work".

const SECRET = 'CHANGE-ME-to-your-password'; // ← keep YOUR password here (the same one as SHEET_SECRET in Cloudflare)
const TEACHER_PASSWORD = 'CHANGE-ME-teacher'; // ← the password YOU type on the teacher page (assignments + reports). Keep it secret.

const HEADERS = ['Date & time', 'Name', 'Class', 'Question group', 'Question', 'Times listened', 'Used hint',
  'Thinking time (s)', 'Speaking time (s)', 'Time limit (s)', 'Words', 'Student answer', 'Upgraded answer', 'ID'];
const COL_ANSWER = 12, COL_UPGRADED = 13, COL_ID = 14;

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad data' }); }
  // which sheet answered (helps the teacher find a wrong SHEET_URL); never says anything about the password itself
  const sheetName = (() => { try { return SpreadsheetApp.getActiveSpreadsheet().getName(); } catch (err) { return '?'; } })();
  if (/^CHANGE-ME/.test(SECRET)) return out({ ok: false, error: 'wrong secret', why: 'line 4 (SECRET) in Apps Script still says CHANGE-ME', sheet: sheetName, version: 7 });
  if (!d || String(d.secret || '').trim() !== SECRET.trim()) return out({ ok: false, error: 'wrong secret', why: 'SECRET (line 4) is not the same as SHEET_SECRET in Cloudflare', sheet: sheetName, version: 7 });
  if (d.type === 'gemini') return gemini(d);
  if (/^acc_/.test(d.type || '')) return accounts(d);
  if (/^(asg_|res_|voice_)/.test(d.type || '')) return classroom(d);

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (d.type === 'words_get' || d.type === 'words_put') return words(ss, d);
    const tabName = safe(d.topic || 'Other').replace(/[\[\]\*\?\/\\:]/g, ' ').slice(0, 90) || 'Other';
    let sh = ss.getSheetByName(tabName);
    if (!sh) {
      sh = ss.insertSheet(tabName);
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#ffe08a');
      sh.setColumnWidth(5, 320); sh.setColumnWidth(COL_ANSWER, 360); sh.setColumnWidth(COL_UPGRADED, 360);
    }

    if (d.type === 'upgrade') {
      // Find this attempt (search the newest rows first) and add the upgraded answer.
      const last = sh.getLastRow();
      const from = Math.max(2, last - 499);
      if (last >= 2) {
        const ids = sh.getRange(from, COL_ID, last - from + 1, 1).getValues();
        for (let i = ids.length - 1; i >= 0; i--) {
          if (ids[i][0] === d.id) {
            const r = from + i;
            if (d.answer) sh.getRange(r, COL_ANSWER).setValue(safe(d.answer));
            sh.getRange(r, COL_UPGRADED).setValue(safe(d.upgraded));
            return out({ ok: true });
          }
        }
      }
      return out({ ok: false, error: 'attempt not found' });
    }

    sh.appendRow([new Date(), safe(d.name), txt(d.cls), safe(d.group), safe(d.question),
      +d.listens || 0, safe(d.hint), +d.thinkSecs || 0, +d.speakSecs || 0, +d.limitSecs || 0,
      +d.words || 0, safe(d.answer), '', safe(d.id)]);
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// "My words" banks: one row per student (name + class) in the tab "Word banks".
// The words are stored as text in the Data columns (split into pieces because a cell holds max 50,000 characters).
const WB_TAB = 'Word banks', WB_HEAD = ['Student key', 'Name', 'Class', 'Words', 'Last updated'], WB_PIECE = 45000, WB_PIECES = 9;
function words(ss, d) {
  let sh = ss.getSheetByName(WB_TAB);
  if (!sh) {
    sh = ss.insertSheet(WB_TAB);
    const head = WB_HEAD.concat(Array.from({ length: WB_PIECES }, (_, i) => 'Data ' + (i + 1) + ' (do not edit)'));
    sh.appendRow(head); sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#ffe08a');
  }
  const key = String(d.key || '').toLowerCase();
  if (!key) return out({ ok: false, error: 'no student' });
  const last = sh.getLastRow();
  let row = -1;
  if (last >= 2) {
    const keys = sh.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < keys.length; i++) if (String(keys[i][0]).toLowerCase() === key) { row = i + 2; break; }
  }
  if (d.type === 'words_get') {
    if (row < 0) return out({ ok: true, data: '' });
    const parts = sh.getRange(row, WB_HEAD.length + 1, 1, WB_PIECES).getValues()[0];
    return out({ ok: true, data: parts.join('') });
  }
  const data = String(d.data || '');
  if (data.length > WB_PIECE * WB_PIECES) return out({ ok: false, error: 'word bank too big' });
  const parts = Array.from({ length: WB_PIECES }, (_, i) => data.slice(i * WB_PIECE, (i + 1) * WB_PIECE));
  const values = [["'" + key, txt(d.name), txt(d.cls), +d.count || 0, new Date()].concat(parts.map(p => p ? "'" + p : ''))];
  if (row < 0) row = sh.getLastRow() + 1;
  sh.getRange(row, 1, 1, values[0].length).setValues(values);
  return out({ ok: true });
}

// AI relay: Google sometimes refuses Gemini requests that come from Cloudflare ("User location is not supported").
// The Worker then sends the request here, and this script (running on Google's servers) passes it to Gemini.
function gemini(d) {
  const url = String(d.url || '');
  if (!/^https:\/\/generativelanguage\.googleapis\.com\//.test(url)) return out({ ok: false, error: 'bad url' });
  try {
    const r = UrlFetchApp.fetch(url, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-goog-api-key': String(d.key || '') }, payload: String(d.body || ''),
    });
    return out({ ok: true, status: r.getResponseCode(), text: r.getContentText() });
  } catch (err) {   // usually: the script is not yet allowed to connect to other websites
    return out({ ok: false, error: 'the sheet script could not reach Gemini: ' + err.message,
      fix: 'Open the sheet > Extensions > Apps Script. At the top choose the function authorizeAI, press Run and Allow. Then Deploy > Manage deployments > Edit > Version: New version > Deploy.' });
  }
}
// Run this once in Apps Script (choose "authorizeAI" at the top, then ▶ Run, then Allow) so the script may pass AI requests to Gemini.
function authorizeAI() { UrlFetchApp.fetch('https://generativelanguage.googleapis.com/', { muteHttpExceptions: true }); }

// ================= Assignments & results (teacher page + students) =================
// Tabs: "Assignments" (one row per assignment) and "Results" (one row per student result).
const ASG_HEAD = ['ID', 'Title', 'Class', 'Items (do not edit)', 'Start', 'Deadline', 'Note', 'Created'];
const RES_HEAD = ['Date & time', 'Name', 'Class', 'Exercise ID', 'Exercise', 'Score', 'Out of', 'Answers (for the teacher page)'];
function tab(ss, name, head) {
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#ffe08a'); }
  else if (sh.getLastColumn() < head.length) sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#ffe08a');   // older tab: add new headings
  return sh;
}
function rows(sh) { const n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, sh.getLastColumn()).getValues(); }
const iso = v => v instanceof Date ? v.toISOString() : String(v || '');
const normCls = c => String(c == null ? '' : c).trim().toLowerCase().replace(/^0+(?=\d)/, '');
const key = (n, c) => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ') + '|' + normCls(c);
// Write as plain text, so Google Sheets doesn't turn "082026" into 82026 or "04.12.2026" into a date.
const txt = v => "'" + String(v == null ? '' : v);
function readAsg(ss) {
  return rows(tab(ss, 'Assignments', ASG_HEAD)).filter(r => r[0]).map(r => ({
    id: String(r[0]), title: r[1] instanceof Date ? Utilities.formatDate(r[1], Session.getScriptTimeZone(), 'dd.MM.yyyy') : String(r[1]),
    cls: typeof r[2] === 'number' ? String(r[2]).padStart(6, '0') : String(r[2]), items: (() => { try { return JSON.parse(r[3]); } catch (e) { return []; } })(),
    start: iso(r[4]), due: iso(r[5]), note: String(r[6] || ''), created: iso(r[7]) }));
}
// Teacher feedback (version 11), tab "Feedback". Kind: student = to one student; class = to the whole class;
// redo = "RECORD AGAIN" (the teacher asks for a new recording; Level holds the page link); plan = the teacher's own notes (students never see these).
const FB_HEAD = ['ID', 'Date & time', 'Class', 'Student', 'About', 'Level', 'Feedback', 'To improve', 'Kind', 'Read by student', 'Areas to work on'];
const unq = v => String(v == null ? '' : v).replace(/^'/, '');
function readFb(ss) {
  return rows(tab(ss, 'Feedback', FB_HEAD)).filter(r => r[0]).map(r => ({ id: unq(r[0]), t: iso(r[1]), cls: unq(r[2]), name: unq(r[3]), about: unq(r[4]), level: unq(r[5]),
    good: unq(r[6]), improve: unq(r[7]), kind: unq(r[8]) || 'student', read: iso(r[9]), areas: unq(r[10]) ? unq(r[10]).split(', ') : [] }));
}
// Syllabus (version 13), tab "Syllabus": the teacher's notes on what each lesson teaches. Teacher page only – students never see it.
const SYL_HEAD = ['ID', 'Class', 'Lesson', 'Date', 'Contents', 'Notes', 'Last changed'];
function readSyl(ss) {
  return rows(tab(ss, 'Syllabus', SYL_HEAD)).filter(r => r[0]).map(r => ({ id: unq(r[0]), cls: unq(r[1]), lesson: unq(r[2]),
    date: r[3] instanceof Date ? Utilities.formatDate(r[3], Session.getScriptTimeZone(), 'yyyy-MM-dd') : unq(r[3]), contents: unq(r[4]), notes: unq(r[5]), changed: iso(r[6]) }));
}
// Students' work is saved whether or not it was assigned (DD, 2026-12-10). Practice done before the teacher assigns it
// counts for that assignment: "speak:p1:hometown" (practice) matches the assigned "speak:p1:hometown~0.2" (chosen questions).
const baseId = x => String(x).replace(/^'/, '').split('~')[0];
function itemFor(items, x) { x = String(x).replace(/^'/, ''); if (items.has(x)) return x; const b = baseId(x); for (const i of items) if (baseId(i) === b) return i; return ''; }
function classroom(d) {
  const teacher = ['asg_save', 'asg_delete', 'asg_report', 'asg_all', 'voice_get'].includes(d.type);
  if (teacher && (/^CHANGE-ME/.test(TEACHER_PASSWORD) || String(d.tpass || '') !== TEACHER_PASSWORD))
    return out({ ok: false, error: /^CHANGE-ME/.test(TEACHER_PASSWORD) ? 'Set TEACHER_PASSWORD in Apps Script first' : 'wrong teacher password' });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (d.type === 'asg_all') return out({ ok: true, version: 13, assignments: readAsg(ss), feedback: readFb(ss), syllabus: readSyl(ss) });
    if (d.type === 'asg_save' && d.syl) {   // teacher: add or change one syllabus row (version 13, tab "Syllabus")
      const y = d.syl, sh = tab(ss, 'Syllabus', SYL_HEAD), id = String(y.id || ('S' + Date.now().toString(36)));
      const list = rows(sh), i = list.findIndex(r => unq(r[0]) === id);
      const row = [txt(id), txt(y.cls), txt(String(y.lesson || '').slice(0, 200)), txt(String(y.date || '').slice(0, 10)), txt(String(y.contents || '').slice(0, 20000)), txt(String(y.notes || '').slice(0, 20000)), new Date()];
      if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
      return out({ ok: true, id, version: 13 });
    }
    if (d.type === 'asg_delete' && d.syl) {
      const sh = tab(ss, 'Syllabus', SYL_HEAD), i = rows(sh).findIndex(r => unq(r[0]) === String(d.id));
      if (i >= 0) sh.deleteRow(i + 2);
      return out({ ok: true, version: 13 });
    }
    if (d.type === 'asg_save' && d.aifb) {   // teacher: keep the AI feedback of one recording (so each recording is analysed only once)
      const sh = tab(ss, 'Recordings', VOICE_HEAD), list = rows(sh), i = list.findIndex(r => unq(r[7]) === String(d.id));
      if (i < 0) return out({ ok: false, error: 'recording not found' });
      sh.getRange(i + 2, 10).setValue(txt(JSON.stringify(d.aifb).slice(0, 45000)));
      return out({ ok: true, id: String(d.id), version: 11 });
    }
    if (d.type === 'asg_save' && d.fb) {   // teacher: add or change one feedback
      const f = d.fb, sh = tab(ss, 'Feedback', FB_HEAD), id = f.id || ('F' + Date.now().toString(36));
      const list = rows(sh), i = list.findIndex(r => unq(r[0]) === id);
      const row = [txt(id), i >= 0 ? list[i][1] : new Date(), txt(f.cls), txt(f.name), txt(f.about), txt(f.level), txt(String(f.good || '').slice(0, 3000)), txt(String(f.improve || '').slice(0, 3000)), txt(f.kind || 'student'), i >= 0 ? list[i][9] : '', txt((Array.isArray(f.areas) ? f.areas : []).join(', '))];
      if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
      return out({ ok: true, id, version: 11 });
    }
    if (d.type === 'asg_delete' && d.fb) {
      const sh = tab(ss, 'Feedback', FB_HEAD), i = rows(sh).findIndex(r => unq(r[0]) === String(d.id));
      if (i >= 0) sh.deleteRow(i + 2);
      return out({ ok: true });
    }
    if (d.type === 'asg_list' && d.feedback) {   // student: feedback for me + messages to my class (and mark the ones I have opened as read)
      const me = key(d.name, d.cls), cls = normCls(d.cls), sh = tab(ss, 'Feedback', FB_HEAD);
      const read = new Set(Array.isArray(d.readIds) ? d.readIds.map(String) : []);
      if (read.size) rows(sh).forEach((r, k) => { if (read.has(unq(r[0])) && key(unq(r[3]), unq(r[2])) === me && !r[9]) sh.getRange(k + 2, 10).setValue(new Date()); });
      const feedback = readFb(ss).filter(f => normCls(f.cls) === cls && f.kind !== 'plan' && (f.kind === 'class' || key(f.name, f.cls) === me));
      return out({ ok: true, version: 11, assignments: [], results: [], feedback });
    }
    if (d.type === 'asg_save') {
      const a = d.assignment || {}, sh = tab(ss, 'Assignments', ASG_HEAD);
      const id = a.id || ('A' + Date.now().toString(36));
      const row = [id, txt(a.title), txt(a.cls), txt(JSON.stringify(a.items || [])), a.start ? new Date(a.start) : new Date(), a.due ? new Date(a.due) : '', txt(a.note), new Date()];
      const list = rows(sh); const i = list.findIndex(r => String(r[0]) === id);
      if (i >= 0) { row[7] = list[i][7]; sh.getRange(i + 2, 1, 1, row.length).setValues([row]); } else sh.appendRow(row);
      return out({ ok: true, id });
    }
    if (d.type === 'asg_delete') {
      const sh = tab(ss, 'Assignments', ASG_HEAD), list = rows(sh), i = list.findIndex(r => String(r[0]) === String(d.id));
      if (i >= 0) sh.deleteRow(i + 2);
      return out({ ok: true });
    }
    if (d.type === 'asg_list') {   // student: current assignments of the class + this student's results
      const now = Date.now(), cls = normCls(d.cls);
      const list = readAsg(ss).filter(a => normCls(a.cls) === cls && new Date(a.start).getTime() <= now);
      const ids = new Set(list.flatMap(a => a.items)), me = key(d.name, d.cls);
      const res = rows(tab(ss, 'Results', RES_HEAD)).filter(r => key(r[1], r[2]) === me && itemFor(ids, r[3]))
        .map(r => ({ t: iso(r[0]), item: itemFor(ids, r[3]), score: +r[5], total: +r[6] }));
      return out({ ok: true, assignments: list, results: res, now: new Date().toISOString() });
    }
    if (d.type === 'res_add') {
      const ans = Array.isArray(d.answers) ? JSON.stringify(d.answers).slice(0, 45000) : '';
      tab(ss, 'Results', RES_HEAD).appendRow([new Date(), txt(d.name), txt(d.cls), txt(d.item), txt(d.label), +d.score || 0, +d.total || 0, ans ? txt(ans) : '']);
      return out({ ok: true });
    }
    if (d.type === 'voice_add') {   // student: one recording → a file in the teacher's Google Drive + a row in "Recordings"
      const bytes = Utilities.base64Decode(String(d.data || ''));
      if (!bytes.length || bytes.length > 3000000) return out({ ok: false, error: 'recording too big or empty' });
      const mime = /^audio\/[a-z0-9.+-]+$/i.test(d.mime || '') ? d.mime : 'audio/webm';
      const ext = /mp4|m4a|aac/.test(mime) ? 'm4a' : /ogg/.test(mime) ? 'ogg' : /mpeg|mp3/.test(mime) ? 'mp3' : 'webm';
      const who = String(d.name || '').trim().replace(/\s+/g, ' ').slice(0, 60) || 'Unknown';
      const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH.mm.ss');
      const file = studentFolder(who + ' (' + normCls(d.cls) + ')').createFile(Utilities.newBlob(bytes, mime, `${stamp} ${String(d.item).replace(':', ' ')} q${String(d.q).slice(0, 30)}.${ext}`));
      tab(ss, 'Recordings', VOICE_HEAD).appendRow([new Date(), txt(who), txt(d.cls), txt(d.item), txt(d.q), txt(String(d.text || '').slice(0, 400)), txt(String(d.heard || '').slice(0, 2000)), txt(file.getId()), file.getUrl()]);
      return out({ ok: true });
    }
    if (d.type === 'voice_get') {   // teacher: play one recording
      const b = DriveApp.getFileById(String(d.id)).getBlob();
      return out({ ok: true, mime: b.getContentType() || 'audio/webm', data: Utilities.base64Encode(b.getBytes()) });
    }
    if (d.type === 'asg_report') {   // teacher: everything needed for one assignment's report
      // "ALL:<class>" = everything students of that class did (assigned or not), as one big report
      const all = /^ALL:/.test(String(d.id)) ? normCls(String(d.id).slice(4)) : '';
      const a = all ? { id: String(d.id), title: 'All practice', cls: String(d.id).slice(4), items: (() => { const m = {};
          [tab(ss, 'Results', RES_HEAD), tab(ss, 'Recordings', VOICE_HEAD)].forEach(sh => rows(sh).forEach(r => { if (normCls(r[2]) === all && !/^task:/.test(String(r[3]))) m[baseId(r[3])] = 1; }));
          return Object.keys(m).sort(); })(), start: '', due: '', note: '' }
        : readAsg(ss).find(x => x.id === String(d.id)); if (!a) return out({ ok: false, error: 'not found' });
      const items = new Set(a.items), cls = normCls(a.cls);
      const res = rows(tab(ss, 'Results', RES_HEAD)).filter(r => itemFor(items, r[3]) && normCls(r[2]) === cls)
        .map(r => ({ t: iso(r[0]), name: String(r[1]), item: itemFor(items, r[3]), score: +r[5], total: +r[6], answers: (() => { try { return r[7] ? JSON.parse(String(r[7]).replace(/^'/, '')) : null; } catch (e) { return null; } })() }));
      // known students of this class (from word banks and all results), so students who did nothing also appear
      const names = {};
      const wb = ss.getSheetByName(WB_TAB); if (wb) rows(wb).forEach(r => { if (normCls(r[2]) === cls) names[key(r[1], r[2])] = String(r[1]); });
      rows(tab(ss, 'Results', RES_HEAD)).forEach(r => { if (normCls(r[2]) === cls) names[key(r[1], r[2])] = String(r[1]); });
      const latest = {};   // the newest recording for each student + exercise + question
      rows(tab(ss, 'Recordings', VOICE_HEAD)).filter(r => itemFor(items, r[3]) && normCls(r[2]) === cls).forEach(r => {
        const k = key(r[1], r[2]) + '|' + baseId(r[3]) + '|' + r[4]; if (!latest[k] || r[0] > latest[k][0]) latest[k] = r; });
      const voices = Object.values(latest).map(r => ({ t: iso(r[0]), name: String(r[1]), item: itemFor(items, r[3]), q: String(r[4]), text: String(r[5]), heard: String(r[6]), id: String(r[7]),
        ai: (() => { try { return r[9] ? JSON.parse(unq(r[9])) : null; } catch (e) { return null; } })() }));
      const feedback = readFb(ss).filter(f => normCls(f.cls) === cls);
      // Student accounts (tab "Accounts"): the report shows only the students in that list.
      const acc = rows(accTab()).filter(r => String(r[0]).replace(/^'/, '') && normCls(String(r[2]).replace(/^'/, '')) === cls);
      if (acc.length) {
        const keep = {}; acc.forEach(r => { const n = String(r[1]).replace(/^'/, ''); keep[key(n, cls)] = n; });
        const ok = x => key(x.name, cls) in keep;
        return out({ ok: true, version: 12, assignment: a, results: res.filter(ok), students: Object.values(keep), voices: voices.filter(ok), feedback: feedback.filter(f => f.kind !== 'student' && f.kind !== 'redo' || ok(f)) });
      }
      return out({ ok: true, version: 12, assignment: a, results: res, students: Object.values(names), voices, feedback });
    }
    return out({ ok: false, error: 'unknown type' });
  } finally { lock.releaseLock(); }
}

// Recordings are saved in YOUR Google Drive: folder "IELTS 082026 – Student recordings", one folder per student. They are private.
const VOICE_HEAD = ['Date & time', 'Name', 'Class', 'Exercise ID', 'Question', 'Question / text', 'Computer heard', 'File ID (do not edit)', 'Link', 'AI feedback (teacher page)'];
function studentFolder(name) {
  const it = DriveApp.getFoldersByName('IELTS 082026 – Student recordings');
  const root = it.hasNext() ? it.next() : DriveApp.createFolder('IELTS 082026 – Student recordings');
  const sub = root.getFoldersByName(name);
  return sub.hasNext() ? sub.next() : root.createFolder(name);
}
// Run this once in Apps Script (choose "authorizeDrive" at the top, then ▶ Run) so the script may save recordings in your Drive.
function authorizeDrive() { DriveApp.getRootFolder(); }

// Open the Web app link in a browser to check which version is running.
function doGet() {
  const ready = !/^CHANGE-ME/.test(SECRET);
  const tReady = !/^CHANGE-ME/.test(TEACHER_PASSWORD);
  return ContentService.createTextOutput('Roll & Speak sheet script is running (version 13 – word banks + AI relay + assignments + answers + voice recordings + student accounts + teacher feedback + all practice saved + syllabus). Password set: ' + (ready ? 'YES' : 'NO - change the SECRET line') + '. Teacher password set: ' + (tReady ? 'YES' : 'NO - change the TEACHER_PASSWORD line'));
}

// Stops text that starts with = + - @ from being treated as a formula.
function safe(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
// ================= Student accounts (version 10) =================
// Tab "Accounts": one row per student. The teacher adds / removes students and resets passwords on the teacher page.
// Only a fingerprint of each password is kept (never the password). Column "Password": starting = the password the
// teacher gave (the student is asked to choose their own), own = the student chose their own.
const ACC_HEAD = ['Username', 'Full name', 'Class', 'Password fingerprint (do not edit)', 'Changed on', 'Password'];
// The first students, added once to the tab (starting password from the teacher).
const ACC_SEED = [
  ['nguyentoanthang', 'Nguyễn Toàn Thắng', '082026', 'c312f3154598c54bee64938cfeae962b743cbdac41682bbdc7d2a483065b3353'],
  ['nguyenmaiphuong', 'Nguyễn Mai Phương', '082026', '2327398a63e80ca4533d2ffe15f72c49c5f94874cc915b96c51ddc753f0695c3'],
  ['laitheminh', 'Lại Thế Minh', '082026', 'cc1045ac373779704324aacb4acf1df8898eb647d53662f44c803b03698f9f91'],
  ['trangiabao', 'Trần Gia Bảo', '082026', '81a1b1a34bce4869401cd8ca94bff378091177f33b28e609c924b4e05538a326'],
  ['ngonhatminh', 'Ngô Nhật Minh', '082026', 'b2804192fd27413c9f65c8d764806e08e8745e72e11f2184b7035f9de3bf04e1']
];
// The "Accounts" tab (made, with the first students, the first time it is needed).
function accTab() {
  const sh = tab(SpreadsheetApp.getActiveSpreadsheet(), 'Accounts', ACC_HEAD);
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('acc_seeded_v10')) {   // once: add the first students (keeps rows of students who already changed their password)
    const have = rows(sh).map(r => String(r[0]).replace(/^'/, '').toLowerCase());
    ACC_SEED.forEach(a => { if (!have.includes(a[0])) sh.appendRow([txt(a[0]), txt(a[1]), txt(a[2]), txt(a[3]), new Date(), 'starting']); });
    props.setProperty('acc_seeded_v10', '1');
  }
  return sh;
}
function accounts(d) {
  const teacher = ['acc_list', 'acc_add', 'acc_remove', 'acc_reset', 'acc_others', 'acc_purge'].includes(d.type);
  if (teacher && (/^CHANGE-ME/.test(TEACHER_PASSWORD) || String(d.tpass || '') !== TEACHER_PASSWORD))
    return out({ ok: false, error: /^CHANGE-ME/.test(TEACHER_PASSWORD) ? 'Set TEACHER_PASSWORD in Apps Script first' : 'wrong teacher password' });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = accTab();
    const clean = v => String(v == null ? '' : v).replace(/^'/, '');
    const list = rows(sh);
    const find = u => list.findIndex(r => clean(r[0]).toLowerCase() === u);
    // Data of students who are not in the list (old names, removed students): find it, or delete it.
    if (d.type === 'acc_others') {
      const known = new Set(list.map(r => who(r[1], r[2])));
      const found = {};
      studentData().forEach(x => { if (known.has(x.key)) return;
        const f = found[x.key] = found[x.key] || { key: x.key, name: x.name, cls: x.cls, rows: 0, recordings: 0, tabs: [] };
        f.rows++; if (x.tab === 'Recordings') f.recordings++; if (!f.tabs.includes(x.tab)) f.tabs.push(x.tab); });
      return out({ ok: true, v: 10, others: Object.values(found) });
    }
    if (d.type === 'acc_purge') {
      const keys = new Set((d.keys || []).map(String));
      const known = new Set(list.map(r => who(r[1], r[2])));
      if ([...keys].some(k => known.has(k))) return out({ ok: false, error: 'Remove the student from the list first' });
      return out({ ok: true, deleted: purge(keys) });
    }
    const user = String(d.user || '').trim().toLowerCase();
    const hex = /^[0-9a-f]{64}$/.test(String(d.hash || '')) ? String(d.hash) : '';
    if (d.type === 'acc_list') return out({ ok: true, v: 10, students: list.filter(r => clean(r[0])).map(r => ({
      user: clean(r[0]), name: clean(r[1]), cls: clean(r[2]), changed: iso(r[4]), own: clean(r[5]) !== 'starting' })) });
    if (!user) return out({ ok: false, error: 'no user' });
    const i = find(user);
    if (d.type === 'acc_get') return out(i < 0 ? { ok: true, v: 10, found: false }
      : { ok: true, v: 10, found: true, name: clean(list[i][1]), cls: clean(list[i][2]), hash: clean(list[i][3]), isDefault: clean(list[i][5]) === 'starting' });
    if (d.type === 'acc_add') {
      if (!/^[a-z0-9]{2,40}$/.test(user)) return out({ ok: false, error: 'Username: only letters a-z and numbers, no spaces' });
      if (i >= 0) return out({ ok: false, error: 'This username is already used' });
      const name = String(d.name || '').trim().slice(0, 80);
      if (!name) return out({ ok: false, error: 'Please type the full name' });
      if (!hex) return out({ ok: false, error: 'bad password' });
      sh.appendRow([txt(user), txt(name), txt(String(d.cls || '082026').trim()), txt(hex), new Date(), 'starting']);
      return out({ ok: true });
    }
    if (i < 0) return out({ ok: false, error: 'no such user' });
    if (d.type === 'acc_remove') {
      const k = who(list[i][1], list[i][2]);
      sh.deleteRow(i + 2);
      return out({ ok: true, deleted: d.purge ? purge(new Set([k])) : 0 });   // purge: also delete all their data
    }
    if (!hex) return out({ ok: false, error: 'bad password' });
    if (d.type === 'acc_reset' || d.type === 'acc_set') {
      sh.getRange(i + 2, 4, 1, 3).setValues([[txt(hex), new Date(), d.type === 'acc_reset' ? 'starting' : 'own']]);
      return out({ ok: true });
    }
    return out({ ok: false, error: 'bad type' });
  } finally { lock.releaseLock(); }
}

// One student across all tabs: same name (any letter case / spaces) and same class (also "082026 (progress)").
function who(name, cls) {
  return String(name == null ? '' : name).replace(/^'/, '').trim().toLowerCase().replace(/\s+/g, ' ') + '|' +
    normCls(String(cls == null ? '' : cls).replace(/^'/, '').replace(/\s*\(progress\)\s*$/i, ''));
}
// Every row of student data: tabs whose columns B and C are "Name" and "Class" (Results, Word banks, Recordings, answer tabs).
function studentData() {
  const outRows = [];
  SpreadsheetApp.getActiveSpreadsheet().getSheets().forEach(sh => {
    const t = sh.getName(); if (t === 'Accounts' || t === 'Assignments' || sh.getLastRow() < 2) return;
    const head = sh.getRange(1, 1, 1, 3).getValues()[0];
    if (String(head[1]).trim() !== 'Name' || String(head[2]).trim() !== 'Class') return;
    rows(sh).forEach((r, i) => { const n = String(r[1]).replace(/^'/, '').trim(); if (n)
      outRows.push({ sheet: sh, tab: t, row: i + 2, key: who(r[1], r[2]), name: n, cls: String(r[2]).replace(/^'/, '').replace(/\s*\(progress\)\s*$/i, ''), r }); });
  });
  return outRows;
}
// Delete every row of these students (and move their recordings to the Drive bin, where they stay 30 days).
function purge(keys) {
  const hit = studentData().filter(x => keys.has(x.key));
  hit.forEach(x => { if (x.tab === 'Recordings') { try { DriveApp.getFileById(String(x.r[7]).replace(/^'/, '')).setTrashed(true); } catch (e) {} } });
  hit.sort((a, b) => b.row - a.row).forEach(x => x.sheet.deleteRow(x.row));   // bottom rows first
  // teacher feedback to these students (tab "Feedback": the student is in column D)
  const fb = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Feedback'); let n = 0;
  if (fb) rows(fb).map((r, i) => ({ r, row: i + 2 })).filter(x => unq(x.r[8]) !== 'class' && unq(x.r[8]) !== 'plan' && keys.has(who(x.r[3], x.r[2])))
    .reverse().forEach(x => { fb.deleteRow(x.row); n++; });
  return hit.length + n;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
