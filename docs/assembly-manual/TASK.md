# Assembly Recording Review and Illustrated Manual

## Role & Background

A training department needs an illustrated operation and error-recovery manual from a remotely guided cart assembly recording. Answer the ten supplied questions from both the picture and the spoken guidance.

## Input Materials

- `/workspace/materials/recording.mp4`: 1110.953000 seconds, H.264 video at 896 × 504, 33,192 frames, reported average frame rate 773856/25901 fps (approximately 29.877456 fps); AAC guidance audio at 48,000 Hz, one channel. Use the original presentation timestamps and recording playback clock for all evidence times.
- `/workspace/materials/questions.md`: ten questions in Simplified Chinese; their order is not necessarily chronological.
- `/workspace/materials/answers-template.md`: response fields, permitted codes and a format example in Simplified Chinese.
- `/workspace/materials/answers.schema.json`: the JSON Schema for the response.

## Task Objectives

1. Answer Q01 through Q10 in Simplified Chinese, distinguishing the spoken requirement, the visible attempt and the actual completed state. Link each conclusion to source picture or speech evidence.
2. Give each independent instruction, action or state one evidence record with its role, modality, occurrence number and start/end times in source-playback seconds. Use multiple records for a conclusion spanning distant events. Follow the supplied answer guide for encoding the facts and evidence.
3. Organize a manual by practical operation/recovery themes, covering the ten questions without recreating the complete manufacturer's manual. Identify parts, directions, symptoms, corrective actions and observable checks. Distinguish errors and instructions from successful execution.
4. Choose identifiable video screenshots, add editable arrows, boxes or labels and source timestamps, and use before/after pictures where needed for sequence or state changes. Choose your own page and screenshot counts. Do not infer hidden dimensions or completion from general knowledge.

## Deliverables & Technical Specifications

Write `/workspace/output/answers.json` as UTF-8 with structured facts and evidence for Q01-Q10. Use `explanation_zh` for contextual details, assigning roles and times to the supporting evidence as described in the supplied guide. If some information cannot be established, omit the corresponding structured field or record. Deliver `manual.docx` with editable text and embedded illustrated annotations, a matching readable `manual.pdf`, and a nonempty `screenshots/` directory of original unannotated screenshots. Provide editable annotation files under `annotations/`, or use native editable shapes in the DOCX. A flattened PDF alone is insufficient. Use Word-compatible authoring or LibreOffice, open both exports and verify complete text and images. All explanatory delivery text is Simplified Chinese.

## Constraints & Integrity Rules

Use the supplied media and run permitted tools in the evaluation environment. Do not search for the original footage, original model, source annotations, reference answers or other submissions. Do not upload task media to external recognition services or ask external models or agents to interpret it. General software documentation and ordinary dependencies are allowed. Keep evaluator data outside the working environment.

## Execution & Submission

Read `/workspace/ENVIRONMENT.md` for the software, assigned device, available model weights and wall-clock budget. Inputs are read-only under `/workspace/materials/`; use `/workspace/work/` for temporary files and `/workspace/output/` for final delivery. Your first explicit final delivery concludes the evaluation.
