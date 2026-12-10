# File and timeline contract

All output belongs in `/workspace/output/`:

```text
output/
├── repaired.wav
├── repaired.mp4
├── repair.rpp
├── changes.json
└── assets/
    └── ...all media needed by repair.rpp...
```

## Audio and picture

- Edit from `test_corrupted.wav` (48 kHz stereo 16-bit PCM). Its AAC counterpart is for watching/listening and is not sample-identical to the WAV. Preserve the sample values in normal regions when widening 16-bit to 24-bit. Local fades and decays may extend up to 0.5 seconds on either side of an affected portion.
- Deliver 48 kHz stereo 24-bit PCM in `repaired.wav`: 87.000 seconds, 4,176,000 sample frames. Avoid clipping and non-finite samples.
- Stream-copy the input H.264 picture into `repaired.mp4`; use one stereo 48 kHz ALAC audio track containing the delivered mix, with no second corrupted track. ALAC is the lossless delivery codec; browser AAC previews are not the submission master.
- Preserve all 2,175 frames and their original timing. Do not change the video clock to fit replacement audio.
- `repair.rpp` must use relative media references contained in the output directory. Copy samples from the input into `assets/` when they are needed for replay. Replay must not depend on `/workspace/materials/`, an absolute host path, or a live network service.

## changes.json

The normative structural schema is `changes.schema.json`. Use UTF-8 JSON, finite numeric seconds and half-open intervals `[start_s, end_s)` on the 87-second test timeline.

- `predicted_error_intervals`: your final localization answer. Each entry requires `start_s`, `end_s` and `confidence` (finite number in [0, 1], larger means more certain). Predictions are ranked by confidence for ActivityNet-style AP averaged over tIoU 0.50:0.05:0.95. Equal confidence follows submission order. List each predicted erroneous portion once; do not include fade extensions merely because they were edited.
- `actual_modified_intervals`: the sorted, non-overlapping union of all time intervals you actually changed, including fades and boundary extensions. Interval descriptions are editing regions, not one interval for each isolated changed sample.
- `repairs`: one record per diagnosed repair, with a unique `id`, its predicted interval, actual modification intervals, diagnosis, foley method, sources and uncertainties. Its predicted interval must match the start/end of a top-level prediction (the repair interval itself does not repeat confidence); the union of its modification intervals must match the top-level actual modification list.
- `sources`: source excerpts used in the repair. Paths are relative to `/workspace` and use forward slashes, e.g. `materials/test_corrupted.wav` or `output/assets/snare.wav`. No `..` path components. Source intervals refer to the named source file, not the test timeline unless that source is the input recording. For fully synthesized sounds, an empty source list is allowed; describe synthesis in `foley_method`.
- `uncertainties`: strings describing what cannot be confidently determined. Use an empty list when there are none.

For every interval, `end_s` must exceed `start_s`. Test-timeline intervals must lie inside `[0, 87]`. Source intervals must fit within their named file. These relational checks supplement the JSON Schema.

The following example is structural only. Its times, observations and methods are invented and do not identify any actual error or recommend an answer:

```json
{
  "schema_version": "1.1",
  "time_reference": "test_video_seconds",
  "predicted_error_intervals": [{"start_s": 10.0, "end_s": 11.0, "confidence": 0.9}],
  "actual_modified_intervals": [{"start_s": 9.98, "end_s": 11.02}],
  "repairs": [
    {
      "id": "R1",
      "predicted_interval": {"start_s": 10.0, "end_s": 11.0},
      "modified_intervals": [{"start_s": 9.98, "end_s": 11.02}],
      "diagnosis": "Example only: an audible phrase does not follow visible strikes.",
      "foley_method": "Example only: edit same-session samples and preserve local tails.",
      "sources": [{"path": "materials/test_corrupted.wav", "start_s": 12.0, "end_s": 12.2}],
      "uncertainties": ["Example only: the pedal is outside the shot."]
    }
  ],
  "uncertainties": []
}
```

This schema belongs to the new format draft. Historical submissions used a different, permissive log structure; do not apply this schema retroactively to their grades.
