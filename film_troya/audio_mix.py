"""Sound mix for one film. build.py runs this inside the film folder.
Edit the marked block only. Plants and EVENTS come from film.js, so sound stays on the picture's clock."""
import json, os, sys
sys.path.insert(0, os.environ["STICKMAN_SCRIPTS"])
from audio_kit import Mix

info = json.load(open("film.json"))
m = Mix(info["dur"], seed=9)

# ---- EDIT FROM HERE: set this from the sound brief ----
SFX, MUSIC, VOICE = True, False, "vo.wav"

if SFX:
    m.wind_bed([(0, .5), (12, .45), (20, .15), (25, .3), (31, .55), (info["dur"], .3)])
    m.crowd(20.4, 24.6)
    for t in info["plants"].get("t", []):
        m.step(t - .03, pan=.2, surface="grass")
    for e in info["events"]:
        t, k = e["t"], e["k"]
        if k == "whoosh": m.whoosh(t)
        elif k == "thud": m.nb(t, 60, 220, .25, .005, .2, .5, 0)
        elif k == "creak": m.sfx("creak1", t, .8, 2600, .45, 0)
        elif k == "gate": m.sfx("creak2", t, .6, 2200, .5, 0)
if MUSIC:
    m.music(mood="warm")                  # or m.music_file("track.mp3") if the person supplied one
if VOICE:
    m.voice(VOICE, at=.5)
# ---- TO HERE ----
m.write("audio.wav")
