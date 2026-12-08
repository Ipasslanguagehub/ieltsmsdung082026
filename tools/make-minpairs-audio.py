"""Record the Minimal pairs words and sentences with a natural (neural) voice.

Usage:  pip install edge-tts
        node tools/minpairs-texts.mjs > /tmp/minpairs-texts.jsonl
        python tools/make-minpairs-audio.py /tmp/minpairs-texts.jsonl
Writes audio/minpairs/<id>.mp3 and minpairs-audio.js (text -> clip map used by minpairs.js).
Existing clips are kept, so re-running only records new or changed texts; clips no longer used are deleted.
Runs on GitHub by itself (.github/workflows/minpairs-audio.yml) when minpairs.js changes.
"""
import asyncio, json, pathlib, sys
import edge_tts

# American voice: the sound labels follow American English (e.g. "cop" /ɑː/), like the rest of the Pronunciation part
VOICE = "en-US-AndrewNeural"
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "audio" / "minpairs"

async def record(it):
    f = OUT / f"{it['id']}.mp3"
    if f.exists() and f.stat().st_size > 0:
        return
    # single words are said a little slower and clearly, as a full sentence would end
    text = it["text"] if it["text"][-1] in ".!?" else it["text"] + "."
    for attempt in range(4):
        try:
            await edge_tts.Communicate(text, VOICE, rate="-10%").save(str(f))
            print("recorded", f.name, it["key"][:60]); return
        except Exception as e:
            print("retry", it["id"], e); await asyncio.sleep(5 * (attempt + 1))
    raise SystemExit("could not record " + it["key"])

async def main(src):
    OUT.mkdir(parents=True, exist_ok=True)
    items = [json.loads(l) for l in open(src, encoding="utf-8") if l.strip()]
    for it in items:
        await record(it)
    keep = {it["id"] + ".mp3" for it in items}
    for f in OUT.glob("*.mp3"):
        if f.name not in keep: f.unlink(); print("removed", f.name)
    clips = {it["key"]: f"audio/minpairs/{it['id']}.mp3" for it in items}
    (ROOT / "minpairs-audio.js").write_text(
        "// Natural-voice recordings of the Minimal pairs (" + VOICE + "), made by tools/make-minpairs-audio.py.\n"
        "window.MP_AUDIO = " + json.dumps(clips, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
    print(len(clips), "clips in minpairs-audio.js")

asyncio.run(main(sys.argv[1]))
