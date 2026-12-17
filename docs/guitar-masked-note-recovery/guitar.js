'use strict';

const $ = selector => document.querySelector(selector);
const dataset = JSON.parse($('#experiment').textContent);
const video = $('#performance');
const audio = $('#rendered');
const comparison = $('#comparison');
const strip = $('#strip');
const scrub = $('#scrub');
const hz = 24;
let current = dataset.segments[0];
const lenses = [
  {ctx: $('#fretting').getContext('2d'), x: 255, y: 43, size: 369},
  {ctx: $('#picking').getContext('2d'), x: 9, y: 345, size: 296}
];
function drawLenses(source) {
  const width = source.videoWidth || source.naturalWidth;
  if (!width) return;
  const k = width / 896;
  for (const {ctx,x,y,size} of lenses) {
    ctx.drawImage(source,x*k,y*k,size*k,size*k,0,0,ctx.canvas.width,ctx.canvas.height);
  }
}
function paintFrame() {
  if (video.readyState >= 2 && !video.seeking) drawLenses(video);
  const {first,last,start_sec,end_sec} = current;
  const frame = Math.min(last-first-1,Math.round(video.currentTime*hz));
  const absolute = (frame+first)/hz;
  const inGap = absolute >= start_sec && absolute < end_sec;
  scrub.value = frame;
  scrub.setAttribute('aria-valuetext',absolute.toFixed(3)+' 秒');
  strip.style.setProperty('--at',(100*frame/(last-first-1))+'%');
  $('#now').textContent = absolute.toFixed(3)+' s';
  $('#clip-state').textContent = inGap ? '琴声已遮蔽' : absolute < start_sec ? '缺口前' : '缺口后';
  $('#clip-state').dataset.gap = inGap ? 'yes':'no';
}
let frameTimer;
function videoLoop() {
  paintFrame();
  if (!video.paused && !video.ended) frameTimer = requestAnimationFrame(videoLoop);
}
video.addEventListener('play', () => {
  audio.pause();
  cancelAnimationFrame(frameTimer);
  videoLoop();
});
for (const type of ['loadeddata','seeked','pause','ended','timeupdate']) {
  video.addEventListener(type,paintFrame);
}
function seek(frame) {
  video.pause();
  const target = Math.max(0,Math.min(current.last-current.first-1,frame));
  video.currentTime = (target+0.001)/hz;
  paintFrame();
}
$('#back').onclick = () => seek(Number(scrub.value)-1);
$('#next').onclick = () => seek(Number(scrub.value)+1);
$('#jump').onclick = () => seek(Math.ceil(current.start_sec*hz)-current.first);
scrub.oninput = () => seek(Number(scrub.value));
$('#rate').onchange = event => {video.playbackRate = Number(event.target.value);};
video.onloadedmetadata = () => {video.playbackRate = Number($('#rate').value);};
function showClip(s) {
  const id = s.id;
  video.pause();
  const clip = 'assets/previews/'+id;
  if (video.getAttribute('src') !== clip+'.mp4') {
    video.poster = clip+'.jpg';
    video.src = clip+'.mp4';
    video.load();
  }
  video.setAttribute('aria-label',id+' 遮蔽版演奏片段，含前后乐句，无对白');
  const img = new Image();
  img.onload = () => {
    if (id === current.id && video.currentTime === 0) drawLenses(img);
  };
  img.src = clip+'.jpg';
  $('#clip-download').href = clip+'.mp4';
  $('#clip-title').textContent = s.start_sec.toFixed(2)+' – '+s.end_sec.toFixed(2)+' 秒 · '+s.count+' 组起音';
  const duration = s.last-s.first-1;
  strip.style.setProperty('--begin',100*(s.start_sec*hz-s.first)/duration+'%');
  strip.style.setProperty('--width',100*s.duration_sec*hz/duration+'%');
  scrub.max=duration;
  $('#from').textContent = (s.first/hz).toFixed(2)+' s';
  $('#to').textContent = (s.last/hz).toFixed(2)+' s';
  paintFrame();
}

