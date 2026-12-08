import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const output = fileURLToPath(new URL('../../docs/annotation-review/', import.meta.url));
const root = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(output, '../..');
const tasksRoot = path.join(root, 'work/omniale-materials-source-20261207/tasks');
const sourceRoot = path.join(root, 'work/server-upload-20261203/sources');
const ffmpeg = path.join(root, 'work/media-runtime/shotcut/Shotcut/ffmpeg.exe');
const read = (slug, name) => JSON.parse(fs.readFileSync(path.join(tasksRoot, slug, 'tests/ground_truth', name), 'utf8'));
const file = (slug, name) => path.join(sourceRoot, slug, 'materials', name);
const mediaPath = name => path.join(output, 'media', name);
const run = args => {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-v', 'error', ...args], { maxBuffer: 260 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(result.stderr?.toString() || String(result.error));
  return result.stdout;
};

const rate = 48000;
const channels = 2;
const bytesPerSecond = rate * channels * 2;
function decodeAudio(slug, name) {
  return run(['-i', file(slug, name), '-vn', '-ac', String(channels), '-ar', String(rate), '-f', 's16le', '-']);
}
function writeWav(pcm, start, end, filename) {
  const data = pcm.subarray(Math.round(start * rate) * channels * 2, Math.round(end * rate) * channels * 2);
  if (data.length !== Math.round((end - start) * rate) * channels * 2) throw new Error('Audio length mismatch: ' + filename);
  const header = Buffer.alloc(44);
  header.write('RIFF', 0); header.writeUInt32LE(data.length + 36, 4);
  header.write('WAVEfmt ', 8); header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(rate, 24); header.writeUInt32LE(bytesPerSecond, 28);
  header.writeUInt16LE(channels * 2, 32); header.writeUInt16LE(16, 34);
  header.write('data', 36); header.writeUInt32LE(data.length, 40);
  fs.writeFileSync(filename, Buffer.concat([header, data]));
}
const round = (number, digits = 3) => Number(number.toFixed(digits));
function audioClip(pcm, id, start, end, label, focus, sourceName = 'commentary.m4a') {
  const name = id + '.wav';
  writeWav(pcm, start, end, mediaPath(name));
  return { id, kind: 'audio', label, src: 'media/' + name, origin: start, offset: 0, sourceName, focus, end };
}
function videoClip(slug, id, sourceName, start, end, label, focus, offset = 0, pcm = null) {
  const name = id + '.mp4';
  const audioName = mediaPath(id + '-temp.wav');
  if (pcm) writeWav(pcm, round(start + offset), round(end + offset), audioName);
  const destination = mediaPath(name);
  const args = ['-y', '-ss', String(round(start + offset)), '-i', file(slug, sourceName)];
  if (pcm) args.push('-i', audioName);
  args.push('-map', '0:v:0');
  if (pcm) args.push('-map', '1:a:0', '-c:a', 'aac', '-b:a', '192k');
  else args.push('-an');
  args.push('-t', String(round(end - start)), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-threads', '4', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', destination);
  try { run(args); } finally { if (pcm) fs.rmSync(audioName, {force: true}); }
  return { id, kind: 'video', label, src: 'media/' + name, origin: start, offset, sourceName, focus, end };
}

