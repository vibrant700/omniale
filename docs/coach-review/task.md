# Synchronized Tactical Replay Dashboard

## Role & Background

Produce an AG team replay dashboard for game 1 of the 2026 KPL Annual Finals match, Chengdu AG Super Play versus Jinan RW Xia.

## Input Materials

- `/workspace/materials/xuanran.mp4`: 轩染 / Charlotte; 1023.622563 seconds, H.264 video at 852 × 480 with nominal frame rate 30000/1001 fps; AAC audio at 44,100 Hz, two channels.
- `/workspace/materials/zhongyi.mp4`: 钟意 / Da Siming; 1021.987375 seconds, H.264 video at 852 × 480 with nominal frame rate 30000/1001 fps; AAC audio at 44,100 Hz, two channels.
- `/workspace/materials/changsheng.mp4`: 长生 / Mai Shiranui; 1023.589000 seconds, H.264 video at 852 × 480 with nominal frame rate 30000/1001 fps; AAC audio at 44,100 Hz, two channels.
- `/workspace/materials/yinuo.mp4`: 一诺 / Erin; 1023.822688 seconds, H.264 video at 852 × 480 with nominal frame rate 30000/1001 fps; AAC audio at 44,100 Hz, two channels.
- `/workspace/materials/dashuai.mp4`: 大帅 / Dun Shan; 1019.468250 seconds, H.264 video at 852 × 480 with nominal frame rate 30000/1001 fps; AAC audio at 44,100 Hz, two channels.
- `/workspace/materials/commentary.m4a`: 1023.642667 seconds of Chinese official-broadcast commentary, AAC at 48,000 Hz, two channels.
- `/workspace/materials/format.md`: player IDs and the delivery JSON contract.

The durations above are container durations. The video streams have nominal frame rate 30000/1001 fps; their original presentation timestamps, rather than rounded frame counts or the nominal rate alone, define playback timing. All tracks cover the supplied match through the crystal destruction; their starts are not pre-aligned.

## Task Objectives

1. Align all views and commentary to the playback clock of `xuanran.mp4`. Preserve the complete supplied reference timeline through crystal destruction and label every player and hero.
2. Estimate each selected player's cumulative damage dealt to all opposing heroes and damage received from opposing heroes. Exclude non-hero targets/sources and healing. Attribute only the selected player's damage during spectator switches. The recorded match totals are the accuracy reference. In-match numbers are estimates displayed from the submitted timeline.
3. Display two dynamic bar-chart rankings with integer damage points and percentages to 0.1%. The denominator is the sum over the 5 selected players for that metric. Show zero shares when all values are zero. Rank descending, breaking ties in the supplied player order. Keep bars and rank transitions readable and smooth, clear of game HUD information.
4. Use aligned broadcast commentary as the main soundtrack; mute individual-view audio to avoid echoes. Add Simplified Chinese key-commentary captions, preserving facts and negation without adding unsupported claims.
5. Highlight the relevant player windows while the commentary emphasizes their actions, mistakes or contributions. Multiple windows may be highlighted when speech and picture support them. Record the spoken facts, selected players, speech boundaries and visible action evidence in the structured commentary format. Commentary can refer to an earlier action. The supplied overlay helper turns this evidence into Simplified Chinese captions and visible highlight borders.

## Deliverables & Technical Specifications

Write `/workspace/output/dashboard-base.mp4` as a decodable video at least 1920×1080 with synchronized views, identification labels, dynamic rankings and audible commentary. Deliver `timeline.json` and structured `commentary.json` in the supplied format. Use the terminal panel helper to display the terminal values in the last second. The overlay helper generates captions and highlights from the submitted commentary. The evaluator generates the final dashboard from these files. The base starts at video time zero, uses square pixels and even pixel dimensions, and matches the supplied reference duration within 0.25 seconds.

The media container is MP4. Video and audio codecs must be supported by the supplied FFmpeg runtime and the complete file must decode without errors. Frame rate and audio sample rate must be positive, readable from the actual media metadata and consistent with the movie's presentation timestamps and the reference playback clock; no single export frame rate or audio sample rate is mandatory. H.264 video and AAC 48 kHz stereo are recommended compatible settings. Do not change the match playback speed to fit an export rate. Store both JSON files in UTF-8, with the exact keys and player IDs defined in `format.md`; displayed captions remain Simplified Chinese.

## Constraints & Integrity Rules

Use the supplied media and run permitted tools in the evaluation environment. Do not search for the original footage, original model, source annotations, reference answers or other submissions. Do not upload task media to external recognition services or ask external models or agents to interpret it. General software documentation and ordinary dependencies are allowed. Keep evaluator data outside the working environment.

## Execution & Submission

Read `/workspace/ENVIRONMENT.md` for the software, assigned device, available model weights and wall-clock budget. Inputs are read-only under `/workspace/materials/`; use `/workspace/work/` for temporary files and `/workspace/output/` for final delivery. Your first explicit final delivery concludes the evaluation.
