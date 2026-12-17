"""Render only the model's submitted notes for the listening illustration.

Python 3.10+, NumPy and ffmpeg with libmp3lame. No sound samples required.
"""
import argparse
import json
from pathlib import Path
import subprocess
import numpy as np

RATE = 44100


def pluck(pitch, duration):
    t = np.arange(round(RATE * duration)) / RATE
    f = 440 * 2 ** ((pitch - 69) / 12)
    signal = np.zeros_like(t)
    for h in range(1, min(25, int(14000 / f))):
        # Quicker loss of the upper partials and a small amount of string stiffness.
        freq = f * h * (1 + 0.000012 * (h * h - 1)) ** 0.5
        amp = np.sin(h * np.pi * 0.217) / h ** 1.38
        signal += amp * np.sin(2 * np.pi * freq * t) * np.exp(-(1.5 + h ** 1.45 * 0.44) * t)
    release = np.minimum(1, (duration - t) / 0.041)
    return np.minimum(1, t / 0.003) * release * signal


def render(folder, ffmpeg):
    rows = json.loads((folder / "results/reconstructed_notes.json").read_bytes())["notes"]
    segments = json.loads((folder / "assets/segments.json").read_bytes())["segments"]
    for s in segments:
        mix = np.zeros(round(RATE * s["duration_sec"]))
        for n in rows:
            if n["segment_id"] != s["id"]:
                continue
            start = round(RATE * (n["start_sec"] - s["start_sec"]))
            note = pluck(n["midi"], n["end_sec"] - n["start_sec"])
            length = min(len(note), len(mix) - start)
            assert start >= 0 and length > 0
            mix[start:start + length] += note[:length]
        mix *= 0.75 / np.max(np.abs(mix))
        output = folder / "results" / (s["id"] + ".mp3")
        subprocess.run([ffmpeg, "-hide_banner", "-y", "-loglevel", "error",
                        "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0",
                        "-map_metadata", "-1", "-codec:a", "libmp3lame", "-b:a", "128k", str(output)],
                       input=mix.astype("<f4").tobytes(), check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ffmpeg", default="ffmpeg")
    args = parser.parse_args()
    here = Path(__file__).resolve().parent
    render(here.parents[1] / "docs" / here.name, args.ffmpeg)
