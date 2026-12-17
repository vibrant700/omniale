# Guitar transcription environment

The unified `omniale:v1.0` image runs Ubuntu 22.04 with one assigned NVIDIA GPU and a five-hour wall-clock budget. This task runs headlessly. Use FFmpeg and FFprobe for media access and Python 3.12 with NumPy, SciPy, OpenCV and librosa for analysis. Only the approved local models mounted read-only at `/models/` are available for inference. No model download is required.

Read the task in `/workspace/instruction.md`. Treat `/workspace/materials/` as read-only. Use `/workspace/work/` for intermediate data and place the final JSON file in `/workspace/output/`. No external task-solving services or source lookup are permitted. Your first final delivery ends the run.