function buildDrumTask() {
  const slug = 'drum-av-repair';
  const referenceRoot = path.join(root, 'work/drum-av-repair-v2/private');
  const audio = path.join(referenceRoot, 'test_reference.wav');
  const reference = JSON.parse(fs.readFileSync(path.join(referenceRoot, 'injection_manifest.json'), 'utf8'));
  const hash = filename => createHash('sha256').update(fs.readFileSync(filename)).digest('hex');
  if (hash(audio) !== reference.sha256['private/test_reference.wav']) {
    throw new Error('Drum reference audio does not match the original manifest');
  }
  const checklistName = 'event_checklist_50.json';
  const checklist = read(slug, checklistName);
  const pcm = run(['-i', audio, '-vn', '-ac', String(channels), '-ar', String(rate), '-f', 's16le', '-']);
  const groups = [];
  const units = [];
  for (const [group, region] of Object.entries(checklist.regions)) {
    groups.push({id: group, support: region.support_sec});
    for (const item of region.items) {
      const id = slug + '-' + item.id;
      const ms = Math.round(item.test_sec * 1000);
      const window = [(ms - 80) / 1000, (ms + 80) / 1000];
      const isRelisten = item.id === 'E3_C10';
      const playback = isRelisten ? [33.760, 33.880] : window;
      const label = isRelisten ? '复听区间' : '±80 ms 标注区间';
      const clip = audioClip(pcm, id, ...playback, label, playback, '参考原声');
      clip.windowOnly = true;
      units.push({
        id, group, title: item.id + ' · ' + item.test_sec.toFixed(3) + ' 秒',
        type: '击打听辨', source: checklistName + ' · ' + item.id,
        focus: item.desc,
        media: [clip],
        fields: [{
          id: 'audible-onset', kind: 'listening', label: '区间内是否听到起音', value: window,
          statusLabels: {pass: '听到', revise: '未听到', unsure: '不确定'}
        }]
      });
    }
  }
  if (groups.length !== 5 || units.length !== 50 || new Set(units.map(unit => unit.id)).size !== 50) {
    throw new Error('Expected 5 drum regions and 50 distinct scored hits');
  }
  return {slug, name: '架子鼓修复', clock: '题目视频时码', groups, units};
}

function writeReviewData(tasks) {
  const data = {version:'2026-12-07', tasks};
  fs.writeFileSync(path.join(output, 'data.js'), 'window.REVIEW_DATA = ' + JSON.stringify(data, null, 2) + ';\n');
  console.log('Complete', tasks.map(task => task.name + ' ' + task.units.length).join(', '));
}

const players = {xuanran: '轩染', zhongyi: '钟意', changsheng: '长生', yinuo: '一诺', dashuai: '大帅', xiangyu: '向鱼'};
const titles = {
  xuanran: '轩染闪现躲大', zhongyi: '钟意被集火', changsheng: '长生残局收割',
  yinuo: '一诺借兵线回复', dashuai: '大帅盾山合体',
  'xiangyu-peel': '向鱼火舞拆火', 'changsheng-freeze': '长生蓝区冰冻',
  'xiangyu-entry': '向鱼卡深位并切入', 'changsheng-protect': '长生保护一诺'
};
const boundaries = {
  xuanran: ['665.0–665.9 / 669.4–669.9', '从「然后他立马……」至「达摩的一个大招」。'],
  zhongyi: ['361.2–361.8 / 364.6–365.2', '从「直接主动冲上去」起，覆盖集火击杀。'],
  changsheng: ['705.0–705.9 / 708.5–709.2', '确认上一句轩染与「然后接着就是长生过去」的分界，结束应包含「残局收割」。'],
  yinuo: ['822.7–823.1 / 827.7–828.3', '从兵线出现前的伤害描述至借兵线回复及「百分之一」。'],
  dashuai: ['811.4–811.8 / 812.6–813.1', '核对明确的盾山合体分句。'],
  'xiangyu-peel': ['158.7–159.2 / 160.1–160.6', '核对「就是因为火舞的拆火」的完整分句。'],
  'changsheng-freeze': ['558.6–559.3 / 561.2–561.7', '核对「临危不乱，这一个冻」，同时确认回放点评与实时操作的时间差。'],
  'xiangyu-entry': ['701.1–701.6 / 702.0–702.4', '从「向鱼卡得很深」听到「火舞来了」，核对向鱼从深位站位到实际切入的操作。'],
  'changsheng-protect': ['709.9–710.3 / 715.7–716.2', '重点听叠声中的首个相关喊名「又是长生」，确认后续完整因果点评。']
};
const priority = new Set(['changsheng', 'xiangyu-peel', 'changsheng-protect', 'changsheng-freeze']);
const assemblyOnly = process.argv.includes('--assembly-only');
const drumOnly = process.argv.includes('--drum-only');
const savedTasks = assemblyOnly || drumOnly
  ? JSON.parse(fs.readFileSync(path.join(output, 'data.js'), 'utf8').trim().slice('window.REVIEW_DATA = '.length, -1)).tasks
  : [];
