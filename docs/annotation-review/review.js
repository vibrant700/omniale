'use strict';

const { tasks, version } = window.REVIEW_DATA;
const storageKey = 'omniale-annotation-review-' + version;
const statusLabels = { pass: '通过', revise: '需修改', unsure: '不确定' };
const clone = value => JSON.parse(JSON.stringify(value));
const published = window.PUBLISHED_REVIEW?.version === version ? readReviewRecords(window.PUBLISHED_REVIEW) : {};
const hasPublished = Object.keys(published).length > 0;
let publishedView = hasPublished;
let records = {};
let selections = {};
let taskIndex = 0;
let filter = 'all';
let currentUnit = tasks[0].units[0];
let mediaPlayers = new Map();
let toastTimer;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  records = saved.records || {};
  selections = saved.selections || {};
  if (tasks[saved.taskIndex]) taskIndex = saved.taskIndex;
} catch {}
currentUnit = tasks[taskIndex].units.find(unit => unit.id === selections[tasks[taskIndex].slug]) || tasks[taskIndex].units[0];

function stateFor(unit, field) {
  return viewedRecord(unit).fields?.[field.id] || {};
}
function viewedRecord(unit) {
  return (publishedView ? published : records)[unit.id] || {};
}
function unitStatus(unit) {
  const decided = unit.fields.filter(field => stateFor(unit, field).status);
  const attention = decided.some(field => ['revise', 'unsure'].includes(stateFor(unit, field).status));
  return { count:decided.length, complete:decided.length === unit.fields.length, attention };
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ records, selections, taskIndex }));
    if (!publishedView) $('#save-status').textContent = '本机自动保存';
  } catch {
    if (!publishedView) $('#save-status').textContent = '保存受限，请导出记录';
  }
}
function ensureRecord(unit) {
  if (!records[unit.id]) records[unit.id] = { fields: {}, memo: '' };
  return records[unit.id];
}
function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.hidden = true, 2800);
}
function updateProgress() {
  const all = tasks.flatMap(task => task.units);
  const completed = all.filter(unit => unitStatus(unit).complete).length;
  $('#total-progress').textContent = completed + ' / ' + all.length + ' 单元已核对';
  $('#total-meter').style.width = completed / all.length * 100 + '%';
  renderTabs();
  renderSidebar();
  const status = unitStatus(currentUnit);
  const progress = $('#field-progress');
  if (progress) progress.textContent = status.count + ' / ' + currentUnit.fields.length + ' 已判断';
  const bottom = $('#bottom-progress');
  if (bottom) bottom.textContent = status.complete ? (status.attention ? '本单元已核对，有待确认或修订项' : '本单元已全部通过') : '剩余 ' + (currentUnit.fields.length - status.count) + ' 项';
}
function renderTabs() {
  $('#tasks').innerHTML = tasks.map((task, index) => {
    const count = task.units.filter(unit => unitStatus(unit).complete).length;
    return '<button class="tab" aria-pressed="' + (index === taskIndex) + '" data-task="' + index + '">' +
      escapeHtml(task.name) + '<span>' + count + '/' + task.units.length + '</span></button>';
  }).join('');
}
function renderSidebar() {
  const task = tasks[taskIndex];
  const complete = task.units.filter(unit => unitStatus(unit).complete).length;
  const attention = task.units.filter(unit => unitStatus(unit).attention).length;
  const estimate = task.estimate ? ' · ' + escapeHtml(task.estimate) : '';
  $('#task-summary').innerHTML = '<h2>' + escapeHtml(task.name) + '</h2><p>' + task.units.length + ' 个核对单元' + estimate +
    '</p><p>' + complete + ' 已核对 · ' + attention + ' 有待修订或确认</p><div class="small-meter"><i style="width:' + (complete / task.units.length * 100) + '%"></i></div>' +
    (task.groups ? '<div class="filters group-filters" role="group" aria-label="选择故障段">' + task.groups.map(group => {
      const active = group.id === currentUnit.group;
      return '<button data-group="' + escapeHtml(group.id) + '" aria-pressed="' + active + '" class="' + (active ? 'active' : '') +
        '">' + escapeHtml(group.id) + '</button>';
    }).join('') + '</div><p>故障段 ' + escapeHtml(formatValue(task.groups.find(group => group.id === currentUnit.group).support)) + '</p>' : '');
  document.querySelectorAll('[data-filter]').forEach(button => button.classList.toggle('active', button.dataset.filter === filter));
  const units = task.units.filter(unit => {
    if (unit.group !== currentUnit.group) return false;
    const status = unitStatus(unit);
    return filter === 'all' || (filter === 'pending' && !status.complete) || (filter === 'attention' && status.attention);
  });
  $('#unit-list').innerHTML = units.map(unit => {
    const status = unitStatus(unit);
    const dot = status.attention ? 'attention' : status.complete ? 'done' : status.count ? 'progress' : '';
    return '<button class="unit-button" data-unit="' + escapeHtml(unit.id) + '" aria-current="' + (unit.id === currentUnit.id) + '">' +
      '<span class="status-dot ' + dot + '"></span><span><span class="unit-title">' + escapeHtml(unit.title) + '</span><span class="unit-meta">' +
      escapeHtml(unit.type) + ' · ' + status.count + '/' + unit.fields.length + (unit.priority ? '<span class="priority">重点</span>' : '') +
      '</span></span></button>';
  }).join('') || '<div class="empty">没有符合筛选条件的单元</div>';
}
function renderCorrection(field, record) {
  if (field.kind === 'listening') return '';
  const proposed = record.correction ?? field.value;
  if (field.kind === 'range' || field.kind === 'time') {
    const values = field.kind === 'range' ? (Array.isArray(proposed) ? proposed : field.value) : [proposed];
    return values.map((value, index) => '<label>' + (field.kind === 'range' ? ['修正起点', '修正终点'][index] : '修正时间') +
      '（秒）</label><div class="correction-row"><input type="number" min="0" step="0.001" data-part="' + index + '" value="' + escapeHtml(value) +
      '" aria-label="修正' + (field.kind === 'range' ? ['起点', '终点'][index] : '时间') + '"><button class="fill-time" data-fill="' + index + '">取当前播放时间</button></div>').join('');
  }
  return '<label>修正内容</label><textarea data-correction rows="2" placeholder="填写核对后的准确内容">' + escapeHtml(proposed) + '</textarea>';
}
function renderDecision(field, record) {
  const labels = field.statusLabels || statusLabels;
  const status = record.status || '';
  if (publishedView) {
    const hasCorrection = record.correction !== undefined && JSON.stringify(record.correction) !== JSON.stringify(field.value);
    const correction = field.kind === 'time' ? timeText(record.correction) + ' 秒' : formatValue(record.correction);
    return '<div class="published-result"><strong class="result-status">' + escapeHtml(labels[status] || '待核对') + '</strong>' +
      (hasCorrection ? '<p><strong>修正建议</strong> ' + escapeHtml(correction) + '</p>' : '') +
      (record.note ? '<p><strong>备注</strong> ' + escapeHtml(record.note) + '</p>' : '') + '</div>';
  }
  return '<div class="field-status">' + Object.entries(labels).map(([value, label]) =>
      '<button data-value="' + value + '" aria-pressed="' + (status === value) + '">' + label + '</button>').join('') +
    '</div><div class="correction"' + (status === 'revise' || status === 'unsure' ? '' : ' hidden') + '>' +
    renderCorrection(field, record) + '<label>本项说明</label><textarea data-note rows="2" placeholder="记录观察或疑问">' + escapeHtml(record.note || '') + '</textarea></div>';
}
function renderField(unit, field) {
  const record = stateFor(unit, field);
  const value = field.kind === 'time' ? timeText(field.value) + ' 秒' : formatValue(field.value);
  const isTime = field.kind === 'time' || field.kind === 'range';
  return '<article class="field" data-field="' + escapeHtml(field.id) + '" data-status="' + escapeHtml(record.status || '') + '">' +
    '<div class="field-heading"><h3>' + escapeHtml(field.label) + '</h3>' +
    (field.player ? '<button class="play-field" data-play-field>定位播放</button>' : '') + '</div>' +
    (field.question ? '<p class="field-question">' + escapeHtml(field.question) + '</p>' : '') +
    '<div class="original"><span class="original-label">现有标注</span><span class="' + (isTime ? 'time-value' : '') + '">' + escapeHtml(value) + '</span></div>' +
    renderEvidence(unit, field) + renderDecision(field, record) + '</article>';
}
function renderWorkspace() {
  for (const control of mediaPlayers.values()) control.media.pause();
  const task = tasks[taskIndex];
  const unit = currentUnit;
  const index = task.units.indexOf(unit);
  const memo = escapeHtml(viewedRecord(unit).memo || '');
  const remarks = publishedView
    ? (memo ? '<div class="memo published-memo"><strong>单元备注</strong><p>' + memo + '</p></div>' : '')
    : '<div class="memo"><label for="memo">单元备注</label><textarea id="memo" placeholder="记录其他发现、需进一步确认的内容">' +
      memo + '</textarea></div><div class="bottom-actions"><span id="bottom-progress"></span><button class="button" id="next-pending">前往下一待核对单元 ›</button></div>';
  $('#workspace').innerHTML = '<div class="unit-header"><div><div class="eyebrow"><span>' + escapeHtml(task.name) + ' · ' + (index + 1) + ' / ' + task.units.length +
    '</span><span class="mark">' + escapeHtml(unit.type) + '</span>' + (unit.priority ? '<span class="mark priority">重点核对</span>' : '') +
    '</div><h1>' + escapeHtml(unit.title) + '</h1><p>' + escapeHtml(unit.focus) + '</p></div><div class="navigation"><button class="button" data-nav="-1"' +
    (index === 0 ? ' disabled' : '') + '>‹ 上一单元</button><button class="button" data-nav="1"' + (index === task.units.length - 1 ? ' disabled' : '') + '>下一单元 ›</button></div></div>' +
    (unit.question ? '<details class="question-context"><summary>原题 ' +
      escapeHtml(unit.question.id + ' · ' + unit.question.title) + '</summary><p>' +
      escapeHtml(unit.question.text) + '</p></details>' : '') +
    '<div class="review-grid"><section class="evidence"><div class="section-head"><h2>核对素材</h2><span>' +
    (unit.group ? '' : '绿色区段为现有标注') + '</span></div>' +
    unit.media.map(clip => renderMedia(clip, task)).join('') + renderSources(unit) +
    '</section><section><div class="section-head"><h2>' + (publishedView ? '逐项结果' : '逐项核对') + '</h2><span id="field-progress"></span></div><div class="fields">' +
    unit.fields.map(field => renderField(unit, field)).join('') + '</div>' + remarks + '</section></div>';
  mediaPlayers = new Map();
  for (const clip of unit.media) bindMedia(clip);
  updateProgress();
}
function selectUnit(unit, scroll = true) {
  currentUnit = unit;
  selections[tasks[taskIndex].slug] = unit.id;
  save();
  renderWorkspace();
  if (scroll) window.scrollTo({top:0, behavior:'instant'});
}
function selectTask(index) {
  taskIndex = index;
  filter = 'all';
  const task = tasks[index];
  selectUnit(task.units.find(unit => unit.id === selections[task.slug]) || task.units[0]);
}
function selectReviewMode(showPublished) {
  publishedView = showPublished;
  filter = 'all';
  document.querySelectorAll('[data-mode]').forEach(button => {
    button.setAttribute('aria-pressed', String((button.dataset.mode === 'published') === publishedView));
  });
  $('#save-status').textContent = publishedView ? '已发布记录' : '本机自动保存';
  renderWorkspace();
}
function updateField(card, field, record) {
  card.dataset.status = record.status || '';
  card.querySelectorAll('[data-value]').forEach(button => button.setAttribute('aria-pressed', String(record.status === button.dataset.value)));
  card.querySelector('.correction').hidden = !['revise','unsure'].includes(record.status);
  save();
  updateProgress();
}
function recordFor(field) {
  const fields = ensureRecord(currentUnit).fields;
  if (!fields[field.id]) fields[field.id] = {};
  return fields[field.id];
}
function readCorrection(card, field) {
  if (field.kind === 'range') return [...card.querySelectorAll('[data-part]')].map(input => input.value === '' ? '' : Number(input.value));
  if (field.kind === 'time') {
    const input = card.querySelector('[data-part]');
    return input.value === '' ? '' : Number(input.value);
  }
  return card.querySelector('[data-correction]').value;
}

