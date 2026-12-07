"""Record the Speaking sample answers with a natural (neural) voice.

Usage:  pip install edge-tts
        node tools/speaking-texts.mjs > /tmp/speaking-texts.jsonl
        python tools/make-speaking-audio.py /tmp/speaking-texts.jsonl
Writes audio/speaking/<id>.mp3 and speaking-audio.js (question -> clip map used by speaking.html).
Existing clips are kept, so re-running only records new or changed answers; clips no longer used are deleted.
Runs on GitHub by itself (.github/workflows/speaking-audio.yml) when speaking-samples.js changes.
"""
import asyncio, json, pathlib, sys
import edge_tts

VOICE = "en-GB-RyanNeural"   # British male neural voice (same as Lesson 2)
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "audio" / "speaking"

async def record(it):
    f = OUT / f"{it['id']}.mp3"
    if f.exists() and f.stat().st_size > 0:
        return
    for attempt in range(4):
        try:
            await edge_tts.Communicate(it["text"], VOICE, rate="-5%").save(str(f))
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
    clips = {it["key"]: f"audio/speaking/{it['id']}.mp3" for it in items}
    (ROOT / "speaking-audio.js").write_text(
        "// Natural-voice recordings of the Speaking sample answers (" + VOICE + "), made by tools/make-speaking-audio.py.\n"
        "window.SAMPLE_AUDIO = " + json.dumps(clips, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
    print(len(clips), "clips in speaking-audio.js")

asyncio.run(main(sys.argv[1]))
