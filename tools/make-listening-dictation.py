#!/usr/bin/env python3
"""Puts the listening dictation into ket/testNN.json ("dictation" of each part).
Input: tools/listening-dictation.txt (phrases + Vietnamese) and tools/listening-dictation-times.json
({"test.part": {phrase: [from, to]}} = seconds in the recording for the 🔊 button).
Each item: p = phrase, vi = meaning, say = connected speech ("half‿an‿hour", "las(t) night"), tip = weak forms, t = [from, to].
Needs: pip install cmudict"""
import json, re, html, sys, pathlib
import cmudict
ROOT = pathlib.Path(__file__).resolve().parent.parent
CMU = cmudict.dict()
VOWELS = {'AA','AE','AH','AO','AW','AY','EH','ER','EY','IH','IY','OW','OY','UH','UW'}
WEAK = {'to': '/tə/', 'of': '/əv/', 'for': '/fə/', 'and': '/ən/', 'at': '/ət/', 'from': '/frəm/', 'than': '/ðən/', 'as': '/əz/', 'them': '/ðəm/', 'a': '/ə/', 'an': '/ən/'}
SOUND = {'litre': 'L IY T ER', 'toothache': 'T UW TH EY K', 'wi-fi': 'W AY F AY', 'dvd': 'D IY V IY D IY', "there'll": 'DH EH R AH L', "teacher's": 'T IY CH ER Z'}

def phones(w):
    w = w.lower().replace('’', "'").strip('.,!?')
    if w in SOUND: return SOUND[w].split()
    if CMU.get(w): p = CMU[w][0]
    elif '-' in w: return phones(w.split('-')[0])[:1] + phones(w.split('-')[-1])[-1:]
    elif w.endswith("'s") and CMU.get(w[:-2]): p = CMU[w[:-2]][0] + ['Z']
    else: return ['?']
    return [re.sub(r'\d', '', x) for x in p]

def say(phrase):
    ws = phrase.split(); out = ws[0]; tips = []
    clean = [re.sub(r"[^a-z']", '', w.lower().replace('’', "'")) for w in ws]
    for i, w in enumerate(ws[1:], 1):
        prev = ws[i-1]; a, b = phones(prev)[-1], phones(w)[0]; stop = prev[-1] in '.,!?'
        if clean[i] in ('him', 'her', 'his', 'he') and not stop and a not in VOWELS:
            out += '‿(' + w[0] + ')' + w[1:]; continue
        if stop or '?' in (a, b): out += ' ' + w; continue
        if a in ('T', 'D') and b == 'Y' and clean[i] in ('you', 'your'):
            out += '‿' + w; tips.append(f"{prev} {w}: {'t' if a == 'T' else 'd'} + y can sound like {'“ch”' if a == 'T' else '“j”'}"); continue
        if a in ('T', 'D') and b not in VOWELS and b not in ('HH', 'Y'):
            k = max(out.rfind('t'), out.rfind('d'))
            if k > out.rfind(' ') and k >= len(out) - 2: out = out[:k] + '(' + out[k] + ')' + out[k+1:]
            out += ' ' + w; continue
        r_link = a in ('R', 'ER') and prev.rstrip("'")[-1:].lower() in 're'
        if (a not in VOWELS or r_link) and b in VOWELS: out += '‿' + w; continue
        out += ' ' + w
    weak = [c for i, c in enumerate(clean) if c in WEAK and (i < len(clean) - 1 or c == 'them') and not (c == 'to' and phones(ws[i+1])[0] in VOWELS)]
    weak = list(dict.fromkeys(weak))
    if weak: tips.append('weak: ' + ', '.join(f'{w} {WEAK[w]}' for w in weak))
    return out, ' · '.join(tips)

def paragraphs(script):
    """what is really said: no questions, no introductions, no speaker names"""
    for m in re.findall(r'<p[^>]*>(.*?)</p>', script, re.S):
        s = re.sub(r'<strong>\s*\(\d+\)\s*</strong>', '', m)
        t = html.unescape(re.sub(r'<[^>]+>', '', s))
        if '<em>' in m or re.match(r'\s*\d+\s*\.', t): continue
        yield t.replace('’', "'").replace('\xa0', ' ')

def main():
    items, k = {}, None
    for line in (ROOT / 'tools/listening-dictation.txt').read_text(encoding='utf-8').splitlines():
        if line.startswith('## '): k = line[3:].strip(); items[k] = []
        elif line and not line.startswith('#'): items[k].append((line.split('|') + [''])[:3])
    times = json.loads((ROOT / 'tools/listening-dictation-times.json').read_text(encoding='utf-8')); bad = 0
    for f in sorted((ROOT / 'ket').glob('test*.json')):
        d = json.loads(f.read_text(encoding='utf-8')); n = int(f.stem[4:])
        for p in d['parts']:
            key = f"{n}.{p['n']}"; text = '\n'.join(paragraphs(p['script'])); L = []
            for phrase, vi, own in items.get(key, []):
                m = re.search(r"(?<![\w'])" + re.escape(phrase).replace(r'\ ', r'\s+') + r"(?![\w'])", text)
                t = times.get(key, {}).get(phrase)
                if not m or not t: print('PROBLEM', key, phrase, 'not in the script' if not m else 'no time'); bad += 1; continue
                s, tip = say(phrase); L.append((m.start(), {'p': phrase, 'vi': vi, 'say': own or s, **({'tip': tip} if tip else {}), 't': t}))
            p.pop('dictation', None)
            if len(L) != 5: print('NOT 5 PHRASES', key, len(L)); bad += 1
            if L: p['dictation'] = [x for _, x in sorted(L, key=lambda x: x[0])]
        f.write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('done,', bad, 'problems'); return bad

if __name__ == '__main__': sys.exit(1 if main() else 0)