// The score is evaluated from unrounded component totals.
const ranges = [...document.querySelectorAll('#ranges input')];
function calculate() {
  const weights = [20,30,50];
  const terms = ranges.map((input,i) => {
    input.nextElementSibling.textContent = input.value+' / '+input.max;
    return weights[i]+' × '+input.value+'/'+input.max;
  });
  const value = ranges.reduce((sum,item,i) => sum+weights[i]*Number(item.value)/Number(item.max),0);
  const formatted = (Math.round((value+1e-10)*100)/100).toFixed(2);
  $('#grade').textContent = formatted;
  $('#equation').textContent = terms.join(' ＋ ')+(Math.abs(value-Number(formatted))<1e-9?' = ':' ≈ ')+formatted;
}
for (const range of ranges) range.oninput = calculate;
calculate();

const descriptions = {
  E1: '22 个起音全部匹配，其中 11 个音高也正确。看 24.695 秒处，模型同时写了 MIDI 58、60、67。找准拨弦时刻后，还要判断这一拍究竟弹响了几个音。',
  E2: '模型写了 17 个音，参考有 18 个音。15 个起音匹配，其中 12 个音高也正确，3 个同时满足止音条件。',
  E3: 'E3 与 E2 的起音匹配数相同，都是 15 个。这里有 11 个匹配音高，最终满足全部条件的有 4 个。',
  E4: '五段中起音 F1 最低。17 个预测里有 10 个匹配起音，7 个同时匹配音高，2 个还满足止音条件。可以回看左手换把和右手拨弦是否落在同一帧。',
  E5: '17 个预测全部匹配起音，12 个还匹配了音高，9 个同时满足止音条件。三项联合 F1 在五段中最高。'
};
const pitches = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const pitchName = midi => pitches[midi%12]+(Math.floor(midi/12)-1);
const roll = $('#roll');
const svgNS = 'http://www.w3.org/2000/svg';
function svgElement(tag,attrs,text) {
  const n=document.createElementNS(svgNS,tag);
  for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,v);
  if (text !== undefined) n.textContent=text;
  return n;
}
let bars=[], marker, timeX;
function drawRoll() {
  const width=Math.max(240,roll.clientWidth);
  const x0=35, x1=width-14, top=14;
  const svg = svgElement('svg',{role:'img','aria-label':current.id+' 模型预测的音高和持续时间，完整清单见下方逐音交付'});
  roll.replaceChildren(svg);
  const height=svg.clientHeight || 260;
  const bottom=height-27;
  const y=midi=>top+(73-midi)/35*(bottom-top);
  timeX=t=>x0+(t/current.duration_sec)*(x1-x0);
  for (const note of [40,45,50,55,60,65,70]) {
    svg.append(svgElement('line',{x1:x0,x2:x1,y1:y(note),y2:y(note),class:'beat'}));
    svg.append(svgElement('text',{x:8,y:y(note)+4},pitchName(note)));
  }
  for (let i=0; i<=4; i++) {
    const x=timeX(i);
    if (x>x1-20) continue;
    svg.append(svgElement('line',{x1:x,x2:x,y1:top,y2:bottom,class:'beat'}));
    svg.append(svgElement('text',{x,y:height-8,'text-anchor':'middle'},(current.start_sec+i).toFixed(2)));
  }
  bars = [];
  for (const note of dataset.notes.filter(n=>n.segment_id===current.id)) {
    const start=note.start_sec-current.start_sec, end=note.end_sec-current.start_sec;
    const rect=svgElement('rect',{x:timeX(start),y:y(note.midi)-2.7,width:Math.max(2,timeX(end)-timeX(start)),height:5.4,rx:1.5,class:note.midi<52?'tone low':'tone'});
    rect.append(svgElement('title',{},pitchName(note.midi)+' · '+note.start_sec.toFixed(3)+' – '+note.end_sec.toFixed(3)+' s'));
    svg.append(rect);
    bars.push({start,end,rect});
  }
  marker=svgElement('line',{y1:top,y2:bottom,class:'marker'});
  svg.append(marker);
  markTime();
}
function markTime() {
  if (!marker) return;
  const t=Math.min(current.duration_sec,audio.currentTime);
  const x=timeX(t);
  marker.setAttribute('x1',x);
  marker.setAttribute('x2',x);
  for (const bar of bars) bar.rect.classList.toggle('active',t>=bar.start && t<bar.end);
}
// The MP3 starts at the gap. Video clips also contain the surrounding music.
function alignVideo(force=false) {
  if (comparison.readyState < 1) return;
  const target=current.start_sec-current.first/hz+Math.min(current.duration_sec,audio.currentTime);
  if (force || (!comparison.seeking && Math.abs(comparison.currentTime-target)>.075)) {
    comparison.currentTime=target;
  }
}
comparison.onloadedmetadata=()=>alignVideo(true);
audio.addEventListener('playing',()=>{
  alignVideo();
  comparison.play().catch(()=>{}); // Some phones restrict inline video in low power mode.
});
for(const type of ['pause','waiting','ended'])audio.addEventListener(type,()=>{
  comparison.pause();
  alignVideo(true);
});
audio.addEventListener('seeked',()=>alignVideo(true));
audio.addEventListener('timeupdate',()=>alignVideo());
let audioTimer;
function audioLoop(){
  markTime();
  if (!audio.paused && !audio.ended) audioTimer=requestAnimationFrame(audioLoop);
}
audio.onplay = () => {
  video.pause();
  cancelAnimationFrame(audioTimer);
  audioLoop();
};
for(const type of ['seeked','timeupdate','ended','pause']) audio.addEventListener(type,markTime);
function showRoll(s) {
  audio.pause();
  comparison.pause();
  comparison.poster='assets/previews/'+s.id+'.jpg';
  comparison.src='assets/previews/'+s.id+'.mp4';
  comparison.muted=true;
  const path='results/'+s.id+'.mp3';
  if (audio.getAttribute('src')!==path) {
    audio.src=path;
    audio.load();
  }
  const stats=dataset.scores[s.id];
  const notes=dataset.notes.filter(n=>n.segment_id===s.id);
  $('#segment-name').textContent=s.id+' · '+s.start_sec.toFixed(2)+' – '+s.end_sec.toFixed(2)+' 秒';
  $('#segment-count').textContent='模型提交 '+notes.length+' 个音符';
  $('#observation').textContent=descriptions[s.id];
  const rates={onset:stats.onset.f1,pitch:stats.onset_pitch.f1,full:stats.onset_offset_pitch.f1};
  for (const [key,rate] of Object.entries(rates)) {
    $('#f-'+key).textContent=(100*rate).toFixed(2)+'%';
    $('#m-'+key).value=rate;
  }
  const rows=notes.map(n=>{
    const tr=document.createElement('tr');
    for (const value of [pitchName(n.midi),n.midi,n.start_sec.toFixed(3),n.end_sec.toFixed(3)]) {
      const td=document.createElement('td');
      td.textContent=value;
      tr.append(td);
    }
    return tr;
  });
  $('#note-rows').replaceChildren(...rows);
  drawRoll();
}
function choose(id) {
  current=dataset.segments.find(s=>s.id===id);
  for (const item of document.querySelectorAll('[data-segment]')) {
    item.setAttribute('aria-pressed',String(item.dataset.segment===id));
  }
  for(const tr of document.querySelectorAll('[data-result]'))tr.setAttribute('aria-current',String(tr.dataset.result===id));
  showClip(current);
  showRoll(current);
}
for (const button of document.querySelectorAll('[data-segment]')) {
  button.onclick=()=>{
    if(current.id!==button.dataset.segment) choose(button.dataset.segment);
    if(button.closest('.segment-scores'))$('.frame-inspector').scrollIntoView({block:'start'});
  };
}
$('#to-analysis').onclick=()=>video.pause();
$('#to-video').onclick=()=>audio.pause();
choose('E1');
new ResizeObserver(drawRoll).observe(roll);
