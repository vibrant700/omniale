# Drum AV Repair

Case showcase: https://vibrant700.github.io/omniale/drum-av-repair/

The page follows the section order and warm, green document styling of the
Thor Arm Transfer reference: task definition, evaluation, model result,
paired audiovisual evidence and production workflow. Task difficulty and
solvability appear at the bottom of the task-definition section.

The four peer score categories are localization (10), performance correspondence
(50), transitions and continuity (20), and audio production quality (20).
The displayed Astra score is 62.00/100 (10 + 31 + 13 + 8). Saved Gemini
judgments are frozen in review-outcomes.json; score_case.py validates and
aggregates them without a new model call or scale conversion. Only localization
is deterministic scoring (10 points); 90 points are model judgments.

## Build

```sh
python build_page.py --bundle /absolute/path/to/release_bundle --ffmpeg /absolute/path/to/ffmpeg
```

The builder copies the public input, exports browser-compatible AAC previews,
packages the original editable REAPER project, and builds paired reference,
corrupted and repaired excerpts with 1.5 seconds of context at each boundary.
The original 24-bit WAV is supplied separately from browser previews.

The full hidden reference recording, injection script and raw solver logs stay
outside the public site. Only selected paired excerpts are shown as result
evidence. Published score data is filtered to the four peer categories.

Original performance: Daniel Glass / Drumeo; source video
https://www.bilibili.com/video/BV1h5411b7CF?p=34 .

Layout reference: https://starivers152.github.io/OmniALE/thor-arm-transfer/ .

Recompute the published result: `python score_case.py`. The public prompt is a
template reconstructed from saved rules, not a verbatim historical API request.
Audiobox Aesthetics is a conceptual reference for production quality; its
CE/CU/PC/PQ predictor is not used by this case.

Localization uses the ActivityNet temporal detection protocol, adapted to one
class and one video: AP at tIoU 0.50:0.05:0.95, then averaged and multiplied
by 10. New format v1.1 requires confidence for each predicted interval. The
legacy five predictions are assigned equal evaluation scores (not claimed
as model-reported confidence); all are true positives at every threshold.
See activitynet_localization.py and its regression tests for the AP calculation.
