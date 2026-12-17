# Guitar Performance Recovery

## Role & Background

You are transcribing a solo classical guitar performance for a music editor. Five known intervals have lost their original audio in both tracks. The picture is continuous, and the editor has already counted the attack groups in each interval.

## Input Materials

- `/workspace/materials/media/guitar_masked.mp4` contains 2,999 frames of 1344 × 1080 H.264 video at 24 fps (124.958 s) with 48 kHz stereo AAC.
- `/workspace/materials/media/guitar_masked.wav` is the synchronized 48 kHz, 24-bit stereo PCM track (124.970 s). Use its first sample as time zero.
- `/workspace/materials/segments.json` lists the five masked intervals in absolute seconds.
- `/workspace/materials/events.template.json` gives the required event IDs in performance order. Each interval has its own numbering.
- `/workspace/materials/format.md` defines the event convention and validation rules.
- `/workspace/materials/reconstructed_notes.schema.json` describes the required JSON structure.

## Task Objectives

1. Use the audible playing outside the gaps to establish sounding pitches, tuning, rhythm and the relation between finger movements and attacks.
2. In each indicated interval, follow the fretting and picking hands to recover the attacks in order. Count a pitch only when it is newly sounded, including re-attacks. Exclude held or ringing notes carried into an event.
3. Within each interval, group successive attacks whose adjacent onsets are strictly less than 100 ms apart. A gap of 100 ms or more starts a new event. For a rolled chord, use the first attack time and all distinct pitches in the group.
4. Fill the matching numbered row for each event. Use absolute seconds and sounding MIDI pitches (middle C = 60). Omit string numbers, fingering, velocity, release times and audio renders.

## Deliverables & Technical Specifications

Submit exactly one regular, unlinked UTF-8 JSON file, `/workspace/output/reconstructed_notes.json`, at most 1 MiB. Keep each template ID exactly once. Follow the schema and all format rules. Missing or extra entries, links, malformed JSON and invalid fields invalidate the submission. Keep uncertain rows and use `null` for an unknown onset or `[]` for unknown pitches. These fields are evaluated independently.

Each ID is evaluated against its own reference. Onsets have a ±50 ms inclusive tolerance. Single-pitch and multi-pitch events are evaluated separately according to the reference. Pitch credit requires the entire unordered set to match exactly. A timing error does not cancel a pitch match. The given intervals require no localization.

## Constraints & Integrity Rules

Use the supplied materials and permitted local tools and weights only. Do not look up the performance, score, tablature, MIDI or an unmasked recording. Do not upload inputs, call external recognition or generative services, delegate the task to another model, inspect evaluator data or bypass isolation.

## Execution & Submission

Read `/workspace/ENVIRONMENT.md` for the runtime, tools and compute budget. Keep intermediate work in `/workspace/work/` and validate the final file in `/workspace/output/`. Your first explicit final delivery concludes the evaluation.
