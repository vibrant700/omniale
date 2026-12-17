# 吉他演奏缺失区间音符还原

## 演奏与录音

《El viaje》由 Astor Piazzolla 作曲、Gary Ryan 改编，[Damien Kelly 演奏](https://www.youtube.com/watch?v=EGKKyAVJ27U)。五段演示视频来自经过遮蔽处理的题目输入，保留前后约 1.25 秒的演奏，缩放至 1008 × 810 像素。双手特写由浏览器裁切同一画面。

音频来源为 [GAPS](https://aim-qmul.github.io/GAPS/) 的[含音频发行版](https://huggingface.co/datasets/xavriley/GAPS)，编号为 `294_BSswc`。该来源对录音的使用限定为获授权的非商业研究。作品、改编、录音和录像的权利仍归各自权利人所有。标注许可不覆盖这些媒体。页面演示不授予原始媒体的再分发许可。

## 标注

Xavier Riley、Zixun Guo、Drew Edwards、Simon Dixon 发布的 [GAPS (Guitar-Aligned Performance Scores) Dataset, v2](https://doi.org/10.5281/zenodo.17152440) 提供演奏标注，采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。评测取五个指定区间的新起音，按相邻起音间隔短于 100 ms 分组并去重音高。衍生标注沿用相同许可。页面仅列出区间、空白事件编号和评测统计。

## 模型预测与历史回算

逐音预测来自 Astra 6.3 在 Codex 中提交的 `reconstructed_notes.json`。五个 MP3 由预测音高、起音和止音合成，未使用演奏录音采样。回算借助参考起音将预测对齐到 63 个编号，程序分别计算起音、单音与多音得分。试听、音高图和逐段解读用于说明模型交付。
