# Crossing | T1 跨障、提箱与砸落

[有声成片](T1.mp4) · [Blender 场景](scene.blend) · [REAPER 工程](Audio/Crossing.rpp) · [无损总混](Audio/Print/Crossing_Mix.wav) · [对象与文件索引](delivery.json)

全片为 T1 固定机位单镜头。画面为 1280 × 720 H.264，恒定 30 fps，0 至 209 帧共 7.000 秒。声音为 48 kHz 双声道 AAC。画面与声音均从零开始，第 `f` 帧对应时间 `f/30` 秒、音频样本 `1600 × f`。文件索引中的路径相对本目录，移动工程时请保留 `Audio` 下的目录结构。

## 三维工程

使用 Blender 5.3.0 / Cycles，AgX，32 采样，自适应阈值 0.03，最多 5 次反弹，OpenImageDenoise。制作时使用 RTX 4090 D / OptiX。场景单位为米，Z 向上，向 +X 行进，X = 0 为材质分界。T1 是活动相机，I1、I2、I3 仅作校核。三盏圆盘面光源的位置、尺寸及功率采用给定配置，光源形状与朝向依据参考画面的阴影和反光选定。

打开 `scene.blend` 即可渲染。网格、程序化材质、动作和灯光都在文件内，无外置贴图、脚本或模拟缓存依赖。打开时视口处于相机视图，叠加层关闭。编辑姿态时可用 `Shift+Alt+Z` 打开叠加层，在大纲视图中选中骨架并切换到 Pose Mode。

- `05   /   Unit` 中的装甲、关节、手指及鞋底按三路参考中的轮廓和关节位置重建。48 个可见网格刚性绑定到对应骨骼。`UNIT  /  Kinematics` 的 `Pelvis` 骨头起点为骨盆中心。左右以角色自身为准，`.R` 为抓取侧。
- `Unit / Crossing - grip - cast` 动作利用脚底和右腕目标求解关节，再烘焙为可编辑的局部姿态关键帧。可在 Dope Sheet / Graph Editor 中按骨骼选择通道，或用 NLA Editor 叠加局部修正。
- `04   /   Payload` 中的 `MetalCrate` 使用 `Cargo / Lift - flight - recoil` 动作，含平移与四元数旋转。提手横梁和两根立柱是其子物体。飞行与触地姿态按三视图拟合并已关键帧化。抓持段手腕和提手用关键帧对齐，改动 126 至 152 帧的轨迹时需同步调整右臂与箱体。
- `03   /   Test range` 包含钢板、湿砾石与水面反射、标线、矮梁及支座。材质在 Shader Editor 内可改。`delivery.json` 列出实际渲染表面，右手包含掌部、四指和拇指的全部指节。

## 动作与声音

| 帧 | 画面与拟音定位 |
| --- | --- |
| 17 / 39 / 60 | 右、左、右脚压上钢板，先是脚跟及承重声，随后锁扣和钢板余振 |
| 74 / 97 | 左右脚依次高抬跨梁，驱动与气流加强，无撞梁声 |
| 84 / 106 | 左、右脚落入湿砾石，低频承重、颗粒散落及少量溅水 |
| 115 / 122 | 靠近支座，两次短步调整重心 |
| 126 / 142 / 152 | 右手锁紧、提至最高点、下掷松手，指节、提手、承载和泄压分别定位 |
| 162 / 178 / 190 | 箱体首撞、反弹后再撞、翻落停住，保留短促的提手及箱壁衰减 |

使用 REAPER 7.86（Linux x86-64）。打开 `Audio/Crossing.rpp`，展开 8 个彩色文件夹可编辑 86 条子轨上的 173 个独立片段。`Audio/Sources` 是工程直接引用的逐事件 WAV，`Audio/Originals` 是用过的原始录音及随包说明。无需第三方插件、网络或外部采样库。

机械驱动、活塞、扣锁、钢板与箱壁模态、承重低频、气流、石子及反射均通过本地信号合成和采样处理制作。每一步的时长、力度、频率和尾音分别设计，驱动音调参考关节速度。逐帧取足、躯干、前臂、手掌、提手或箱体的世界位置，以 T1 投影的水平偏移设置声像，以相机距离设置增益，再按动作调节宽度与电平。无音乐、对白或旁白。

轨道的 Pan / Volume 包络可在 `Trim/Read` 中显示和编辑。07 的总线音量包络只修整首撞的峰值和衰减。08 是用自制双声道早期反射和短衰减脉冲卷积得到的独立湿声。`ER_` 对应同名干声，改动时序时一并移动。

| REAPER 文件夹 | `Audio/Stems/` 文件 | 内容 |
| --- | --- | --- |
| 01 DRIVE | `01_Drive.wav` | 动力组、双腿传动、脱扣、跨步排气及机架回位 |
| 02 STEEL | `02_Steel.wav` | 钢板区脚步、金属撞击、板面共振 |
| 03 WET GRAVEL | `03_Wet_gravel.wav` | 湿地脚步、减震、碎砾与水花 |
| 04 MANIPULATOR | `04_Manipulator.wav` | 右臂伸出、提升、下压、回收及阀门 |
| 05 GRIP | `05_Grip.wav` | 手指开合、横梁咬合、脱离支座与松手 |
| 06 FLIGHT | `06_Flight.wav` | 掷落和回弹时的空气位移、提手颤动 |
| 07 CRATE | `07_Crate_hits.wav` | 三次着地、箱角与外壳、提手余振、碎砾和刮擦 |
| 08 SPACE | `08_Space.wav` | 各组独立的双声道反射尾声 |

