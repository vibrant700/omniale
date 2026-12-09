'use strict';

const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const timeText = (value, digits = 3) => Number(value).toFixed(digits).replace(/0+$/, '').replace(/\.$/, '');
const formatValue = value => Array.isArray(value) ? value.map(v => timeText(v)).join('–') + ' 秒' : value;

function renderMedia(clip, task) {
  if (clip.windowOnly) {
    const durationMs = Math.round((clip.end - clip.origin) * 1000);
    return '<article class="media-card" data-clip="' + escapeHtml(clip.id) + '">' +
      '<div class="media-title"><strong>' + escapeHtml(clip.label) + '</strong><span>' + escapeHtml(clip.sourceName) + '</span></div>' +
      '<audio controls preload="metadata" src="' + escapeHtml(clip.src) + '"></audio>' +
      '<div class="media-details"><div class="media-legend"><span class="interval">' + escapeHtml(formatValue(clip.focus)) + '</span><span>' + durationMs + ' ms</span></div>' +
      '<div class="play-actions"><button data-play="context" class="focus-play">从头播放</button><label class="media-loop"><input type="checkbox" data-loop>循环</label></div></div></article>';
  }
  const duration = clip.end - clip.origin;
  const position = (clip.focus[0] - clip.origin) / duration * 100;
  const width = (clip.focus[1] - clip.focus[0]) / duration * 100;
  const sourceInfo = clip.offset ? clip.sourceName + ' · 原片时码 ' + timeText(clip.origin + clip.offset) + '–' + timeText(clip.end + clip.offset) + 's' : clip.sourceName;
  return '<article class="media-card" data-clip="' + escapeHtml(clip.id) + '"><div class="media-title"><strong>' + escapeHtml(clip.label) +
    '</strong><span>' + escapeHtml(sourceInfo) + '</span></div><' + clip.kind + ' controls preload="metadata" playsinline src="' + escapeHtml(clip.src) + '"></' + clip.kind + '>' +
    '<div class="media-details"><div class="time-info"><strong class="current-time">' + clip.origin.toFixed(3) + ' s</strong><span>' + escapeHtml(task.clock) +
    (clip.offset ? '<small class="source-time"></small>' : '') + '</span></div>' +
    '<div class="timeline"><div class="timeline-track"><i style="left:' + position + '%;width:' + width + '%"></i></div><input aria-label="定位片段时间" type="range" min="0" max="' + duration + '" step="0.01" value="0"></div>' +
    '<div class="media-legend"><span>' + timeText(clip.origin) + 's</span><span class="interval">现有标注 ' + escapeHtml(formatValue(clip.focus)) + '</span><span>' + timeText(clip.end) + 's</span></div>' +
    '<div class="play-actions"><button data-play="focus" class="focus-play">播放标注区间</button><button data-play="context">播放上下文</button><button data-step="-0.1">−0.1s</button><button data-step="0.1">+0.1s</button>' +
    '<label><select aria-label="播放速度"><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label></div></div></article>';
}
function renderSources(unit) {
  if (unit.evidence) return '<div class="source-details"><p>' + escapeHtml(unit.source) +
    '</p>' + (unit.note ? '<p>' + escapeHtml(unit.note) + '</p>' : '') + '</div>';
  const quotes = (unit.sourceQuotes || []).map(quote =>
    '<div class="source-quote"><strong>' + escapeHtml(quote.id + ' · ' + quote.title + ' · #' + quote.ids.join('、#')) +
    '</strong>' + quote.lines.map(line => '<div>' + escapeHtml(line) + '</div>').join('') + '</div>'
  ).join('');
  return '<details class="source-details"' + (unit.sourceQuotes || unit.note ? ' open' : '') +
    '><summary>原始标注依据</summary><p>' + escapeHtml(unit.source) + '</p>' +
    (unit.note ? '<p>' + escapeHtml(unit.note) + '</p>' : '') + quotes + '</details>';
}
function renderEvidence(unit, field) {
  if (!field.evidence?.length) return '';
  const alternates = field.alternates?.length ? '<p>等价区间 ' +
    escapeHtml(field.alternates.map(formatValue).join(' 或 ')) + '。核对任一处即可。</p>' : '';
  return '<div class="field-evidence">' + alternates + '<div class="evidence-buttons">' +
    field.evidence.map(id => {
      const {range, modality} = unit.evidence[id];
      return '<button class="play-field" data-evidence="' + id + '">播放 #' + id + ' · ' +
        escapeHtml(modality + ' · ' + formatValue(range)) + '</button>';
    }).join('') + '</div><details><summary>原始标注</summary>' +
    field.evidence.map(id => {
      const source = unit.evidence[id];
      return '<div class="source-quote"><strong>#' + id + ' · ' + escapeHtml(formatValue(source.range)) + '</strong>' +
        source.attributes.map(([label, value]) => '<div><span class="evidence-label">' +
          escapeHtml(label) + '</span> ' + escapeHtml(value) + '</div>').join('') + '</div>';
    }).join('') + '</details></div>';
}

function playRange(control, range) {
  const { media, clip } = control;
  control.stop = range ? Math.min(range[1], clip.end) - clip.origin : null;
  media.currentTime = range ? Math.max(range[0] - clip.origin, 0) : 0;
  media.play().catch(() => toast('请检查媒体加载状态。'));
}
function bindMedia(clip) {
  const card = [...document.querySelectorAll('[data-clip]')].find(element => element.dataset.clip === clip.id);
  const media = card.querySelector('audio,video');
  const slider = card.querySelector('input[type=range]');
  const clock = card.querySelector('.current-time');
  const sourceClock = card.querySelector('.source-time');
  const control = { media, clip, card, stop: null };
  mediaPlayers.set(clip.id, control);
  media.addEventListener('error', () => toast('无法加载 ' + clip.sourceName + '，请确认媒体文件与网页同目录保存。'));
  media.addEventListener('play', () => {
    for (const other of mediaPlayers.values()) if (other !== control) other.media.pause();
  });
  card.querySelectorAll('[data-play]').forEach(button => button.addEventListener('click', () => {
    playRange(control, button.dataset.play === 'focus' ? clip.focus : null);
  }));
  if (clip.windowOnly) {
    card.querySelector('[data-loop]').addEventListener('change', event => { media.loop = event.target.checked; });
    return;
  }
  const syncTime = () => {
    if (control.stop !== null && media.currentTime >= control.stop) {
      media.pause();
      const stop = control.stop;
      control.stop = null;
      media.currentTime = stop;
    }
    clock.textContent = (clip.origin + media.currentTime).toFixed(3) + ' s';
    if (sourceClock) sourceClock.textContent = '视角原片 ' + (clip.origin + clip.offset + media.currentTime).toFixed(3) + ' s';
    slider.value = media.currentTime;
  };
  media.addEventListener('timeupdate', syncTime);
  media.addEventListener('seeked', syncTime);
  media.addEventListener('loadedmetadata', () => { slider.max = media.duration; syncTime(); });
  slider.addEventListener('input', () => { control.stop = null; media.currentTime = Number(slider.value); });
  card.querySelector('select').addEventListener('change', event => media.playbackRate = Number(event.target.value));
  card.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
    media.pause();
    control.stop = null;
    media.currentTime = Math.min(media.duration || clip.end - clip.origin, Math.max(0, media.currentTime + Number(button.dataset.step)));
  }));
  syncTime();
}
