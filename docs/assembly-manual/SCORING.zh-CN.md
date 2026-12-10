# 装配录像与图解手册评分

- 回答事实 50 分。逐题核对四条结构化事实。全对得 5 分。
- 事件时间定位 30 分。57 个事件按题号、角色、模态和出现次序匹配。tIoU ≥ 0.5 算命中。每题按命中比例计最多 3 分。同一事件分行提交时，按区间并集计算 tIoU，重叠只计一次，间隙不计入时长。真值由多个原始片段组成时，同样按并集计算。
- 图解手册 20 分。逐页检查实际 PDF 的图文和标注。20 个独立条件各计 1 分。

Hydrogen（gemini-4-hydrogen，HIGH，单轮）评手册。四组各 5 项，合计 20 分。代码部分和手册部分均在交付硬门控通过后计分。

[完整规则](https://github.com/wang-jiahao/OmniALE/blob/main/tasks/assembly-manual/tests/scoring-standard.md)
