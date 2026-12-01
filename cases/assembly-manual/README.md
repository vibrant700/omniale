# 装配录像理解与图解手册

展示页：[assembly-manual](https://vibrant700.github.io/omniale/assembly-manual/)。

培训部门委托智能体观看一段18分31秒的远程指导录像，回答十个问题，再制作带关键截图与可编辑标注的操作手册。输入包括HoloAssist公开变调版录像、十题问题、空白回答模板及来源许可；实际交付包括回答、Word/PDF手册、原截图与标注源文件。

## 当前公开结果

当前页面展示 **GPT-6.2-Sol · xhigh + Codex，59.25／100** 与 **DeepSeek v4.1 Flash · max + Codex，32／100**，可在同页切换查看原始交付与逐项评分，默认展示Sol。

| 项目 | GPT-6.2-Sol xhigh | DeepSeek v4.1 Flash max |
|---|---:|---:|
| 回答事实 | 31.25／50 | 15／50 |
| 时间定位 | 8／10 | 7／10 |
| 手册图文 | 20／40 | 10／40 |
| M02 关键问题覆盖度 | 4／10（2项通过） | 4／10（2项通过） |
| M04 操作可执行性 | 8／10（4项通过） | 4／10（2项通过） |
| M07 标注教学价值 | 6／10（3项通过） | 2／10（1项通过） |
| M08 过程表达清晰度 | 2／10（1项通过） | 0／10（0项通过） |
| 总分 | **59.25／100** | **32／100** |

当前协议为 `2.8-atomic-answer50-time10-manual40`：40条事实、10个时间项、20个手册图文项，共70个0/1判断。事实每项1.25分、时间每项1分、手册每项2分；`总分 = 1.25×ΣF + ΣT + 2×ΣM`。各题最高6分（回答5分＋时间1分），手册四组各10分。不使用partial、错误单位、整体等级或关键错误归零。完整40条事实、20条手册条件、计分边界与设计依据见公开的 `SCORING.zh-CN.md`。

主评GPT-6.1-Sol（high）依据原数据集标注与源画面，判断90分的事实语义和手册图文；既有Gemini 3.1 Pro Preview源音频听音观察作辅助，冲突时以原标注为准。脚本确定10分的时间命中，并做结构、固定权重、资源与已声明哈希检查和汇总，不另计分。二元分数仍包含模型内容判断；权重与通过门槛是设计选择，未进行真人跟做或音视频输入消融。

当前两次实际提交没有唯一主证据或20秒长度要求，时间项从每题原始证据表“源录像时间”列的全部明确区间匹配：任一区间覆盖固定事件中点（端点各容差1秒）即为1。公式为 `s−δ≤m≤e+δ`：`s,e`来自Agent提交，`m=(a+b)/2`来自HoloAssist标注真值区间`[a,b]`，`δ=1秒`是评测设定的容差。多区间、宽区间更易命中；Sol Q04及DeepSeek Q03/Q04存在超过20秒的命中区间。当前结果没有套用未来单一主区间的20秒门槛，公开题面、模板、题包保留实际受测版本。证据描述保留为答题内容和判分依据，不独立重复计分。

| 运行基本情况 | GPT-6.2-Sol xhigh | DeepSeek v4.1 Flash max |
|---|---:|---:|
| 连续任务用时 | 55分11秒（3310.66秒） | 88分16秒（5296.14秒） |
| 工具调用 | 235 | 412 |
| 本地Whisper调用 | 73 | 672 |
| 模型请求与推理强度 | 78次，全部显式xhigh | 210次，全部显式max |
| PDF手册页数 | 8 | 21 |
| 原截图 | 29 | 26 |
| 可编辑SVG标注 | 29 | 25 |

两次运行均使用Official Codex CLI 0.142.4，未设置人为总时长或工具调用次数限制；本地Whisper base.en辅助理解音频，无原生音频输入，求解期间未调用外部模型。运行统计和实际交付依据各自封存记录。可编辑性、导出一致性和基本可读性作为非计分交付检查记录。

## 页面、数据与构建

发布文件位于 `docs/assembly-manual/`，布局名仍为report-v2，URL不变。页面按委托、输入资料、评分规则、受测结果和实际交付组织；交付、十题评分和20项手册判定可在同一结果区域查看。

- `index.html`、`case.css`、`app.js`：展示界面与交互，缓存标记随界面更新。
- `data-v2.json`：保留文件名，当前 `schemaVersion` 为3。顶层包含 `source`、`scoring`、`defaultSystem` 和 `systems`；默认 `sol62-xhigh`，当前公开两个结果。
- `scoring.weights`：`{answer:50,time:10,manual:40}`；逐题含四个事实项和一个T，`scores`为 `answer/time/total`，每题满分6分。`result.groups`以同样三组汇总。
- `systems[systemId].manual`：`items`保存20个固定ID的0/1判断、权重2、页码与图文依据；`dimensions`每组固定5个 `itemIds`，通过数乘2，满分10分。原始 `delivery` 与非计分 `deliveryChecks` 分别保存下载资源和交付检查。
- `execution-v2.json`：保留原有运行数据与schema 2，按相同 `systems[systemId]` 键组织统计和步骤；节选保留原始 `itemId`，不公开未审核原始运行日志。
- `TASK.zh-CN.md`、`questions.md`、`answers-template.md`：实际受测委托与模板；`SCORING.zh-CN.md`为当前完整评分说明。
- `public-task.zip`：实际受测题面、问题、空白模板、录像下载说明及来源许可，不含标答、评分材料或大体积录像。
- `results/sol62-xhigh/`、`results/deepseek41flash-max/`：各自原始 `manual.pdf`、`manual.docx`、`answers.md`、`editable-delivery.zip`，以及 `pages/`和 `review/`预览；原交付不随评分更新改写。

`docs/assembly-manual/`的数据是公开展示的权威来源，`cases/`不重复保存另一份公开结果。界面源文件位于 `report-v2-template/{index.html,case.css,app.js}`。`build_report_v2.py`验证schema 3评分数据、schema 2运行数据、70项0/1值、固定权重、汇总、资源路径与已声明资产哈希，再恢复模板，不调用API或改写分数。

在仓库根目录运行：

```sh
python cases/assembly-manual/build_report_v2.py
```

静态页面无需前端构建依赖。在 `docs/`下启动HTTP服务，访问 `/assembly-manual/`预览；直接用 `file://`打开会影响JSON和Markdown加载。交付与预览使用相对路径，完整录像通过GitHub Release提供。

## 增加后续模型与发布

新增模型时保留当前结果，以稳定的新 `systemId`加入 `data-v2.json.systems`，并在 `execution-v2.json.systems`加入同名条目。实际交付、页面预览和评分图组放在独立的 `results/<systemId>/`目录并更新引用。逐项完成相同协议的评分和资源核验后再加入公开结果，不用空卡片或虚构分数占位；改变默认展示时同步更新两个数据文件的 `defaultSystem`。

`build_case_page.py`、`build_luna_page.py`、`build_xhigh_page.py`、`build_strict_manual_page.py`、`keep_xhigh_results.py`及旧模板属于历史构建记录，不得覆盖当前页面和数据。`reweight_5050.py`是历史本地换权重脚本，不用于当前构建或发布，也不应加入发布提交；当前结果必须保留逐项原子裁定，不能用旧等级机械换算。

发布前核对JSON结构与分数汇总、全部相对资源、录像播放、模型切换、PDF/Word下载及桌面和移动布局。仅发布审核后的题面、实际交付、评分依据与执行节选，不公开凭据、宿主路径、私有原始标注或未审核日志。

录像许可为CDLA-Permissive-2.0，来源声明和许可随题包保留；本案例不表示经过原数据集作者审核。
