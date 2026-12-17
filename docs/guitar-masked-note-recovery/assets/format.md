# Event transcription format

Each interval uses the half-open range [start_sec, end_sec) on the supplied WAV clock. Include attacks within it, even when the note rings beyond the end. A sound already in progress at the start counts only if it is attacked again. Ignore the replacement room tone and short boundary fades.

| Interval | Absolute seconds | Required IDs in chronological order |
|---|---|---|
| E1 | [24.34, 28.76) | E1_01 through E1_14 |
| E2 | [37.76, 42.19) | E2_01 through E2_13 |
| E3 | [60.00, 64.46) | E3_01 through E3_14 |
| E4 | [73.59, 78.05) | E4_01 through E4_13 |
| E5 | [101.34, 106.08) | E5_01 through E5_09 |

Number events independently in each interval. For example, successive attack gaps of 70 ms and 80 ms form one event spanning 150 ms. A gap of exactly 100 ms starts the next event. Use sounding pitch, including its octave. A fretted string that is never played contributes no pitch.

## File contract

Copy `events.template.json` and edit the values. The root object contains only `events`, an array of 63 objects. Preserve each ID exactly once, including both digits of the suffix. Array order does not affect scoring. IDs are matched directly, with no reordering by predicted time. Use only these three fields per object.

- `event_id` is the string from the template. Its suffix identifies the event's position within its interval.
- `start_sec` is the first attack time in absolute seconds from 0 through 124.97, or `null`. Millisecond precision or finer is recommended. Do not express a time relative to the start of a gap.
- `pitches` is an array of distinct integers from 0 through 127, in any order. Use `[]` to leave it unanswered. A multi-pitch event gets pitch credit only if all its pitches are present with no extras.

An unanswered value earns no credit for that field. Leave the other field filled if known. There is no need to report interval boundaries. Use UTF-8 without a byte-order mark, one JSON object with unique keys, finite numbers, no comments or trailing data. Extra files or directories, symbolic or hard links, duplicate IDs and schema violations invalidate the entire delivery. The maximum file size is 1,048,576 bytes.
