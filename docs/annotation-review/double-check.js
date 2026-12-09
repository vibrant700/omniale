'use strict';

const batch = 'omniale-crosscheck-20261209-visible-v2';
const firstReviewer = '季仲谋';
const statuses = {pass:'通过', revise:'需修改', unsure:'不确定'};
const opinions = {pass:'同意', revise:'建议修改', unsure:'无法判断'};
const {tasks,samplePercent,reviewed} = window.CROSSCHECK_SAMPLE;
const units = tasks.flatMap(task => task.units);
const total = tasks.reduce((sum,task) => sum + task.total,0);
const first = new Map(reviewed.map(u => [u.id, u]));
const byId = new Map(units.map(u => [u.id, u]));
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const esc = escapeHtml;
const mediaPlayers = new Map();
let current = units[0], filter = 'all', timer;
let state = {name:'', drafts:{}, submissions:[], coordinator:false};
const own = u => state.submissions.find(r => r.unit === u.id && r.reviewer === state.name);
const allFor = u => state.submissions.filter(r => r.unit === u.id);
const visible = u => state.coordinator ? allFor(u).length > 0 : Boolean(own(u));
const inputsEnabled = u => Boolean(state.name && !state.coordinator && !own(u));
const sourceField = (u,f) => first.get(u.id).fields.find(row => row.id === f.id);
const labels = f => f.statusLabels || statuses;
const cleanName = name => typeof name === 'string' ? name.normalize('NFKC').trim().replace(/\s+/g,' ') : '';
const validName = name => name && name.length <= 40 && name !== firstReviewer && name === cleanName(name);