$('#tasks').addEventListener('click', event => {
  const button = event.target.closest('[data-task]');
  if (button) selectTask(Number(button.dataset.task));
});
if (hasPublished) {
  $('#review-mode').hidden = false;
  $('#save-status').textContent = '已发布记录';
  $('#review-mode').addEventListener('click', event => {
    const button = event.target.closest('[data-mode]');
    if (button) selectReviewMode(button.dataset.mode === 'published');
  });
}
$('#unit-list').addEventListener('click', event => {
  const button = event.target.closest('[data-unit]');
  if (button) selectUnit(tasks[taskIndex].units.find(unit => unit.id === button.dataset.unit));
});
$('.filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (button) { filter = button.dataset.filter; renderSidebar(); }
});
$('#task-summary').addEventListener('click', event => {
  const button = event.target.closest('[data-group]');
  if (!button || button.dataset.group === currentUnit.group) return;
  const units = tasks[taskIndex].units.filter(unit => unit.group === button.dataset.group);
  selectUnit(units.find(unit => !unitStatus(unit).complete) || units[0]);
});
$('#workspace').addEventListener('click', event => {
  const nav = event.target.closest('[data-nav]');
  if (nav) {
    const task = tasks[taskIndex];
    const next = task.units[task.units.indexOf(currentUnit) + Number(nav.dataset.nav)];
    if (next) selectUnit(next);
    return;
  }
  if (event.target.closest('#next-pending')) {
    const units = tasks[taskIndex].units;
    const start = units.indexOf(currentUnit);
    const next = [...units.slice(start + 1), ...units.slice(0, start + 1)].find(unit => !unitStatus(unit).complete);
    if (next) selectUnit(next);
    else toast('本题所有单元均已作出判断。');
    return;
  }
  const card = event.target.closest('[data-field]');
  if (!card) return;
  const field = currentUnit.fields.find(item => item.id === card.dataset.field);
  const original = event.target.closest('[data-evidence]');
  if (original || event.target.closest('[data-play-field]')) {
    const source = original && currentUnit.evidence[original.dataset.evidence];
    const control = mediaPlayers.get(source ? source.player : field.player);
    if (!control) return;
    const range = source ? [source.range[0] - 1.5, source.range[1] + 1.5] :
      field.kind === 'range' ? field.value : [field.value - 1.5, field.value + 1.5];
    playRange(control, range);
    control.card.scrollIntoView({block:'nearest'});
    return;
  }
  const button = event.target.closest('[data-value]');
  const fill = event.target.closest('[data-fill]');
  if (!button && !fill) return;
  const record = recordFor(field);
  if (button) {
    record.status = record.status === button.dataset.value ? '' : button.dataset.value;
    if (record.status === 'revise' && record.correction === undefined && field.kind !== 'listening') {
      record.correction = clone(field.value);
    }
  }
  if (fill) {
    const control = mediaPlayers.get(field.player);
    if (!control || control.media.readyState === 0) { toast('请先加载对应的媒体。'); return; }
    const input = card.querySelector('[data-part="' + fill.dataset.fill + '"]');
    input.value = (control.clip.origin + control.media.currentTime).toFixed(3);
    record.correction = readCorrection(card, field);
    record.status = 'revise';
  }
  updateField(card, field, record);
});
$('#workspace').addEventListener('input', event => {
  if (event.target.id === 'memo') {
    ensureRecord(currentUnit).memo = event.target.value;
    save();
    return;
  }
  const card = event.target.closest('[data-field]');
  if (!card) return;
  const field = currentUnit.fields.find(item => item.id === card.dataset.field);
  const record = recordFor(field);
  if (event.target.matches('[data-note]')) record.note = event.target.value;
  else if (event.target.matches('[data-correction],[data-part]')) record.correction = readCorrection(card, field);
  else return;
  save();
});
$('#export').addEventListener('click', () => {
  const units = tasks.flatMap(task => task.units.map(unit => ({
    task: task.slug, id: unit.id, title: unit.title, source: unit.source, clock: task.clock,
    memo: viewedRecord(unit).memo || '',
    fields: unit.fields.map(field => {
      const record = stateFor(unit, field);
      return { id: field.id, label: field.label, original: field.value, status: record.status || 'pending',
        correction: ['revise','unsure'].includes(record.status) ? (record.correction ?? null) : null, note: record.note || '' };
    })
  })));
  const blob = new Blob([JSON.stringify({ version, exportedAt: new Date().toISOString(), units }, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'OmniALE-annotation-review-' + new Date().toISOString().slice(0,10) + '.json';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('核对记录已导出');
});
$('#import-button').addEventListener('click', () => $('#import').click());

function readDrumExport(data) {
  const task = tasks.find(task => task.slug === 'drum-av-repair');
  const verdicts = {match: '对应', mismatch: '不对应', uncertain: '不确定'};
  const units = new Map(task.units.map(unit => [unit.id, unit]));
  return {
    version,
    units: data.items.flatMap(item => {
      const unit = units.get(task.slug + '-' + item.id);
      const field = unit?.fields[0];
      if (!field || Math.round((field.value[0] + field.value[1]) * 500) !== Math.round(item.test_sec * 1000)) return [];
      const status = Object.hasOwn(verdicts, item.verdict) ? verdicts[item.verdict] : null;
      const note = typeof item.note === 'string' ? item.note : '';
      if (!status && !note) return [];
      const existing = records[unit.id]?.fields?.[field.id] || {};
      const previous = ['旧版声画核验', status, note].filter(Boolean).join(' · ');
      return [{
        id: unit.id, memo: [records[unit.id]?.memo, previous].filter(Boolean).join('\n'),
        fields: existing.status ? [{...existing, id: field.id, original: field.value}] : [],
      }];
    }),
  };
}

function readReviewRecords(data) {
  if (!Array.isArray(data.units)) return {};
  const knownUnits = new Map(tasks.flatMap(task => task.units.map(unit => [unit.id, unit])));
  const result = {};
  for (const row of data.units) {
    const unit = knownUnits.get(row.id);
    if (!unit || !Array.isArray(row.fields)) continue;
    const knownFields = new Map(unit.fields.map(field => [field.id, field]));
    const fields = {};
    for (const field of row.fields) {
      const original = knownFields.get(field.id);
      if (!original || JSON.stringify(original.value) !== JSON.stringify(field.original)) continue;
      if (!Object.hasOwn(statusLabels, field.status)) continue;
      fields[field.id] = { status: field.status, note: typeof field.note === 'string' ? field.note : '' };
      if (field.correction !== null && field.correction !== undefined) fields[field.id].correction = field.correction;
    }
    result[row.id] = { fields, memo: typeof row.memo === 'string' ? row.memo : '' };
  }
  return result;
}

$('#import').addEventListener('change', async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    let data = JSON.parse(await file.text());
    if (data.task === 'drum-av-repair' && Array.isArray(data.items) && tasks.some(task => task.slug === data.task)) {
      data = readDrumExport(data);
    }
    if (data.version !== version || !Array.isArray(data.units)) throw new Error('版本不一致');
    const imported = readReviewRecords(data);
    if (!Object.keys(imported).length) throw new Error('没有匹配的核对项');
    if (!window.confirm('导入后将覆盖文件包含的单元的当前记录，是否继续？')) return;
    records = {...records, ...imported};
    selectReviewMode(false);
    save();
    toast('已导入核对记录');
  } catch (error) {
    toast('导入失败：' + error.message);
  }
});

const linkedTask = tasks.findIndex(task => '#' + task.slug === window.location.hash);
if (linkedTask >= 0) selectTask(linkedTask);
else renderWorkspace();
