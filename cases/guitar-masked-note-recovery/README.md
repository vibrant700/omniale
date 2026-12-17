# 吉他演奏缺失区间音符还原

[查看展示页](https://vibrant700.github.io/omniale/guitar-masked-note-recovery/) · [素材与署名](../../docs/guitar-masked-note-recovery/ATTRIBUTION.md)

静态页面在 [docs/guitar-masked-note-recovery](../../docs/guitar-masked-note-recovery/) 中，与凤凰重建案例共用排版样式。通过 `python -m http.server 8000 --directory docs` 可在仓库根目录启动本地预览，访问 `/guitar-masked-note-recovery/`。

- 题面和试算器采用固定的 63 个事件编号，起音、单音、多音的分值分别为 20、30、50。
- 模型交付与五段分析来自单独完成的逐音实验，计分采用三项 F1。浏览器按 24 fps 同步显示局部画面。
- 安装 NumPy 并使含 libmp3lame 的 FFmpeg 位于 PATH 后，运行 `python cases/guitar-masked-note-recovery/sonify.py` 即可根据页面的逐音交付重新合成五段试听。如指定 FFmpeg 路径，使用 `--ffmpeg`。
- 变更页面内容后，在同一目录运行 `python cases/guitar-masked-note-recovery/manifest.py` 更新公开文件的 SHA-256 清单。