function toast(text) {
  const box = $('#toast');
  box.textContent = text;
  box.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => { box.hidden = true; }, 4500);
}
function save() {
  try {
    localStorage.setItem(batch, JSON.stringify(state));
    $('#save-status').textContent = '本机已保存';
  } catch { $('#save-status').textContent = '保存受限，请导出已提交记录'; }
}
function verifySources() {
  if (units.length === 0 || units.length !== Math.round(total * samplePercent / 100) ||
      first.size !== units.length || byId.size !== units.length) return false;
  return units.every(u => first.has(u.id) && u.fields.every(f => {
    const row = sourceField(u,f);
    return row && Object.hasOwn(statuses,row.status) && same(f.value,row.original);
  }));
}
function stamp(u) {
  // Bind exchanges to the exact first-round evidence and verdict for this unit.
  return JSON.stringify([u, first.get(u.id)]);
}
function verdict(u,f) {
  const rows = allFor(u).map(r => r.fields[f.id]);
  if (rows.some(r => r.status === 'revise')) return '有分歧';
  if (rows.some(r => r.status === 'unsure') || sourceField(u,f).status === 'unsure') return '待确认';
  return '一致';
}
function unitVerdict(u) {
  if (!visible(u)) return '待复核';
  return u.fields.every(f => verdict(u,f) === '一致') ? '一致' : '待讨论';
}
function validDecision(f,r) {
  if (!r || !Object.hasOwn(statuses,r.status) || typeof r.note !== 'string') return false;
  if (r.status === 'unsure') return Boolean(r.note.trim()) && r.correction === null;
  if (r.status !== 'revise') return r.correction === null;
  if (f.kind === 'listening') return Boolean(r.note.trim()) && r.correction === null;
  const v = r.correction;
  if (f.kind === 'range') return Array.isArray(v) && v.length === 2 && v.every(n => Number.isFinite(n) && n >= 0) && v[0] < v[1];
  if (f.kind === 'time') return Number.isFinite(v) && v >= 0;
  return typeof v === 'string' && Boolean(v.trim());
}
function validateRow(r) {
  const u = byId.get(r?.unit);
  if (!u || !validName(r.reviewer) || !r.fields || !Number.isFinite(Date.parse(r.submittedAt)) ||
      Object.keys(r.fields).length !== u.fields.length || !u.fields.every(f => validDecision(f,r.fields[f.id]))) {
    throw new Error('记录中的复核人、单元或判断不完整。');
  }
}
function mergeRows(previous, incoming) {
  const merged = previous.slice();
  for (const r of incoming) {
    validateRow(r);
    const old = merged.find(s => s.reviewer === r.reviewer && s.unit === r.unit);
    if (!old) merged.push(r);
    else if (!byId.get(r.unit).fields.every(f => {
      const a = old.fields[f.id], b = r.fields[f.id];
      return a.status === b.status && a.note === b.note && same(a.correction,b.correction);
    })) throw new Error(r.reviewer + ' 在同一单元有两份不同记录，请核实文件。');
  }
  return merged;
}
function renderList() {
  const complete = units.filter(visible).length;
  $('#progress').textContent = complete + ' / ' + units.length + (state.coordinator ? ' 单元有复核' : ' 单元已提交');
  $('#bar').style.width = (100 * complete / units.length) + '%';
  $('#list').innerHTML = tasks.map(t => {
    const group = units.filter(u => t.units.includes(u));
    const selected = group.filter(u => filter === 'all' || (filter === 'pending' ? !visible(u) : unitVerdict(u) === '待讨论'));
    if (!selected.length) return '';
    return '<section><h2>' + esc(t.name) + '<small>抽 ' + group.length + ' / ' + t.total + '</small></h2>' +
      selected.map(u => {
        const status = unitVerdict(u);
        return '<button class="unit-button" data-unit="' + u.id + '" aria-current="' + (current === u) + '"><span class="status-dot ' +
          (status === '一致' ? 'done' : status === '待讨论' ? 'attention' : '') + '"></span><span><span class="unit-title">' + esc(u.title) +
          '</span><span class="unit-meta">' + status + ' · ' + u.fields.length + ' 项' +
          (first.get(u.id).fields.some(f => f.status === 'revise') ? ' · 含首审修改' : '') + '</span></span></button>';
      }).join('') + '</section>';
  }).join('') || '<p class="empty">此筛选下暂无单元</p>';
  document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active',b.dataset.filter === filter));
}
function filteredUnits() {
  if (filter === 'all') return units;
  return units.filter(u => filter === 'pending' ? !visible(u) : unitVerdict(u) === '待讨论');
}
function describe(f,r,choices) {
  const correction = r.correction == null ? '' : ' · ' + formatValue(r.correction) + (f.kind === 'time' ? ' 秒' : '');
  return esc(choices[r.status] + correction + (r.note ? ' · ' + r.note : ''));
}
function renderComparison(u,f) {
  const v = verdict(u,f);
  return '<div class="comparison"><strong class="' + (v === '一致' ? 'agreement' : 'flag') + '">' + v + '</strong>' + allFor(u).map(r =>
      '<p><b>复核 · ' + esc(r.reviewer) + '</b>' + describe(f,r.fields[f.id],opinions) + '</p>').join('') + '</div>';
}
function renderEditor(f) {
  const r = state.drafts[current.id]?.[f.id] || {};
  let edit = '';
  if (r.status === 'revise' && f.kind !== 'listening') {
    if (f.kind === 'range' || f.kind === 'time') {
      const values = f.kind === 'range' ? (r.correction ?? ['', '']) : [r.correction ?? ''];
      edit = values.map((v,i) => '<label>' + (f.kind === 'time' ? '修正时刻' : ['修正起点','修正终点'][i]) +
        '（秒）<input type="number" step="0.001" min="0" data-part="' + i + '" value="' + esc(v) + '"></label>').join('');
    } else edit = '<label>建议标注<textarea data-text>' + esc(r.correction ?? '') + '</textarea></label>';
  }
  return '<div class="field-status">' + Object.entries(opinions).map(([key,label]) =>
    '<button data-status="' + key + '" data-value="' + key + '" aria-pressed="' + (r.status === key) + '">' + esc(label) + '</button>').join('') +
    '</div><div class="correction"' + (r.status ? '' : ' hidden') + '>' + edit +
    '<label>' + (r.status === 'unsure' ? '哪里无法判断？' : r.status === 'revise' && f.kind === 'listening' ? '你听到了什么？' : '观察备注（选填）') + '<textarea data-note>' + esc(r.note || '') + '</textarea></label></div>';
}
function reviewCue(clip, value, label) {
  if (!clip) return '';
  const bounds = Array.isArray(value) ? value : [value];
  if (!bounds.every(v => Number.isFinite(v) && v >= clip.origin && v <= clip.end)) return '';
  return '<button type="button" class="play-field" data-review-clip="' + esc(clip.id) +
    '" data-start="' + bounds[0] + '"' + (bounds.length === 2 ? ' data-end="' + bounds[1] + '"' : '') + '>' + esc(label) + '</button>';
}
function renderRevision(u,f,reviewed) {
  const context = window.CROSSCHECK_SAMPLE.reviewContext?.[u.id]?.[f.id] || {};
  const clip = u.media.find(c => c.id === f.player) || (u.media.length === 1 ? u.media[0] : null);
  const range = f.kind === 'range', timed = range || f.kind === 'time';
  const type = range ? '区间' : timed ? '时刻' : '内容';
  function row(label,value,action) {
    const times = Array.isArray(value) ? value : [value];
    const formatted = timed && times.every(Number.isFinite) ? times.map(v => v.toFixed(3)).join('–') + ' 秒' : formatValue(value);
    return '<div class="revision-row"><span>' + label + '</span><b>' + esc(formatted ?? '未填写') + '</b>' +
      (timed && value != null ? reviewCue(clip,value,action) : '') + '</div>';
  }
  const marks = (context.marks || []).map(m => reviewCue(clip,m.time,'定位' + m.label + ' · ' + m.time.toFixed(3) + ' 秒')).join('');
  return row('原' + type, context.before ?? reviewed.original, range ? '播放原区间' : '定位原时刻') +
    row('季仲谋的修改' + type, reviewed.correction, range ? '播放修改区间' : '定位修改时刻') +
    (marks ? '<div class="evidence-buttons">' + marks + '</div>' : '');
}
function renderField(u,f) {
  const reviewed = sourceField(u,f);
  const value = reviewed.correction ?? reviewed.original;
  const body = reviewed.status === 'revise' ? renderRevision(u,f,reviewed) :
    '<div>' + esc(formatValue(value)) + (f.kind === 'time' ? ' 秒' : '') + '</div>';
  return '<article class="field" data-field="' + esc(f.id) + '"><h3>' + esc(f.label) + '</h3><p class="field-question">' +
    esc(f.question || '') + '</p><div class="original first-result"><strong>季仲谋的标注 · ' + esc(labels(f)[reviewed.status]) + '</strong>' + body +
    (reviewed.note ? '<p>备注 · ' + esc(reviewed.note) + '</p>' : '') + '</div>' + renderEvidence(u,f) +
    (visible(u) ? renderComparison(u,f) : inputsEnabled(u) ? renderEditor(f) : '') + '</article>';
}
function render() {
  for (const control of mediaPlayers.values()) control.media.pause();
  mediaPlayers.clear();
  renderList();
  const u = current, t = tasks.find(t => t.units.includes(u));
  $('#identity').hidden = Boolean(state.name || state.coordinator);
  $('#session').hidden = !$('#identity').hidden;
  $('#session').textContent = state.coordinator ? '汇总视图 · 已合并 ' + new Set(state.submissions.map(r => r.reviewer)).size + ' 位复核人的记录' :
    '复核人 · ' + state.name + '　｜　逐项核对季仲谋的标注';
  if (!state.coordinator && units.every(own)) {
    const show = document.createElement('button');
    show.className = 'button'; show.textContent = '查看全部已合并记录';
    show.onclick = () => { state.coordinator = true; save(); render(); };
    $('#session').append('　',show);
  }
  $('#export-btn').textContent = state.coordinator ? '导出汇总结果' : '导出复核记录';
  $('#export-btn').disabled = !state.submissions.length;
  if (!filteredUnits().length) {
    $('#unit').innerHTML = '<p class="empty">此筛选下暂无单元，可切换至「全部」。</p>';
    return;
  }
  const observed = visible(u);
  const memo = first.get(u.id).memo;
  $('#unit').innerHTML = '<div class="unit-header"><div><div class="eyebrow">' + esc(t.name) + ' / ' + esc(u.type) + '</div><h1>' +
    esc(u.title) + '</h1><p>' + esc(u.focus) + '</p></div></div>' +
    (u.question ? '<details class="question-context"><summary>' + esc(u.question.id + ' · ' + u.question.title) + '</summary><p>' + esc(u.question.text) + '</p></details>' : '') +
    '<div class="review-grid"><section class="evidence"><div class="section-head"><h2>核对素材</h2><span>' + esc(t.clock) + '</span></div>' +
    u.media.map(c => renderMedia(c,t)).join('') + renderSources(u) + '</section><section><div class="section-head"><h2>' +
    (observed ? '交叉对照' : '标注与复核意见') + '</h2><span>' + u.fields.length + ' 项</span></div><div class="fields">' + u.fields.map(f => renderField(u,f)).join('') +
    '</div>' + (memo ? '<p>首审备注 · ' + esc(memo) + '</p>' : '') + '<div class="bottom-actions">' +
    (inputsEnabled(u) ? '<button class="button primary" id="seal">提交本单元复核意见</button>' :
    observed ? '<span>' + unitVerdict(u) + ' · ' + allFor(u).length + ' 人复核</span>' : '') +
    '<button class="button" id="next">下一单元 ›</button></div></section></div>';
  u.media.forEach(bindMedia);
}

