'use strict';

(() => {
  const $ = (id) => document.getElementById(id);
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number = (value) => Number(value).toLocaleString('en-US', {maximumFractionDigits:2});
  const clock = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2,'0')}:${String(Math.floor(seconds % 60)).padStart(2,'0')}`;
  const inline = (value) => escape(value).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');

  // Small, escaped Markdown renderer for the public prompt and original answers.
  // Raw HTML and Markdown URLs are deliberately treated as text.
  function markdown(value) {
    const lines = String(value ?? '').replace(/\r/g,'').split('\n');
    const out = [];
    const cells = (line) => line.trim().replace(/^\||\|$/g,'').split('|').map((s) => s.trim());
    for (let i = 0; i < lines.length;) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (/^\s*```/.test(line)) {
        const code = []; i++;
        while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]);
        i++; out.push(`<pre>${escape(code.join('\n'))}</pre>`); continue;
      }
      const heading = line.match(/^(#{1,6})\s+(.+)$/);
      if (heading) { const level = Math.min(heading[1].length + 1, 6); out.push(`<h${level}>${inline(heading[2])}</h${level}>`); i++; continue; }
      if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i+1])) {
        const head = cells(line); i += 2; const rows = [];
        while (i < lines.length && lines[i].trim().includes('|')) rows.push(cells(lines[i++]));
        out.push(`<div class="table-wrap"><table><thead><tr>${head.map((s) => `<th>${inline(s)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((s) => `<td>${inline(s)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue;
      }
      if (/^\s*[-*]\s/.test(line) || /^\s*\d+\.\s/.test(line)) {
        const ordered = /^\s*\d+\.\s/.test(line); const tag = ordered ? 'ol' : 'ul'; const items = [];
        const pattern = ordered ? /^\s*\d+\.\s+(.+)$/ : /^\s*[-*]\s+(.+)$/;
        while (i < lines.length && pattern.test(lines[i])) items.push(`<li>${inline(lines[i++].replace(pattern,'$1'))}</li>`);
        out.push(`<${tag}>${items.join('')}</${tag}>`); continue;
      }
      const para = [line]; i++;
      while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|\s*[-*]\s|\s*\d+\.\s|\s*```)/.test(lines[i]) && !(lines[i].includes('|') && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i+1] || ''))) para.push(lines[i++]);
      out.push(`<p>${para.map(inline).join('<br>')}</p>`);
    }
    return out.join('\n');
  }

  let data, selected, pageIndex = 0;
  const getSystem = () => data.systems[selected];

  async function fetchFile(path, asJSON = true) {
    const response = await fetch(path, {cache:'no-store'});
    if (!response.ok) throw new Error(`${path}：HTTP ${response.status}`);
    return asJSON ? response.json() : response.text();
  }
  function rubricItem(item, title, method, extra = '') {
    return `<details class="atom-rule" id="rule-${escape(item.id)}"><summary><span class="rule-id">${escape(item.id)}</span><span class="rule-title">${escape(title)}</span><span class="rule-weight">${item.displayWeight === '按题汇总' ? item.displayWeight : '满分' + escape(item.displayWeight || number(item.weight)) + '分'}</span></summary><div class="rule-body"><dl><dt>得1条件</dt><dd>${escape(item.passCondition)}</dd><dt>得0条件</dt><dd>${escape(item.zeroCondition)}</dd><dt>判断方式</dt><dd>${escape(method)}</dd>${item.boundary ? `<dt>本项边界</dt><dd>${escape(item.boundary)}</dd>` : ''}</dl>${extra}</div></details>`;
  }
  function referenceText(item) {
    const intervals = [item.reference,...(item.alternativeReferences || [])];
    return intervals.map((ref,i) => `${intervals.length > 1 ? '#'+(i+1)+' ' : ''}${number(ref.start)}–${number(ref.end)}秒`).join('；或 ');
  }
  function timeSummary(q) {
    const summary = q.timeSummary;
    return `${summary.hits}/${summary.events}事件命中＝${number(summary.score)} /3分`;
  }
  function renderRubric() {
    const system = data.systems[data.defaultSystem];
    $('time-events-count').textContent = '57 个事件 · 十题共 30 分';
    $('rubric-time-title').textContent = '时间定位 · 57 项 · 30 分';
    $('rubric-facts-list').innerHTML = system.qa.map((q) => `<div class="rule-section"><h4>${escape(q.id)} · ${escape(q.title)}</h4>${q.qaChecks.map((item) => rubricItem({...item,displayWeight:'按题汇总'},item.proposition,'代码核对本条事实是否与允许值匹配，每题四条全对得 5 分。')).join('')}</div>`).join('');
    $('rubric-time-list').innerHTML = system.qa.map((q) => `<div class="rule-section"><h4>${escape(q.id)} · ${escape(q.title)} <small>${q.evidenceChecks.length}个事件 · 合计3分</small></h4>${q.evidenceChecks.map((item) => rubricItem({...item,displayWeight:`3/${q.evidenceChecks.length}`},item.title || item.proposition,'代码按题号、角色、模态和次序匹配证据，并计算提交与真值的 tIoU。tIoU ≥ 0.5 算命中。',`<p class="note">${item.modality === 'audio' ? '音频指导' : '视频动作'} · 标注真值：${referenceText(item)}。源事件：${(item.sourceEventIds || []).map((id) => '#'+escape(id)).join('、')}。${item.alternativeReferences?.length ? '等价标注区间任选一段通过即可，不重复增加分子。' : ''}</p>`)).join('')}</div>`).join('');
    $('rubric-manual-list').innerHTML = system.manual.dimensions.map((dim) => `<div class="rule-section"><h4>${escape(dim.id)} · ${escape(dim.title)} <small>五项 · 5分</small></h4><p class="note">${escape(dim.criterion)}</p>${system.manual.items.filter((item) => item.dimension === dim.id).map((item) => rubricItem(item,item.proposition,'Hydrogen 逐页检查正文、截图和图内标注，每项通过得 1 分。')).join('')}</div>`).join('');
  }
  function activateTab(id, focus = false) {
    for (const button of document.querySelectorAll('[data-tab]')) {
      const active = button.dataset.tab === id;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      $(`pane-${button.dataset.tab}`).hidden = !active;
      if (active && focus) button.focus();
    }
  }
  function renderPage(index) {
    const delivery = getSystem().delivery;
    pageIndex = Math.max(0, Math.min(delivery.pages - 1, index));
    $('manual-page').value = String(pageIndex + 1);
    $('manual-image').src = delivery.pageImages[pageIndex];
    $('manual-image').alt = `${getSystem().label}实际交付 · 第${pageIndex + 1}页 · ${delivery.pageTopics[pageIndex] || ''}`;
    $('page-full').href = delivery.pageImages[pageIndex];
    $('page-label').textContent = `${String(pageIndex + 1).padStart(2,'0')} / ${String(delivery.pages).padStart(2,'0')}`;
    $('prev-page').disabled = pageIndex === 0;
    $('next-page').disabled = pageIndex === delivery.pages - 1;
  }
  function renderQuestions(system) {
    const groups = system.result.groups;
    $('qa-summary').innerHTML = `<table class="qa-summary-table"><thead><tr><th>题目</th><th>回答 /5</th><th>时间 /3</th><th>事件命中</th><th>合计 /8</th></tr></thead><tbody>${system.qa.map(q => `<tr><td><a href="#${q.id}" data-open-question="${q.id}">${q.id} · ${escape(q.title)}</a></td><td>${q.scores.answer}</td><td>${number(q.scores.time)}</td><td>${q.timeSummary.hits}/${q.timeSummary.events}</td><td>${number(q.scores.total)}</td></tr>`).join('')}<tr><td><b>合计</b></td><td><b>${groups.answer.score} /50</b></td><td><b>${number(groups.time.score)} /30</b></td><td>各题独立折算</td><td><b>${number(groups.answer.score + groups.time.score)} /80</b></td></tr></tbody></table>`;
    $('qa-list').innerHTML = system.qa.map(q => {
      const facts = q.qaChecks.map(item => `<li>${escape(item.proposition)} · ${item.value ? "命中" : "未命中"}</li>`).join('');
      const timing = q.evidenceChecks.map(item => `<tr><th scope="row">${item.id} · ${escape(item.title)}</th><td>${item.tiou == null ? "—" : number(item.tiou * 100) + "%"}</td><td>${item.value ? "命中" : "未命中"}</td></tr>`).join('');
      return `<details class="question-card" id="${q.id}"><summary><span class="q-id">${q.id}</span><span class="summary-title">${escape(q.title)}</span><span class="summary-score">${number(q.scores.total)} <small>/8</small></span></summary><div class="detail-body"><h4>题目</h4><p>${escape(q.question)}</p><button class="inline-button source-seek" data-seek="${q.sourceStart}">到源录像 ${clock(q.sourceStart)} ↗</button><h4>回答事实 · ${q.scores.answer}/5</h4><ul>${facts}</ul><h4>时间定位 · ${timeSummary(q)}</h4><div class="table-wrap"><table><thead><tr><th>事件</th><th>tIoU</th><th>判定</th></tr></thead><tbody>${timing}</tbody></table></div></div></details>`;
    }).join('');
  }
  function renderManual(system) {
    const manual = system.manual;
    const passed = manual.items.filter((item) => item.value === 1).length;
    $('manual-score-intro').textContent = `固定20项，通过${passed}项；每项0或1分，得${manual.score}/20。四个分组分别汇总，不额外给整体印象分，也不按缺陷数量将整组归零。`;
    $('manual-score-table').innerHTML = `<table class="manual-dimension-table"><thead><tr><th>分组</th><th>五个固定原子项</th><th>通过 /5</th><th>得分 /5</th></tr></thead><tbody>${manual.dimensions.map((dim) => `<tr><td><b>${escape(dim.title)}</b><span class="dim-id">${dim.id}</span></td><td>${dim.itemIds.map((id) => `<a href="#${id}" data-open-error="${id}">${id}</a>`).join('、')}</td><td class="num">${dim.passedCount}</td><td class="num"><b>${dim.score}</b></td></tr>`).join('')}<tr><td colspan="3"><b>手册合计 · ${passed}/20项通过</b></td><td class="num"><b>${manual.score} /20</b></td></tr></tbody></table>`;
    $('manual-errors').innerHTML = manual.items.map((item) => `<details class="error-card" id="${item.id}"><summary><span class="q-id">${item.id}</span><span class="summary-title">${escape(item.title)}</span><span class="status ${item.value ? 'pass' : 'fail'}">${item.value} · ${item.value ? '通过' : '未通过'}</span><span class="summary-score">${item.score} <small>/1</small></span></summary><div class="detail-body"><dl><dt>唯一计分要求</dt><dd>${escape(item.proposition)}</dd><dt>得1的条件</dt><dd>${escape(item.passCondition)}</dd><dt>本项边界</dt><dd>${escape(item.boundary)}</dd><dt>实际手册依据 · 第${item.manualPages.join('、')}页</dt><dd>${escape(item.manualEvidence)}</dd><dt>判定理由</dt><dd>${escape(item.reason)}</dd></dl><p class="note">源事件：${(item.sourceEventIds || []).map((id) => `#${id}`).join('、')}；本项${item.score}分。</p><button class="inline-button" data-manual-page="${item.manualPages[0]}">查看手册第${item.manualPages[0]}页 →</button></div></details>`).join('');
  }
  function renderExecution() {
    $('execution-intro').textContent = '交付包括结构化事实、原录像事件区间和图解手册。门控通过后，评分器先核对事实和定位，再把实际提交的 PDF 页面交给 Hydrogen 单轮评审。';
  }
  function renderAnalysis(system) {
    const groups = system.result.groups;
    $('analysis-intro').textContent = `问题与证据${number(groups.answer.score + groups.time.score)}/80，手册${number(groups.manual.score)}/20。`;
    const lowest = system.qa.filter((q) => q.scores.total < q.scores.maximum).sort((a,b) => a.scores.total - b.scores.total).slice(0,3);
    $('qa-findings').innerHTML = lowest.length ? `<h3>回答与证据中的主要失分</h3><p class="note">以下三题得分较低，展开可查看具体未通过项。</p>${lowest.map((q) => `<details class="disclosure"><summary>${escape(q.id)} · ${escape(q.title)} · ${number(q.scores.total)}/8</summary><p class="note">回答${number(q.scores.answer)}/5，时间${number(q.scores.time)}/3；${q.timeSummary.hits}/${q.timeSummary.events}事件命中。</p>${q.qaChecks.concat(q.evidenceChecks).filter((c) => c.value === 0).map((c) => `<p><b>${escape(c.id)}：</b>${escape(c.title || c.proposition)}</p>`).join('')}<a href="#${q.id}" data-open-question="${q.id}">查看${q.id}全部判定 ↑</a></details>`).join('')}<h3>手册未通过项</h3>` : '';
    $('failure-findings').innerHTML = system.manual.dimensions.filter((dim) => dim.passedCount < 5).map((dim) => {
      const failed = system.manual.items.filter((item) => item.dimension === dim.id && item.value === 0);
      return `<article class="finding"><h3>${escape(dim.title)} · ${dim.score}/5</h3>${failed.map((item) => `<p><a href="#${item.id}" data-open-error="${item.id}">${item.id} · ${escape(item.title)}</a>：${escape(item.reason)}</p>`).join('')}<p class="note">本组通过${dim.passedCount}/5项。<a href="#pane-manual" data-show-tab="manual">查看每项条件与手册依据 ↑</a></p></article>`;
    }).join('');
    $('review-images').innerHTML = (system.manual.reviewImages || []).map((img) => `<figure><a href="${escape(img.src)}" target="_blank" rel="noopener"><img src="${escape(img.src)}" alt="${escape(img.caption)}" loading="lazy"></a><figcaption>${escape(img.caption)} <button class="inline-button" data-manual-page="${img.page}">查看整页 ↗</button></figcaption></figure>`).join('');
    $('review-disclosure').hidden = !(system.manual.reviewImages || []).length;
    $('review-intro').textContent = '以下保留当前模型实际交付的标注原样，可与手册20项中的图内指认条件和判定依据对照。';
  }
  function selectSystem(id, updateURL = true) {
    selected = Object.hasOwn(data.systems,id) ? id : data.defaultSystem;
    const system = getSystem(); const delivery = system.delivery;
    $('result-system').value = selected;
    for (const row of document.querySelectorAll('#systems-table tr')) row.classList.toggle('active', row.dataset.system === selected);
    for (const button of document.querySelectorAll('[data-select-system]')) { const active = button.dataset.selectSystem === selected; button.setAttribute('aria-pressed',String(active)); button.textContent = active ? '查看当前结果 ↓' : '查看交付与评分 ↓'; }
    $('system-status').textContent = `${system.label} · ${number(system.result.score)} /100`;
    $('run-config').innerHTML = '<div><dt>解题模型</dt><dd>GPT-6.2 Astra · xhigh · Codex</dd></div><div><dt>手册评审</dt><dd>Hydrogen（gemini-4-hydrogen，HIGH，单轮）</dd></div><div><dt>交付硬门控</dt><dd>通过</dd></div>';
    $('delivery-title').textContent = system.label + ' · ' + delivery.pages + ' 页实际手册';
    $('delivery-description').textContent = '本轮交付的 PDF 和 Word，可逐页查看。';
    for (const [element,key] of [['download-pdf','pdf'],['download-docx','docx'],['download-report','report']]) $(element).href = delivery[key];
    $('manual-page').innerHTML = delivery.pageImages.map((_,i) => `<option value="${i+1}">第${i+1}页 · ${escape(delivery.pageTopics[i] || '')}</option>`).join('');
    renderPage(0); renderQuestions(system); renderManual(system); renderExecution(); renderAnalysis(system);
    $('source-chapter').innerHTML = '<option value="0">完整录像 · 从头开始</option>' + system.qa.map((q) => `<option value="${q.sourceStart}">${q.id} · ${escape(q.title)} · ${clock(q.sourceStart)}</option>`).join('');
    if (updateURL) { const url = new URL(location.href); url.searchParams.set('model',selected); history.replaceState(null,'',url); }
  }
  async function seekSource(time) {
    const video = $('source-video');
    if (video.readyState < 1) await new Promise((resolve) => video.addEventListener('loadedmetadata',resolve,{once:true}));
    video.pause(); video.currentTime = Number(time);
    $('video-status').textContent = `已定位 ${clock(Number(time))}，点击播放可听取该片段。`;
    video.scrollIntoView({behavior:'smooth',block:'center'});
  }
  function openQuestion(id) { activateTab('qa'); const node = $(id); if (node) { node.open = true; node.scrollIntoView({behavior:'smooth',block:'start'}); } }
  function openError(id) { activateTab('manual'); const node = $(id); if (node) { node.open = true; node.scrollIntoView({behavior:'smooth',block:'start'}); } }
  function openRubric(id) {
    const node = $(id); if (!node?.matches('#scoring details')) return;
    node.open = true;
    for (let parent = node.parentElement.closest('details'); parent; parent = parent.parentElement.closest('details')) parent.open = true;
    node.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function handleHash() { if (/^#(?:rubric-|rule-)/.test(location.hash)) openRubric(location.hash.slice(1)); else if (/^#Q\d+$/.test(location.hash)) openQuestion(location.hash.slice(1)); else if (/^#M\d{2}-\d{2}$/.test(location.hash)) openError(location.hash.slice(1)); else if (location.hash === '#pane-qa') activateTab('qa'); else if (location.hash === '#pane-manual') activateTab('manual'); }

  document.addEventListener('click',(event) => {
    const target = event.target.closest('button,a'); if (!target) return;
    if (target.dataset.tab) activateTab(target.dataset.tab);
    if (target.dataset.selectSystem) { selectSystem(target.dataset.selectSystem); activateTab('delivery'); $('result-system').scrollIntoView({behavior:'smooth',block:'center'}); }
    if (target.dataset.seek) seekSource(target.dataset.seek);
    if (target.dataset.manualPage) { activateTab('delivery'); renderPage(Number(target.dataset.manualPage)-1); $('manual-page').scrollIntoView({behavior:'smooth',block:'center'}); }
    if (target.dataset.openQuestion) { event.preventDefault(); openQuestion(target.dataset.openQuestion); history.replaceState(null,'',`#${target.dataset.openQuestion}`); }
    if (target.dataset.openError) { event.preventDefault(); openError(target.dataset.openError); history.replaceState(null,'',`#${target.dataset.openError}`); }
    if (target.dataset.openRubric) { event.preventDefault(); openRubric(target.dataset.openRubric); history.replaceState(null,'',`#${target.dataset.openRubric}`); }
    if (target.dataset.showTab) { event.preventDefault(); activateTab(target.dataset.showTab); $('result-system').scrollIntoView({behavior:'smooth',block:'start'}); }
  });
  document.querySelector('.result-tabs').addEventListener('keydown',(event) => {
    const tabs = [...document.querySelectorAll('[data-tab]')]; let index = tabs.indexOf(document.activeElement);
    if (index < 0) return;
    if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') index = (index + tabs.length - 1) % tabs.length;
    else if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = tabs.length - 1;
    else return;
    event.preventDefault(); activateTab(tabs[index].dataset.tab,true);
  });
  $('result-system').addEventListener('change',(event) => selectSystem(event.target.value));
  $('manual-page').addEventListener('change',(event) => renderPage(Number(event.target.value)-1));
  $('prev-page').addEventListener('click',() => renderPage(pageIndex-1));
  $('next-page').addEventListener('click',() => renderPage(pageIndex+1));
  $('source-chapter').addEventListener('change',(event) => seekSource(event.target.value));
  window.addEventListener('hashchange',handleHash);

  (async () => {
    const loaded = await Promise.allSettled([fetchFile('current/assembly-data.json'),fetchFile('TASK.zh-CN.md',false)]);
    if (loaded[0].status !== 'fulfilled') throw loaded[0].reason;
    data = loaded[0].value;
    if (data.schemaVersion !== 4 || !data.systems[data.defaultSystem]) throw new Error('评分数据版本或默认结果不正确');
    $('task-prompt').innerHTML = loaded[1].status === 'fulfilled' ? markdown(loaded[1].value) : '<p>请通过下方链接阅读题面原文。</p>';
    $('systems-table').innerHTML = Object.entries(data.systems).map(([id,system]) => `<tr data-system="${escape(id)}"><td><b>${escape(system.meta.model)}</b><small>Codex · ${escape(system.meta.reasoningEffort)}</small></td><td class="num total-cell">${number(system.result.score)}</td>${['answer','time','manual'].map((key) => `<td class="num">${number(system.result.groups[key].score)}</td>`).join('')}<td><button data-select-system="${escape(id)}" aria-pressed="false">查看交付与评分 ↓</button></td></tr>`).join('');
    $('result-system').innerHTML = Object.entries(data.systems).map(([id,system]) => `<option value="${escape(id)}">${escape(system.label)}</option>`).join('');
    $('rubric-dimensions').innerHTML = data.systems[data.defaultSystem].manual.dimensions.map((dim) => `<tr><td><b>${escape(dim.title)}</b><span class="dim-id">${dim.id}</span></td><td class="num">${number(dim.weight)}</td><td>${escape(dim.criterion)}</td></tr>`).join('');
    $('task-questions').innerHTML = data.systems[data.defaultSystem].qa.map((q) => `<h3>${escape(q.id)} · ${escape(q.title)}</h3><p>${escape(q.question)}</p>`).join('');
    renderRubric();
    selectSystem(new URLSearchParams(location.search).get('model') || data.defaultSystem);
    $('result-system').disabled = false;
    handleHash();
  })().catch((error) => {
    $('load-error').hidden = false; $('load-error').textContent = `页面资料未能完整载入：${error.message}。请刷新页面，或使用文件下载链接查看。`;
    $('system-status').textContent = '结果载入失败';
  });
})();
