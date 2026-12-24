"""Records the German sentences of the game. js/data/voices.js says who has which voice.

You need: Node, ffmpeg, pip install piper-tts numpy, and these free Piper voices with their .json files in one folder
(from github.com/k2-fsa/sherpa-onnx, release "tts-models"):
  de_DE-thorsten-high.onnx, de_DE-eva_k-x_low.onnx, de_DE-karlsson-low.onnx
Run:      python3 tools/record_voice.py path/to/folder
Only new or changed sentences are recorded; the others are taken from the packs in audio/.

A pack is many short MP3 recordings, one after another, in one file. js/data/voice.js says how long each one is.
"""
import json, pathlib, re, subprocess, sys

import numpy as np

root = pathlib.Path(__file__).resolve().parent.parent
audio = root / "audio"
index = root / "js/data/voice.js"
PACK_SIZE = 600_000  # bytes; a pack is loaded the first time one of its sentences is needed
# Written signs that should become a pause, not a sound
SPOKEN = str.maketrans({"„": "", "“": "", "…": ","})


MODELS = {"thorsten": "de_DE-thorsten-high", "eva": "de_DE-eva_k-x_low", "karlsson": "de_DE-karlsson-low"}


def record(voice, text, noise=0.45, pitch=1.0):
    """One take as MP3 bytes. The same loudness for every sentence, with a short silence before and after.
    A higher pitch is played faster, so it is spoken more slowly first."""
    from piper import SynthesisConfig
    parts, rate = [], 22050
    for chunk in voice.synthesize(text.translate(SPOKEN), SynthesisConfig(length_scale=1.12 * pitch, noise_scale=noise)):
        rate = chunk.sample_rate
        parts += [chunk.audio_float_array, np.zeros(int(0.28 * rate), np.float32)]
    sound = np.concatenate(parts)
    loud = np.sqrt(np.mean(sound[np.abs(sound) > 0.01] ** 2))
    sound = sound * min(0.13 / loud, 0.9 / np.abs(sound).max())
    sound = np.concatenate([np.zeros(int(0.06 * rate), np.float32), sound])
    return subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(round(rate * pitch)), "-ac", "1", "-i", "-",
                           "-ar", str(rate),
                           "-b:a", "40k", "-write_xing", "0", "-id3v2_version", "0", "-f", "mp3", "-"],
                          input=sound.astype("<f4").tobytes(), check=True, stdout=subprocess.PIPE).stdout


def read_packs():
    """The recordings we already have: {id: MP3 bytes}"""
    have = {}
    if index.exists():
        for name, entries in re.findall(r"'?([\w-]+)'?:\s*'([0-9a-f: ]+)'", index.read_text()):
            data, at = (audio / f"{name}.mp3").read_bytes(), 0
            for entry in entries.split():
                key, size = entry.split(":")
                have[key] = data[at:at + int(size)]
                at += int(size)
    return have


def write_packs(lines, have):
    for old in audio.glob("*.mp3"):
        old.unlink()
    packs, current, size = {}, None, 0
    for line in sorted(lines, key=lambda line: line["pack"]):
        data = have[line["id"]]
        if current is None or not current.startswith(line["pack"]) or size + len(data) > PACK_SIZE:
            current = f"{line['pack']}-{1 + sum(name.startswith(line['pack']) for name in packs)}"
            packs[current], size = [], 0
        packs[current].append((line["id"], data))
        size += len(data)
    rows = []
    for name, entries in packs.items():
        (audio / f"{name}.mp3").write_bytes(b"".join(data for _, data in entries))
        rows.append(f"  '{name}': '" + " ".join(f"{key}:{len(data)}" for key, data in entries) + "'")
    index.write_text("/* ---------- Recordings ---------- Made by tools/record_voice.py, do not edit.\n"
                     "   For each file in audio/: which sentence (see voiceId in sound.js) and how many bytes it has, in order. */\n"
                     "const VOICE_PACKS = {\n" + ",\n".join(rows) + "\n};\n")
    print(len(lines), "sentences in", len(packs), "packs")


if __name__ == "__main__":
    audio.mkdir(exist_ok=True)
    lines = json.loads(subprocess.check_output(["node", root / "tools" / "list_voice.js"]))
    have = read_packs()
    new = [line for line in lines if line["id"] not in have]
    if new:
        from piper import PiperVoice
        voices, loaded = json.loads(subprocess.check_output(
            ["node", "-e", "console.log(JSON.stringify(require(process.argv[1]).voices))", root / "tools" / "list_voice.js"])), {}
        for line in new:
            model, pitch = voices[line["voice"]]["model"], voices[line["voice"]]["pitch"]
            if model not in loaded:
                loaded[model] = PiperVoice.load(pathlib.Path(sys.argv[1]) / (MODELS[model] + ".onnx"))
            have[line["id"]] = record(loaded[model], line["text"], pitch=pitch)
    write_packs(lines, have)
