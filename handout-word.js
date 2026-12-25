// Builds the Listening handout as a Word file (.docx) in the browser. Used by listening-print.html.
// handoutWord({title, total, pages: [{z, parts}]}) → Blob. One entry in pages = one A4 page; z = text size (1 = normal).
(function(){
  const LET = 'ABCDEFGH', FONT = 'Arial', PIC_H = 34 / 25.4 * 96, PIC_W = 46 / 25.4 * 96;   // same picture size as on the print page
  const mm = v => Math.round(v / 25.4 * 1440);
  let lib = null;
  const load = () => lib = lib || new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'vendor/docx-9.21.0.js';
    s.onload = () => ok(window.docx); s.onerror = () => { lib = null; s.remove(); no(new Error('the Word tool did not load')); };
    document.head.append(s);
  });
  // The pictures are kept in ket/pics, because a browser may not copy pictures from another site into a file.
  async function picture(url){
    const r = await fetch('ket/pics/' + url.split('/').pop());
    if(!r.ok) throw new Error('a picture did not load');
    const blob = await r.blob(), img = await createImageBitmap(blob);
    const k = Math.min(PIC_H / img.height, PIC_W / img.width);
    return {data: await blob.arrayBuffer(), width: Math.round(img.width * k), height: Math.round(img.height * k)};
  }

  window.handoutWord = async ({title, total, pages}) => {
    const D = await load();
    const pics = {};
    await Promise.all(pages.flatMap(g => g.parts).flatMap(P => P.questions).flatMap(q => q.pics || []).map(async u => { pics[u] = await picture(u); }));

    const none = {style: D.BorderStyle.NONE, size: 0, color: 'auto'}, thin = {style: D.BorderStyle.SINGLE, size: 6, color: '000000'};
    const all = b => ({top: b, bottom: b, left: b, right: b});
    const page = ({z, parts}, first) => {
      const pt = n => Math.round(n * 2 * z), sp = v => mm(v * z);
      const run = (text, o = {}) => new D.TextRun({text, size: pt(11.5), font: FONT, ...o});
      const para = (children, o = {}) => new D.Paragraph({spacing: {before: 0, after: 0}, ...o, children: [].concat(children).map(c => typeof c === 'string' ? run(c) : c)});
      const tick = () => run('☐', {font: 'MS Gothic', size: pt(13)});
      const cell = (children, width, o = {}) => new D.TableCell({width: {size: width, type: D.WidthType.DXA}, borders: all(none), margins: {top: 0, bottom: 0, left: 0, right: 0}, ...o, children: [].concat(children)});
      const table = (widths, rows, o = {}) => new D.Table({width: {size: widths.reduce((a, b) => a + b, 0), type: D.WidthType.DXA}, columnWidths: widths, layout: D.TableLayoutType.FIXED,
        borders: {...all(none), insideHorizontal: none, insideVertical: none}, rows, ...o});
      const row = children => new D.TableRow({cantSplit: true, children});
      const ind = {left: sp(9), hanging: sp(9)}, tabs = [{type: D.TabStopType.LEFT, position: sp(9)}];

      const question = q => {
        const num = run(q.n + '\t', {bold: true}), text = run(q.q, {bold: true});
        const gap = {before: sp(q.pics ? 2.6 : 3.2), after: q.pics ? sp(1.2) : 0};
        const top = q.context
          ? [para([num, q.context], {indent: ind, tabStops: tabs, keepNext: true, spacing: gap}), para(text, {indent: {left: sp(9)}, keepNext: true})]
          : [para([num, text], {indent: ind, tabStops: tabs, keepNext: true, spacing: gap})];
        if(q.pics){
          const w = q.pics.flatMap(() => [mm(8), mm(50)]);
          return [...top, table(w, [row(q.pics.flatMap((u, i) => [
            cell([para(run(LET[i], {bold: true})), para(tick())], mm(8)),
            cell(para(new D.ImageRun({type: 'jpg', data: pics[u].data, transformation: {width: Math.round(pics[u].width * z), height: Math.round(pics[u].height * z)},
              altText: {name: 'Picture ' + LET[i], title: 'Picture ' + LET[i], description: `Question ${q.n}, picture ${LET[i]}`}})), mm(50))]))], {indent: {size: mm(8), type: D.WidthType.DXA}})];
        }
        return [...top, ...q.opts.map((o, i) => para([tick(), run(` ${LET[i]}  `, {bold: true}), o], {indent: {left: sp(9)}, keepNext: i < q.opts.length - 1}))];
      };
      const notes = P => {
        const w = [mm(86), mm(96)], pad = {margins: {top: sp(1.6), bottom: sp(1.6), left: mm(3), right: mm(3)}, borders: all(thin)};
        const fill = s => s.split(/(\{\d\})/).filter(Boolean).flatMap(t => /^\{\d\}$/.test(t) ? [run(P.questions[t[1] - 1].n + ' ', {bold: true}), run('____________________')] : [run(t)]);
        return [para('', {spacing: {before: 0, after: 0, line: sp(3), lineRule: D.LineRuleType.EXACT}}), table(w, [
          ...(P.title ? [row([cell(para(run(P.title, {bold: true, size: pt(12.5)}), {alignment: D.AlignmentType.CENTER}), w[0] + w[1], {...pad, columnSpan: 2})])] : []),
          ...P.rows.map(r => row(r[0] ? r.map((c, i) => cell(para(fill(c)), w[i], pad)) : [cell(para(fill(r[1])), w[0] + w[1], {...pad, columnSpan: 2})]))])];
      };
      const match = P => {
        const w = [mm(10), mm(52), mm(18), mm(14), mm(88)], m = {verticalAlign: D.VerticalAlign.BOTTOM, margins: {top: sp(1.4), bottom: 0, left: 0, right: 0}};
        const line = {...m, borders: {...all(none), bottom: thin}}, b = t => para(run(t, {bold: true}));
        const n = Math.max(P.questions.length, P.bank.length);
        return [...(P.example ? [para(run(P.example, {bold: true}), {spacing: {before: sp(1.5), after: 0}})] : []), para('', {}), table(w, [
          ...(P.bankTitle ? [row([cell(para(''), w[0] + w[1] + w[2] + w[3], {columnSpan: 4}), cell(b(P.bankTitle), w[4])])] : []),
          ...Array.from({length: n}, (_, i) => { const q = P.questions[i], o = P.bank[i];
            return row([cell(q ? b(String(q.n)) : para(''), w[0], m), cell(para(q ? q.q : ''), w[1], m), cell(para(''), w[2], q ? line : m), cell(para(''), w[3], m),
              cell(para(o ? [run(LET[i] + '   ', {bold: true}), o] : ''), w[4], m)]); })])];
      };
      const part = (P, k) => [
        ...(P.n ? [new D.Paragraph({heading: D.HeadingLevel.HEADING_2, keepNext: true, pageBreakBefore: !first && k === 0, spacing: {before: k || first ? sp(k ? 6 : 0) : 0, after: sp(1.5)},
          border: {bottom: {style: D.BorderStyle.SINGLE, size: 12, space: 2, color: '000000'}}, children: [run('Part ' + P.n, {bold: true, size: pt(13.5), color: '000000'})]})] : []),
        para(P.instr + (P.bank ? ' Write the letter (A–H) next to each name.' : P.rows ? '' : ' Tick (✓) one box.')),
        ...(P.intro ? [para(P.intro, {spacing: {before: sp(1), after: 0}})] : []),
        ...(P.bank ? match(P) : P.rows ? notes(P) : P.questions.flatMap(question))];
      const head = first ? [
        new D.Paragraph({heading: D.HeadingLevel.HEADING_1, spacing: {before: 0, after: sp(3)}, children: [run('Listening · ' + title, {bold: true, size: pt(17), color: '000000'})]}),
        para([`Name:\t  Class:\t  Date:\t  Score:\t/${total}`], {spacing: {before: 0, after: sp(4)},
          tabStops: [70, 103, 136, 170].map(v => ({type: D.TabStopType.LEFT, position: mm(v), leader: D.LeaderType.UNDERSCORE}))})] : [];
      // a tiny last line: Word wants text, not a table, at the end of a file
      return [...head, ...parts.flatMap(part), para('', {spacing: {before: 0, after: 0, line: 20, lineRule: D.LineRuleType.EXACT}})];
    };
    const doc = new D.Document({title: title + ' - Student handout', creator: '', styles: {default: {document: {run: {font: FONT, size: 23}}}},
      sections: [{properties: {page: {size: {width: 11906, height: 16838}, margin: {top: mm(12), bottom: mm(10), left: mm(14), right: mm(14), header: 0, footer: 0}}}, children: pages.flatMap((g, i) => page(g, i === 0))}]});
    return D.Packer.toBlob(doc);
  };
})();
