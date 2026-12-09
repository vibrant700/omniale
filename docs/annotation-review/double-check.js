'use strict';

// Frozen draw: within each task (each E segment for drums), sort eligible IDs by
// SHA-256("OmniALE-20261209-v1/" + id) and take round(0.2 * group size).
const sampleIds = [
  'coach-review-yinuo', 'mid-duel-changsheng-protect',
  'assembly-manual-Q04-T05', 'assembly-manual-Q10-source-gap',
  ...['E1_C02','E1_C06','E2_C07','E2_C10','E3_C01','E3_C03','E4_C06','E4_C09','E5_C06','E5_C09']
    .map(id => 'drum-av-repair-' + id)
];
const batch = 'omniale-crosscheck-20261209-v1';
const firstReviewer = '季仲谋';
const statuses = {pass:'通过', revise:'需修改', unsure:'不确定'};
const tasks = window.REVIEW_DATA.tasks;
const units = tasks.flatMap(task => task.units.filter(u => sampleIds.includes(u.id)));
const first = new Map(window.PUBLISHED_REVIEW.units.map(u => [u.id, u]));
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
  if (units.length !== sampleIds.length || window.REVIEW_DATA.version !== window.PUBLISHED_REVIEW.version) return false;
  return units.every(u => first.has(u.id) && u.fields.every(f => {
    const row = sourceField(u,f);
    return row && Object.hasOwn(statuses,row.status) && same(f.value,row.original);
  }));
}
function stamp(u) {
  // Bind exchanges to the exact first-round evidence and verdict for this unit.
  return JSON.stringify([u, first.get(u.id)]);
}
function fieldValue(f,r) {
  if (f.kind === 'listening' || r.status === 'unsure') return r.status;
  return r.status === 'pass' ? f.value : r.correction;
}
function verdict(u,f) {
  const rows = [sourceField(u,f), ...allFor(u).map(r => r.fields[f.id])];
  if (rows.some(r => r.status === 'unsure')) return '待确认';
  if (rows.some(r => r.status === 'revise' && r.correction == null && f.kind !== 'listening')) return '待确认';
  const values = rows.map(r => fieldValue(f,r));
  return values.every(v => same(v,values[0])) ? '一致' : '有分歧';
}
function unitVerdict(u) {
  if (!visible(u)) return '待复核';
  return u.fields.every(f => verdict(u,f) === '一致') ? '一致' : '待讨论';
}
function validDecision(f,r) {
  if (!r || !Object.hasOwn(statuses,r.status) || typeof r.note !== 'string') return false;
  if (r.status === 'unsure') return Boolean(r.note.trim()) && r.correction === null;
  if (r.status !== 'revise' || f.kind === 'listening') return r.correction === null;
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
    return '<section><h2>' + esc(t.name) + '<small>抽 ' + group.length + ' / ' + t.units.length + '</small></h2>' +
      selected.map(u => {
        const status = unitVerdict(u);
        return '<button class="unit-button" data-unit="' + u.id + '" aria-current="' + (current === u) + '"><span class="status-dot ' +
          (status === '一致' ? 'done' : status === '待讨论' ? 'attention' : '') + '"></span><span><span class="unit-title">' + esc(u.title) +
          '</span><span class="unit-meta">' + status + ' · ' + u.fields.length + ' 项</span></span></button>';
      }).join('') + '</section>';
  }).join('') || '<p class="empty">此筛选下暂无单元</p>';
  document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active',b.dataset.filter === filter));
}
function filteredUnits() {
  if (filter === 'all') return units;
  return units.filter(u => filter === 'pending' ? !visible(u) : unitVerdict(u) === '待讨论');
}
function describe(f,r) {
  const correction = r.correction == null ? '' : ' · ' + formatValue(r.correction) + (f.kind === 'time' ? ' 秒' : '');
  return esc(labels(f)[r.status] + correction + (r.note ? ' · ' + r.note : ''));
}
function renderComparison(u,f) {
  const v = verdict(u,f);
  return '<div class="comparison"><strong class="' + (v === '一致' ? 'agreement' : 'flag') + '">' + v + '</strong><p><b>首审 · ' +
    firstReviewer + '</b>' + describe(f,sourceField(u,f)) + '</p>' + allFor(u).map(r =>
      '<p><b>复核 · ' + esc(r.reviewer) + '</b>' + describe(f,r.fields[f.id]) + '</p>').join('') + '</div>';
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
  return '<div class="field-status">' + Object.entries(labels(f)).map(([key,label]) =>
    '<button data-status="' + key + '" data-value="' + key + '" aria-pressed="' + (r.status === key) + '">' + esc(label) + '</button>').join('') +
    '</div><div class="correction"' + (r.status ? '' : ' hidden') + '>' + edit +
    '<label>' + (r.status === 'unsure' ? '哪里无法判断？' : '观察备注（选填）') + '<textarea data-note>' + esc(r.note || '') + '</textarea></label></div>';
}
function renderField(u,f) {
  return '<article class="field" data-field="' + esc(f.id) + '"><h3>' + esc(f.label) + '</h3><p class="field-question">' +
    esc(f.question || '') + '</p><div class="original"><span class="original-label">待核标注</span>' +
    esc(formatValue(f.value)) + (f.kind === 'time' ? ' 秒' : '') + '</div>' + renderEvidence(u,f) +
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
    '复核人 · ' + state.name + '　｜　每个单元提交后显示交叉对照';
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
  const memo = observed && first.get(u.id).memo;
  $('#unit').innerHTML = '<div class="unit-header"><div><div class="eyebrow">' + esc(t.name) + ' / ' + esc(u.type) + '</div><h1>' +
    esc(u.title) + '</h1><p>' + esc(u.focus) + '</p></div></div>' +
    (u.question ? '<details class="question-context"><summary>' + esc(u.question.id + ' · ' + u.question.title) + '</summary><p>' + esc(u.question.text) + '</p></details>' : '') +
    '<div class="review-grid"><section class="evidence"><div class="section-head"><h2>核对素材</h2><span>' + esc(t.clock) + '</span></div>' +
    u.media.map(c => renderMedia(c,t)).join('') + renderSources(u) + '</section><section><div class="section-head"><h2>' +
    (observed ? '交叉对照' : '独立复核') + '</h2><span>' + u.fields.length + ' 项</span></div><div class="fields">' + u.fields.map(f => renderField(u,f)).join('') +
    '</div>' + (memo ? '<p>首审备注 · ' + esc(memo) + '</p>' : '') + '<div class="bottom-actions">' +
    (inputsEnabled(u) ? '<button class="button primary" id="seal">提交本单元并查看对照</button>' :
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