$('#identity').addEventListener('submit',e => {
  e.preventDefault();
  const name = cleanName($('#reviewer').value);
  if (!validName(name)) return toast('请用与首审人不同的姓名或组内唯一代号。');
  state.name = name;
  save(); render();
});
$('#list').addEventListener('click',e => {
  const b = e.target.closest('[data-unit]');
  if (b) { current = byId.get(b.dataset.unit); render(); }
});
document.querySelector('.filters').addEventListener('click',e => {
  const b = e.target.closest('[data-filter]');
  if (b) {
    filter = b.dataset.filter;
    const matches = filteredUnits();
    if (matches.length && !matches.includes(current)) current = matches[0];
    render();
  }
});
$('#unit').addEventListener('click',e => {
  const cue = e.target.closest('[data-review-clip]');
  if (cue) {
    const control = mediaPlayers.get(cue.dataset.reviewClip);
    const start = Number(cue.dataset.start);
    if (cue.dataset.end !== undefined) playRange(control,[start,Number(cue.dataset.end)]);
    else {
      for (const player of mediaPlayers.values()) player.media.pause();
      control.stop = null;
      control.media.currentTime = start - control.clip.origin;
    }
    control.card.scrollIntoView({block:'nearest'});
    return;
  }
  if (e.target.closest('#next')) {
    const matches = filteredUnits();
    current = matches[(matches.indexOf(current) + 1) % matches.length]; render(); window.scrollTo(0,0); return;
  }
  const evidence = e.target.closest('[data-evidence]');
  if (evidence) {
    const source = current.evidence[evidence.dataset.evidence];
    const control = mediaPlayers.get(source.player);
    playRange(control,[source.range[0] - 1.5,source.range[1] + 1.5]);
    control.card.scrollIntoView({block:'nearest'}); return;
  }
  if (!inputsEnabled(current)) return;
  const draft = state.drafts[current.id] ||= {};
  const button = e.target.closest('button[data-status]');
  if (button) {
    const card = button.closest('[data-field]'), f = current.fields.find(f => f.id === card.dataset.field);
    const old = draft[f.id];
    draft[f.id] = {status:button.dataset.status, correction:button.dataset.status === old?.status ? old.correction : null, note:old?.note || ''};
    card.outerHTML = renderField(current,f); save(); return;
  }
  if (e.target.closest('#seal')) {
    const missing = current.fields.find(f => !validDecision(f,draft[f.id]));
    if (missing) {
      document.querySelector('[data-field="' + missing.id + '"]').scrollIntoView({block:'center'});
      return toast('请完成「' + missing.label + '」的判断及所需信息。');
    }
    state.submissions.push({unit:current.id, reviewer:state.name, submittedAt:new Date().toISOString(), fields:structuredClone(draft)});
    delete state.drafts[current.id];
    if (filter === 'pending') filter = 'all';
    save(); render();
  }
});
$('#unit').addEventListener('input',e => {
  const card = e.target.closest('[data-field]');
  if (!card || !inputsEnabled(current)) return;
  const f = current.fields.find(f => f.id === card.dataset.field), r = state.drafts[current.id]?.[f.id];
  if (!r) return;
  if (e.target.matches('[data-note]')) r.note = e.target.value;
  else if (e.target.matches('[data-text]')) r.correction = e.target.value;
  else if (e.target.matches('[data-part]')) {
    const values = [...card.querySelectorAll('[data-part]')].map(input => input.value === '' ? null : input.valueAsNumber);
    r.correction = f.kind === 'range' ? values : values[0];
  } else return;
  save();
});
$('#export-btn').addEventListener('click',() => {
  const rows = state.coordinator ? state.submissions : state.submissions.filter(r => r.reviewer === state.name);
  if (!rows.length) return toast('请先提交一个复核单元。');
  const selected = units.filter(u => rows.some(r => r.unit === u.id));
  const references = Object.fromEntries(selected.map(u => [u.id,stamp(u)]));
  const comparison = state.coordinator ? selected.map(u => ({
    unit:u.id, title:u.title, fields:u.fields.map(f => ({id:f.id,label:f.label,result:verdict(u,f),first:sourceField(u,f)}))
  })) : undefined;
  const file = new Blob([JSON.stringify({batch, references, submissions:rows, comparison},null,2)],{type:'application/json'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'OmniALE-交叉复核-' + (state.coordinator ? '汇总' : state.name) + '.json';
  link.click(); setTimeout(() => URL.revokeObjectURL(link.href),1000);
});
$('#import-btn').addEventListener('click',() => $('#import-file').click());
$('#import-file').addEventListener('change',async e => {
  const files = [...e.target.files]; e.target.value = '';
  if (!files.length) return;
  try {
    let merged = state.submissions;
    for (const file of files) {
      const doc = JSON.parse(await file.text());
      if (doc?.batch !== batch || !Array.isArray(doc.submissions) || !doc.submissions.length) throw new Error('请选择本批次的复核 JSON。');
      for (const r of doc.submissions) {
        const u = byId.get(r?.unit);
        if (!u || doc.references?.[u.id] !== stamp(u)) throw new Error('样本或首审版本不一致。');
      }
      merged = mergeRows(merged,doc.submissions);
    }
    state.submissions = merged;
    if (!state.name) state.coordinator = true;
    save(); render(); toast('已合并，当前共 ' + merged.length + ' 条复核记录。');
  } catch (err) { toast('未导入：' + err.message); }
});

if (verifySources()) {
  $('#sample-percent').prepend(String(samplePercent));
  $('#sample-count').textContent = units.length + ' / ' + total + ' · 按题抽取';
  try {
    const saved = JSON.parse(localStorage.getItem(batch) || 'null');
    if (saved && (validName(saved.name) || !saved.name)) {
      state = {...state,...saved,submissions:mergeRows([],saved.submissions)};
    }
  } catch { toast('本机记录无法读取，可导入已导出的 JSON。'); }
  render();
} else {
  $('#identity').hidden = true;
  $('#unit').textContent = '抽样清单与首审版本不匹配，请维护者核实后再开始。';
}
