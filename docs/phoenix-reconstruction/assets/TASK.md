# Phoenix Reconstruction and Original Foley

## Role & Background

A studio needs a six-second animated phoenix rebuilt from three synchronized views, rendered from a specified new camera, and accompanied by original Foley. Deliver editable Blender and REAPER projects.

## Input Materials

- `/workspace/materials/reference/I1.mp4`: silent H.264 reference video, 1280 × 720, 30 fps, exactly 180 frames over 6.000000 seconds.
- `/workspace/materials/reference/I2.mp4`: silent H.264 reference video, 1280 × 720, 30 fps, exactly 180 frames over 6.000000 seconds.
- `/workspace/materials/reference/I3.mp4`: silent H.264 reference video, 1280 × 720, 30 fps, exactly 180 frames over 6.000000 seconds.
- `/workspace/materials/cameras.json`: definitions of the three input cameras and target camera T1.
- `/workspace/materials/scene_setup.json`: reference coordinates, rendering and lighting. Its Blender version records the reference renderer. Work in the supplied Blender 5.2.2 environment.
- `/workspace/materials/timeline.json`: the synchronized 180-frame timeline.

The reference videos contain no audio streams; audio sample rate and channel count are therefore not applicable. No sound effects, original meshes, textures, rig, animation or target renders are supplied.

## Task Objectives

1. Rebuild geometry, appearance, rig and animation in Blender from the three observations. Preserve the supplied coordinate system, camera configuration and action timing, including changes in flap cadence/amplitude and the glide phase.
2. Render only target camera T1 as the final movie. Keep the scene editable and all needed resources collected.
3. Find and audition legally reusable recordings, optionally synthesize sounds, and create action-related Foley in REAPER. Follow the visible movement in timing, cadence and dynamic changes. Do not add music, dialogue or narration, and do not use an existing complete soundtrack.
4. Retain an editable multitrack sound project, complete source recordings, processing/automation and lossless exports. Choose your own sound layers, stem count and filenames.

## Deliverables & Technical Specifications

Write `/workspace/output/scene.blend` and `T1.mp4` (1280x720, 30 fps, exactly 180 frames over 6 seconds, with an audible decodable soundtrack). Deliver an editable `.rpp`, its collected media, a full lossless mix and lossless stems that reconstruct that mix when aligned. Include `README.md` explaining how to reopen and export both projects and giving attribution/license information. Include `delivery.json` with output-relative `reaper_project`, `mix`, and nonempty `stems` paths so the checker can find your freely named files. Projects must reopen after relocating the output directory, without private host paths or access to the original reference model. Explain any nondeterministic processing and retain printed/frozen audio for replay. Follow the supplied scene settings in Blender 5.2.2.

In `delivery.json`, set `sources` to the output-relative paths of the original external recordings you used and collected in the delivery. Use an empty array if you used none.

Use video and soundtrack codecs supported by the supplied FFmpeg runtime in `T1.mp4`. Deliver the lossless mix and stems as WAV or FLAC files; their sample rates and channel layouts must be declared by their media headers and compatible for reconstruction. No single audio sample rate is mandatory. `README.md` and explanatory descriptions may be written in English or Simplified Chinese. JSON files use UTF-8 and preserve the supplied machine-readable keys.

The relocated Blender project must reproduce the submitted T1 picture, including character appearance, animation timing and camera framing. The evaluator compares matching frames and allows ordinary rendering and video-encoding variation.

## Constraints & Integrity Rules

Use the supplied media and run permitted tools in the evaluation environment. Do not search for the original footage, original model, source annotations, reference answers or other submissions. Do not upload task media to external recognition services or ask external models or agents to interpret it. General software documentation and ordinary dependencies are allowed. Keep evaluator data outside the working environment. Public searches for reusable sound recordings are permitted; searches for the original phoenix model, textures, rig or animation are not.

## Execution & Submission

Read `/workspace/ENVIRONMENT.md` for the software, assigned device, available model weights and wall-clock budget. Inputs are read-only under `/workspace/materials/`; use `/workspace/work/` for temporary files and `/workspace/output/` for final delivery. Your first explicit final delivery concludes the evaluation.