总混与 8 个分轨均为 48 kHz、双声道、32 位浮点 WAV，各 336000 个采样帧。将 8 轨全部对齐零点，保持原立体声、0 dB 推子、居中平衡、不归一化、不加效果即可还原总混，勿再叠加总混文件。实测双精度求和与 `Crossing_Mix.wav` 的最大绝对样本误差为 `5.96e-8`。总混约 −18.7 LUFS-I、−1.8 dBTP。

## 重新输出

以下示例从 `submission` 目录执行，假设软件在 `PATH` 中。建议在工作副本中操作，避免覆盖交付的总混。

1. 在 Blender 的 Preferences > System 中选好 Cycles 设备（无可用 GPU 时在 Render Properties 改用 CPU），确认 T1，执行 Render Animation。下方命令也可生成 `T1/shot_0000.png` 至 `T1/shot_0209.png`。

   ```bash
   blender -b scene.blend -o //T1/shot_ -s 0 -e 209 -a
   ```

2. REAPER 已设置输出到工程旁的 `Print/Crossing_Mix.wav`。所有文件夹保持开启，执行 File > Render 或以下命令。若单独重导分轨，每次只保留一个编号文件夹开启、静音其余七个，渲染 **Master mix** 到相应文件。范围始终为 0 至 7.000 秒，无附加尾段，关闭归一化及抖动，格式 WAV / 32-bit float / stereo / 48000 Hz。完成后恢复全部文件夹。

   ```bash
   reaper -nosplash -newinst -renderproject "$PWD/Audio/Crossing.rpp"
   ```

3. 本片使用 FFmpeg 4.2.7 的 libx264 编码画面，FFmpeg 7.0.2 编码 AAC 并封装，以下可统一使用 FFmpeg 7.0.2。临时静音流写入 `T1/`，新成片输出为 `T1_rebuild.mp4`。请用 7.0.2 做最后封装，以免旧版把 AAC 编码预卷计入容器总时长。

   ```bash
   ffmpeg -framerate 30 -start_number 0 -i T1/shot_%04d.png \
     -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709 \
     -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
     -c:v libx264 -threads 3 -preset slow -crf 14 -pix_fmt yuv420p \
     -an -movflags +faststart T1/picture.mp4
   ffmpeg -i T1/picture.mp4 -i Audio/Print/Crossing_Mix.wav \
     -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -ar 48000 -ac 2 \
     -movflags +faststart T1_rebuild.mp4
   ```

## 来源与许可

外源音频使用下列 OpenGameArt 发布页的 **[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)** 版本。所有用过的原文件都保留在 `Audio/Originals/` 下的相应作者目录。加工包括选段、变速变调、滤波、瞬态及包络处理、分层和反射。下表中编号均为原文件名后缀。

| 发布页、作者及许可 | 原文件 | 工程用途 |
| --- | --- | --- |
| [Sci-Fi Sounds (1.0)](https://opengameart.org/content/sci-fi-sounds) · [Kenney](https://www.kenney.nl/) · CC0 1.0 | `Kenney/engineCircular_002.ogg`、`impactMetal_*.ogg`（000、002、003、004），附 `License.txt` | `Pump_idle` 的电机层、`Suspension`、`Case` |
| [Metal Impact Sounds](https://opengameart.org/content/metal-impact-sounds) · Brian MacIntosh（BMacZero）· CC0 1.0 | `Brian_MacIntosh/` 中的 `bing1.wav`、`bong1.wav`、`clink1_0.wav`、`thud2.wav`、`thud3.wav` | `Heel`、`Ring`、`Settle`、`Handle_bite`、`Handle_wobble`、`Seat_release`、`Bail_launch`、`Corner`、`Handle_ring`、`Flat_stop` |
| [42 Snow and Gravel Footsteps](https://opengameart.org/content/42-snow-and-gravel-footsteps) · Corsica_S 录制，Iwan Gabovitch（qubodup）经授权剪辑并以 CC0 1.0 发布 | `Corsica_S/Corsica_S-Walking_on_snow_covered_gravel_*.flac`（02、03、05、06、08、11、16、18），附 `readme.txt`（原录音编号 28661、28662） | `Gravel`、`Crushed`、`Final_scrape` |
| [6 Short Water Splashes](https://opengameart.org/content/6-short-water-splashes) · ezwa / pdsounds.org 录制，qubodup 剪辑 · CC0 1.0 | `ezwa/water_splash-*.flac`（01、02、03、05、06），附 `info.txt` | `Splash`、`Spatter` |

随附的素材署名说明将视觉原作列为 Jungle Jim 的 [Robot Police Unit (animated)](https://sketchfab.com/3d-models/robot-police-unit-animated-36bc284bf5b84a6597db8f6db053c095)，许可为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本次仅以提供的三机位无声录像及配置为依据，重新搭建网格、材质、骨骼、场地、箱体和动作，制作 T1 画面与拟音。未使用原始模型或原工程。遮挡区域的几何、纹理和关节姿态为观察重建。
