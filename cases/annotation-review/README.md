# OmniALE 标注核对

网页由本仓库的 GitHub Pages 发布，页面文件位于 `docs/annotation-review/`。五路复盘、双中单、装配手册和架子鼓修复合计 70 个核对单元。

核对记录保存在当前浏览器。从其他地址迁移记录时，在原页面导出 JSON，再到新页面导入。

在 Windows 上用现有 api-nju 工作区重建标注清单和媒体。

```powershell
node cases/annotation-review/build.mjs "<api-nju 工作区路径>"
```

追加 `--assembly-only` 或 `--drum-only` 可单独重建对应题目。核对片段由工作区里的题包、原始素材和 Shotcut FFmpeg 生成。

王者荣耀片段取自 KPL 官播和选手视角。装配片段取自 HoloAssist 的变调语音视频 `z057-june-28-22-rashult_assemble`，数据许可为 CDLA-Permissive-2.0。架子鼓参考原声来自 Daniel Glass 的 Drumeo 演示。 [HoloAssist](https://holoassist.github.io/) · [许可全文](../../docs/annotation-review/CDLA-Permissive-2.0.txt) · [架子鼓原片](https://www.bilibili.com/video/BV1h5411b7CF?p=34)