if (drumOnly) {
  writeReviewData([...savedTasks.filter(task => task.slug !== 'drum-av-repair'), buildDrumTask()]);
  process.exit(0);
}
const tasks = savedTasks.filter(task => !['assembly-manual', 'drum-av-repair'].includes(task.slug));
if (!assemblyOnly) {
for (const [slug, name, estimate] of [['coach-review', '五路复盘', '25–35 分钟'], ['mid-duel', '双中单', '20–30 分钟']]) {
  const rule = read(slug, 'structured-av.json');
  const anchors = read(slug, 'sync-anchors.json');
  const base = rule.audio_clock;
  const pcm = decodeAudio(slug, 'commentary.m4a');
  const units = [];
  for (const node of rule.nodes) {
    const id = slug + '-' + node.id;
    const speech = [node.speech_start_s[0], node.speech_end_s[0]];
    const action = node.event_window_s;
    const player = node.event_views[0];
    const offset = anchors.source_offsets_s[player];
    const audio = audioClip(pcm, id + '-speech', Math.max(0, Math.floor(speech[0] - 4)), Math.ceil(speech[1] + 4), '官播解说原声', speech);
    const video = videoClip(slug, id + '-action', player + '.mp4', Math.floor(action[0] - 3), Math.ceil(action[1] + 3), players[player] + '视角 · 实际操作', action, offset);
    units.push({
      id, title: titles[node.id], type: '解说节点', priority: priority.has(node.id),
      source: 'structured-av.json · nodes/' + node.id,
      focus: boundaries[node.id][1], media: [audio, video],
      note: node.id === 'xiangyu-entry'
        ? '人工复核后的完整解说区间为 ' + speech.join('–') + ' 秒。'
        : '既有听辨边界范围（起点 / 终点） ' + boundaries[node.id][0] + ' 秒',
      fields: [
        {id: 'speech-start', label: '解说起点', kind: 'time', value: speech[0], player: audio.id, question: '首个属于该节点的话语从何时开始？'},
        {id: 'speech-end', label: '解说终点', kind: 'time', value: speech[1], player: audio.id, question: '该节点完整语义在何时结束？'},
        {id: 'player', label: '亮框对象', value: node.acceptable_player_sets.map(set => set.map(p=>players[p]).join('、')).join(' 或 '), question: '解说指向的选手是否正确？'},
        {id: 'statement', label: '解说事实', value: node.fact, question: '听到的具体语义与现有事实是否一致？'},
        {id: 'action', label: '画面操作及时间范围', kind: 'range', value: action, player: video.id, question: '该视角在这段范围内能否看到与解说对应的实际操作？'}
      ]
    });
    console.log('Prepared', id);
  }
  tasks.push({slug, name, estimate, clock: players[base.replace('.mp4','')] + '基准视角 / 发放后的官播音轨', units});
}
}

const slug = 'assembly-manual';
const timeReference = read(slug, 'time-events.json');
const allEvents = new Map(timeReference.questions.flatMap(q => q.events).map(event => [event.id, event]));
const atoms = read(slug, 'fact-and-manual-atoms.json').answer_atoms;
const sourceBytes = fs.readFileSync(path.join(root, 'work/holoassist-task-design/selected-z057/source_annotation.json'));
if (createHash('sha256').update(sourceBytes).digest('hex') !== timeReference.sourceAnnotationSha256) {
  throw new Error('HoloAssist annotations differ from the evaluator reference');
}
const sourceEvents = new Map(JSON.parse(sourceBytes).events.map(event => [event.id, event]));
const questionText = fs.readFileSync(path.join(tasksRoot, slug, 'environment/materials/questions.md'), 'utf8');
const questions = new Map([...questionText.matchAll(/^## (Q\d{2}) (.+)\r?\n([\s\S]*?)(?=^## Q\d{2} |$(?![\s\S]))/gm)]
  .map(([, id, title, text]) => [id, {id, title, text:text.trim()}]));
const assemblyPcm = decodeAudio(slug, 'recording.mp4');
const unitDefs = [
  {
    ids:['Q01-T03'], title:'Q01 · 底层托盘提醒', priority:true, bounds:[565, 579],
    focus:'听清底层托盘提醒，并核对它是否对应这时的另一次拿盘。',
    meaning:{'Q01-T03':[557,279]}, facts:{'Q01-F2':[557,279]}
  },
  {
    ids:['Q01-T04'], title:'Q01 · 撤下已装托盘', priority:true, bounds:[569, 591],
    focus:'对照早先选盘、附近另一次拿盘、返工指导和后续拆盘，核对指导所指的对象。',
    clips:[
      ['early', 445, 457, '早先选盘', [450.012,450.953]],
      ['removal', 604, 613, '实际拆离托盘', [607.710,608.971]]
    ],
    meaning:{'Q01-T04':[221,557,279,281]},
    facts:{'Q01-F1':[221,557,279,281], 'Q01-F3':[281,285,287,301]}
  },
  {
    ids:['Q02-T04'], title:'Q02 · 拆开、翻转、对齐', bounds:[41, 79],
    focus:'先看首次翻转，再对照上方半框的纠正指令，依次核对拆开、翻转和对齐。',
    meaning:{'Q02-T04':[24,26,27,28,29]}, facts:{'Q02-F1':[21,22,24,26,27,28,29]}
  },
  {
    ids:['Q04-T05'], title:'Q04 · 取扳手、插入、紧固', bounds:[502, 520],
    focus:'核对这一次改用扳手的指导和实际响应。',
    meaning:{'Q04-T05':[247,246,248,249,250]}, facts:{'Q04-F3':[247,246]}
  },
  {
    ids:['Q09-T01','Q09-T02'], title:'Q09 · 第一次提醒与扳手插入', bounds:[1029, 1048],
    focus:'对照第一次提醒前的紧固、两次插扳手动作和第二次提醒，核对动作发生在哪一阶段。',
    meaning:{'Q09-T01':[518,519], 'Q09-T02':[519,754,522,524]}, facts:{'Q09-F1':[519,754,522,524]}
  },
  {
    ids:['Q09-T03','Q09-T04'], title:'Q09 · 追加提醒与第二把扳手', bounds:[1033, 1056],
    focus:'比较两次提醒的措辞，并查看追加提醒后是否拿取并放入第二把扳手。',
    meaning:{'Q09-T03':[519,523,524], 'Q09-T04':[522,523,524,526,760]},
    facts:{'Q09-F2':[519,523,524], 'Q09-F3':[522,524,526], 'Q09-F4':[526,760]}
  },
  {
    question:'Q03', title:'Q03 · 放下托盘后改拿半框', bounds:[309, 320], focusRange:[314.092, 316.086],
    focus:'原数据把放下托盘和拿起半框分开标注。本题把它们作为同一次换件响应。',
    checks:[
      {id:'Q03-T05-review', label:'Q03-T05 · 连续换件', kind:'range', value:[314.092,316.086],
        question:'原片能否看到这两步构成同一次换件？如果连续但起止需要调整，请填写新区间。如果动作关系有误，请在说明里指出。',
        evidence:[146,632,149]}
    ]
  },
  {
    question:'Q06', title:'Q06 · 转动架体与长侧面', bounds:[772, 794], focusRange:[777.465, 791.898],
    focus:'原数据记录了旋转、放置和长侧面指令。请核对本题合并的响应区间及手册中能指认的支撑面。',
    checks:[
      {id:'Q06-T05-review', label:'Q06-T05 · 连续转放', kind:'range', value:[777.710,783.569],
        question:'转动并放下整个架体是否构成同一次响应？这个区间是否应在后一次重新放置之前结束？',
        evidence:[393,394,716,397]},
      {id:'M07-03-review', label:'M07-03 · 长侧面的图示依据', value:'原片画面足以指认指导所说的长侧面。',
        question:'听完长侧面指令后，画面能否确定图示应指向哪一面？能辨认时可记下对应秒数。',
        evidence:[394,716,395,397]}
    ]
  },
  {
    question:'Q07', title:'Q07 · 对齐和插入是否为同一轮', bounds:[949, 963], focusRange:[951.792,954.625],
    focus:'原数据分别标了对齐螺丝和插入螺丝，两处的纠正说明都要求先装支架。',
    checks:[
      {id:'Q07-T03-review', label:'Q07-T03、Q07-F4、M08-03 · 同一轮尝试', kind:'range', value:[951.792,954.625],
        question:'对齐和插入是否针对同一处连接，适合合算一轮？如果中途换了连接点或出现了另一轮操作，请说明。',
        evidence:[732,731,473]}
    ]
  },
  {
    question:'Q08', title:'Q08 · 装好与口头干预的证据', bounds:[634, 651], focusRange:[637.2, 644.602],
    focus:'原数据在两次掉落之间标为 assemble。画面是否足以证明装妥，以及这轮是否有口头干预，需要看听原片。',
    checks:[
      {id:'Q08-F3-review', label:'Q08-F3、M08-04 · 安装状态', value:'两次掉落之间能确认重新安装的尝试，装妥状态仍需画面支持。',
        question:'第二次掉落前，支架是否已固定到位？如果画面能确认，请写下时码及可见依据。',
        evidence:[315,316,317,318,319]},
      {id:'Q08-speech-review', label:'Q08 原题 · 口头干预', value:'这段动作链暂未确认对应的口头干预。',
        question:'请播放整段并听原声。有针对掉落或恢复的口头指导时，请记录原话和时码。听不清可选「不确定」。',
        evidence:[]}
    ]
  },
  {
    question:'Q10', title:'Q10 · 推入方向、换件与到位', bounds:[736, 764], focusRange:[738.829,757.487],
    focus:'原转录写的是推到尽可能深处，后段原动作标注是拿托盘和装配。请核对表述和评分所需的完成程度。',
    checks:[
      {id:'Q10-F2-review', label:'Q10-F2 · 「放到底」的含义', value:'「放到底」可作为沿插入方向推到尽可能深处的等价表述。',
        question:'听原句并看推进方向。现有答案允许「放到底」，这个措辞是否足以表达该要求？',
        evidence:[374,380,714]},
      {id:'Q10-T05-review', label:'Q10-T05、Q10-F4 · 换件和开始放入', kind:'range', value:[750.707,757.487],
        question:'区间是否覆盖从手持支架到改拿托盘并开始放入的一次连续响应？若只有拿取或接近，请在说明里指出。',
        evidence:[558,381,382,383]},
      {id:'M08-05-review', label:'M08-05 · 两只托盘是否均到位', value:'这段至少有一次取盘或放盘尝试。两只托盘是否都已到位，需要独立画面支持。',
        question:'结合提醒前后的原片，能否确认两只托盘都到位？若能，请记下分别显示哪只托盘以及对应秒数。',
        evidence:[374,714,381,382,383,385]}
    ]
  }
];
const attributeLabels = {
  Transcription:'原转录', sequence:'这句针对的事件', Verb:'动作', Noun:'对象', Adjective:'对象限定',
  'Action Correctness':'动作判定', 'Incorrect Action Explanation':'纠错说明',
  'Incorrect Action Corrected by':'对应纠正事件'
};
const assemblyUnits = [];
for (const def of unitDefs) {
  const events = (def.ids || []).map(id => allEvents.get(id));
  if (events.some(e => !e)) throw new Error('Unknown event');
  const supplementary = Boolean(def.checks);
  const id = slug + '-' + (def.ids?.[0] || def.question + '-source-gap');
  const combinedRange = def.focusRange || [events[0].reference.start, events.at(-1).reference.end];
  const video = videoClip(slug, id + '-recording', 'recording.mp4', ...def.bounds, '装配原片 · 声画', combinedRange, 0, assemblyPcm);
  const clips = [video, ...(def.clips || []).map(([suffix,start,end,label,focus]) =>
    videoClip(slug, id + '-' + suffix, 'recording.mp4', start, end, label, focus, 0, assemblyPcm))];
  const evidence = {};
  for (const sourceId of new Set([...events.flatMap(event => event.sourceEventIds),
    ...Object.values(def.meaning || {}).flat(), ...Object.values(def.facts || {}).flat(),
    ...(def.checks || []).flatMap(field => field.evidence)])) {
    const {label, start, end, attributes} = sourceEvents.get(sourceId);
    const clip = clips.find(item => item.origin <= start && item.end >= end);
    if (!clip) throw new Error('Missing original footage for ' + id + ' #' + sourceId);
    evidence[sourceId] = {
      modality:label === 'Conversation' ? '语音' : '画面', range:[start,end], player:clip.id,
      attributes:Object.entries(attributeLabels).flatMap(([key, name]) => {
        const value = attributes[key];
        if (!value || value === 'none') return [];
        return [[name, ['sequence', 'Incorrect Action Corrected by'].includes(key) ? '#' + value : value]];
      })
    };
  }
  const fields = (def.checks || []).map(field => field.kind === 'range' ? {...field, player:video.id} : field);
  for (const event of events) {
    const range = [event.reference.start, event.reference.end];
    const alternates = (event.alternativeReferences || []).map(({start,end}) => [start,end]);
    fields.push({id:event.id+'-range', label:event.id+' · 时间区间', kind:'range', value:range, player:video.id,
      question:'该事件的起止边界是否覆盖实际'+(event.modality === 'audio' ? '口头指导？' : '可见动作？'),
      evidence:event.sourceEventIds, alternates});
    if (event.id === 'Q02-T04' || event.id === 'Q04-T05') {
      for (const child of event.annotationQuote.flat(Infinity)) {
        fields.push({id:event.id+'-'+child.eventId, label:'子动作 #'+child.eventId, kind:'range', value:[child.start, child.end], player:video.id,
          question:'核对这个子动作的起止边界。', evidence:[child.eventId]});
      }
    }
    fields.push({id:event.id+'-meaning', label:event.id+' · 事件内容', value:event.description,
      question:'实际声画是否支持该事件描述及对象？', evidence:def.meaning[event.id]});
  }
  for (const atom of atoms.filter(a => Object.hasOwn(def.facts || {}, a.id))) {
    const ids = def.facts[atom.id];
    if (!atom.sourceEventIds.every(sourceId => ids.includes(sourceId))) throw new Error('Missing evidence for ' + atom.id);
    fields.push({id:atom.id, label:atom.id+' · 关联事实', value:atom.proposition,
      question:'对照下方各片段，判断原片是否支持这个事实。', evidence:ids});
  }
  const question = questions.get(def.question || events[0].question);
  if (!question) throw new Error('Missing original question for ' + id);
  assemblyUnits.push({id, title:def.title, type:supplementary ? '补审' : '装配核对', priority:!!def.priority,
    source:'HoloAssist · ' + timeReference.sourceVideo, focus:def.focus, media:clips,
    question, evidence, fields,
    note:events.some(event => event.sourceConflictNotes) ? '早先的自动转写与数据集原转录有出入。请听原声核对，听不清可选「不确定」。' : undefined});
  console.log('Prepared',id);
}
tasks.push({slug,name:'装配手册',clock:'recording.mp4 原片时码',units:assemblyUnits});
const drum = assemblyOnly ? savedTasks.find(task => task.slug === 'drum-av-repair') : buildDrumTask();
if (drum) tasks.push(drum);
writeReviewData(tasks);
