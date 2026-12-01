'use strict';

(() => {
  const $ = (id) => document.getElementById(id);
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number = (value) => Number(value).toLocaleString('en-US', {maximumFractionDigits:3});
  const clock = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2,'0')}:${String(Math.floor(seconds % 60)).padStart(2,'0')}`;
  const duration = (seconds) => { const rounded = Math.round(seconds); return `${Math.floor(rounded / 60)}分${String(rounded % 60).padStart(2,'0')}秒`; };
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

  let data, executions, selected, pageIndex = 0;
  const statuses = {pass:'通过',fail:'未通过'};
  const getSystem = () => data.systems[selected];

  async function fetchFile(path, asJSON = true) {
    const response = await fetch(path, {cache:'no-store'});
    if (!response.ok) throw new Error(`${path}：HTTP ${response.status}`);
    return asJSON ? response.json() : response.text();
  }
  function rubricItem(item, title, method, extra = '') {
    return `<details class="atom-rule" id="rule-${escape(item.id)}"><summary><span class="rule-id">${escape(item.id)}</span><span class="rule-title">${escape(title)}</span><span class="rule-weight">满分${number(item.weight)}分</span></summary><div class="rule-body"><dl><dt>得1条件</dt><dd>${escape(item.passCondition)}</dd><dt>得0条件</dt><dd>${escape(item.zeroCondition)}</dd><dt>判断方式</dt><dd>${escape(method)}</dd>${item.boundary ? `<dt>本项边界</dt><dd>${escape(item.boundary)}</dd>` : ''}</dl>${extra}</div></details>`;
  }
  function renderRubric() {
    const system = data.systems[data.defaultSystem];
    const timeRule = data.scoring.timeRule;
    $('rubric-facts-list').innerHTML = system.qa.map((q) => `<div class="rule-section"><h4>${escape(q.id)} · ${escape(q.title)}</h4>${q.qaChecks.map((item) => rubricItem(item,item.proposition,'GPT-6.1-Sol对照原标注判断语义；本项0或1，乘1分。')).join('')}</div>`).join('');
    $('rubric-time-list').innerHTML = system.qa.map((q) => {
      const item = q.evidenceChecks.find((check) => check.id === `${q.id}-T`);
      const midpoint = (item.reference.start + item.reference.end) / 2;
      const condition = `从本题原答“${timeRule.sourceColumn}”列提取的任一区间覆盖固定事件中点${number(midpoint)}秒；两端各允许${number(timeRule.toleranceSeconds)}秒误差。`;
      const rule = {...item,passCondition:condition,zeroCondition:'未提供可解析的源时间区间，或所有区间均未覆盖该固定事件中点（计入端点容差后）。',boundary:'允许多段区间，未设区间长度上限。只检查时间覆盖，不由本项判断结论或片段解释是否正确。'};
      return rubricItem(rule,`${q.id} · ${item.targetDescription}`,'脚本计算：区间起点−1秒 ≤ 事件中点 ≤ 区间终点＋1秒，命中为1，否则为0；本项乘1分。',`<p class="note">固定参考事件 #${escape(item.reference.eventId)}：${number(item.reference.start)}–${number(item.reference.end)}秒；中点${number(midpoint)}秒。</p>`);
    }).join('');
    $('rubric-support-list').innerHTML = system.qa.map((q) => {
      const item = q.evidenceChecks.find((check) => check.id === `${q.id}-E`);
      return rubricItem(item,`${q.id} · ${item.proposition}`,'GPT-6.1-Sol将实际提交的具体观察、对应结论与源片段对照；本项0或1，乘1分。');
    }).join('');
    $('rubric-manual-list').innerHTML = system.manual.dimensions.map((dim) => `<div class="rule-section"><h4>${escape(dim.id)} · ${escape(dim.title)} <small>五项 · 10分</small></h4><p class="note">${escape(dim.criterion)}</p>${system.manual.items.filter((item) => item.dimension === dim.id).map((item) => rubricItem(item,item.proposition,'GPT-6.1-Sol逐页对照手册正文、截图和图内标注；满足为1，不满足为0，再乘2分。')).join('')}</div>`).join('');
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
  function checkTable(checks) {
    return `<div class="table-wrap"><table class="check-table"><thead><tr><th>原子项</th><th>0/1</th><th>得分</th><th>要求与判定依据</th></tr></thead><tbody>${checks.map((check) => {
      const references = (check.evidenceRows || []).map((row) => `<p class="submitted-row"><b>${escape(row.rowId || row.id)} · 原答第${row.lineNumber}行</b><br>${escape(row.rawText)}</p>`).join('');
      const matched = (check.matchedIntervals || []).map((row) => `${escape(row.token)}（原答第${row.lineNumber}行）`).join('；');
      return `<tr><td>${escape(check.title || '事实 '+check.id.split('-').pop())}<small>${escape(check.id)}</small></td><td><span class="status ${check.value ? 'pass' : 'fail'}">${check.value} · ${check.value ? '通过' : '未通过'}</span></td><td class="num">${number(check.score)} / ${number(check.maximum)}</td><td>${check.proposition ? `<b>${escape(check.proposition)}</b><br>` : ''}${escape(check.reason)}${check.answerQuote ? `<blockquote class="answer-quote">${escape(check.answerQuote)}</blockquote>` : ''}${check.reference ? `<p class="note">固定事件：${number(check.reference.start)}–${number(check.reference.end)}秒；中点匹配、端点容差1秒。</p>` : ''}${matched ? `<p class="note">命中的原区间：${matched}</p>` : ''}${check.legacyLengthAdapterAffected ? '<p class="note">本题命中使用了超过20秒的原区间；本页时间口径未设区间长度上限。</p>' : ''}${references ? `<details class="compact"><summary>查看实际提交的证据行</summary>${references}</details>` : ''}</td></tr>`;
    }).join('')}</tbody></table></div>`;
  }
  function renderQuestions(system) {
    const groups = system.result.groups;
    $('qa-summary').innerHTML = `<table class="qa-summary-table"><thead><tr><th>题目</th><th>回答 /4</th><th>时间 /1</th><th>支持 /1</th><th>合计 /6</th></tr></thead><tbody>${system.qa.map((q) => `<tr><td><a href="#${q.id}" data-open-question="${q.id}">${escape(q.id)} · ${escape(q.title)}</a></td><td class="num">${q.scores.answer}</td><td class="num">${q.scores.time}</td><td class="num">${q.scores.support}</td><td class="num">${q.scores.total}</td></tr>`).join('')}<tr><td><b>合计</b></td><td class="num"><b>${groups.answer.score} /40</b></td><td class="num"><b>${groups.time.score} /10</b></td><td class="num"><b>${groups.support.score} /10</b></td><td class="num"><b>${groups.answer.score + groups.time.score + groups.support.score} /60</b></td></tr></tbody></table>`;
    $('qa-list').innerHTML = system.qa.map((q) => `<details class="question-card" id="${q.id}"><summary><span class="q-id">${q.id}</span><span class="summary-title">${escape(q.title)}</span><span class="summary-score">${q.scores.total} <small>/6</small></span></summary><div class="detail-body"><h4>题目</h4><p class="question-text">${escape(q.question)}</p><button class="inline-button source-seek" data-seek="${q.sourceStart}">到源录像 ${clock(q.sourceStart)} ↗</button><h4>Agent实际回答（完整原文）</h4><div class="answer">${markdown(q.candidateAnswer)}</div><h4>原标注的参考事实</h4><p class="note">${escape(q.annotationBasis)}</p><h4>四条回答原子项 · ${q.scores.answer}/4</h4>${checkTable(q.qaChecks)}<h4>时间与证据支持 · ${q.scores.time + q.scores.support}/2</h4>${checkTable(q.evidenceChecks)}<p class="judgment-total">本题：回答${q.scores.answer}＋时间${q.scores.time}＋支持${q.scores.support}＝<b>${q.scores.total} /6分</b>。六项分别判定；时间命中不保证片段解释正确，其他事实错误也不自动使支持项归零。</p></div></details>`).join('');
  }
  function renderManual(system) {
    const manual = system.manual;
    const passed = manual.items.filter((item) => item.value === 1).length;
    $('manual-score-intro').textContent = `固定20项，通过${passed}项；每项0或1，乘2分，得${manual.score}/40。四个分组分别汇总，不额外给整体印象分，也不按缺陷数量将整组归零。`;
    $('manual-score-table').innerHTML = `<table class="manual-dimension-table"><thead><tr><th>分组</th><th>五个固定原子项</th><th>通过 /5</th><th>得分 /10</th></tr></thead><tbody>${manual.dimensions.map((dim) => `<tr><td><b>${escape(dim.title)}</b><span class="dim-id">${dim.id}</span></td><td>${dim.itemIds.map((id) => `<a href="#${id}" data-open-error="${id}">${id}</a>`).join('、')}</td><td class="num">${dim.passedCount}</td><td class="num"><b>${dim.score}</b></td></tr>`).join('')}<tr><td colspan="3"><b>手册合计 · ${passed}/20项通过</b></td><td class="num"><b>${manual.score} /40</b></td></tr></tbody></table>`;
    $('manual-errors').innerHTML = manual.items.map((item) => `<details class="error-card" id="${item.id}"><summary><span class="q-id">${item.id}</span><span class="summary-title">${escape(item.title)}</span><span class="status ${item.value ? 'pass' : 'fail'}">${item.value} · ${item.value ? '通过' : '未通过'}</span><span class="summary-score">${item.score} <small>/2</small></span></summary><div class="detail-body"><dl><dt>唯一计分要求</dt><dd>${escape(item.proposition)}</dd><dt>得1的条件</dt><dd>${escape(item.passCondition)}</dd><dt>本项边界</dt><dd>${escape(item.boundary)}</dd><dt>实际手册依据 · 第${item.manualPages.join('、')}页</dt><dd>${escape(item.manualEvidence)}</dd><dt>判定理由</dt><dd>${escape(item.reason)}</dd></dl><p class="note">源事件：${(item.sourceEventIds || []).map((id) => `#${id}`).join('、')}；本项${item.value}×2＝${item.score}分。</p><button class="inline-button" data-manual-page="${item.manualPages[0]}">查看手册第${item.manualPages[0]}页 →</button></div></details>`).join('');
  }
  function renderExecution() {
    const execution = executions?.systems?.[selected];
    $('execution-intro').textContent = execution ? `${duration(getSystem().meta.elapsedSeconds)}的实际运行，按工作内容归纳如下。展开可见真实工具记录的命令与输出摘录；步骤按内容组织，部分操作交替进行。` : '当前结果尚未附执行摘录。';
    $('execution-steps').innerHTML = (execution?.steps || []).map((step, i) => `<details class="execution-step"><summary><span class="step-no">${String(i + 1).padStart(2,'0')}</span><span class="summary-title">${escape(step.title)}</span></summary><div class="detail-body"><p class="execution-summary">${escape(step.summary)}</p>${step.evidence.map((e) => `<div class="execution-evidence"><h4>${escape(e.itemId)} · ${escape(e.tool || e.type)}</h4>${e.command ? `<pre>${escape(e.command)}</pre>` : ''}${e.arguments ? `<pre>${escape(JSON.stringify(e.arguments,null,2))}</pre>` : ''}${e.files ? `<pre>${escape(e.files.join('\n'))}</pre>` : ''}${e.outputSnippet ? `<pre>${escape(e.outputSnippet)}</pre>` : ''}</div>`).join('')}</div></details>`).join('');
  }
  function renderAnalysis(system) {
    const groups = system.result.groups;
    $('analysis-intro').textContent = `问题与证据${groups.answer.score + groups.time.score + groups.support.score}/60，手册${groups.manual.score}/40。下面展示未满足的固定原子项及理由；评分只依据预先确定的80项。`;
    const lowest = system.qa.filter((q) => q.scores.total < q.scores.maximum).sort((a,b) => a.scores.total - b.scores.total).slice(0,3);
    $('qa-findings').innerHTML = lowest.length ? `<h3>回答与证据中的主要失分</h3><p class="note">以下三题得分较低，展开可查看具体未通过项。</p>${lowest.map((q) => `<details class="disclosure"><summary>${escape(q.id)} · ${escape(q.title)} · ${q.scores.total}/6</summary><p class="note">回答${q.scores.answer}/4，时间${q.scores.time}/1，支持${q.scores.support}/1。</p>${q.qaChecks.concat(q.evidenceChecks).filter((c) => c.value === 0).map((c) => `<p><b>${escape(c.id)}：</b>${escape(c.reason)}</p>`).join('')}<a href="#${q.id}" data-open-question="${q.id}">查看${q.id}原答与全部判定 ↑</a></details>`).join('')}<h3>手册未通过项</h3>` : '';
    $('failure-findings').innerHTML = system.manual.dimensions.filter((dim) => dim.passedCount < 5).map((dim) => {
      const failed = system.manual.items.filter((item) => item.dimension === dim.id && item.value === 0);
      return `<article class="finding"><h3>${escape(dim.title)} · ${dim.score}/10</h3>${failed.map((item) => `<p><a href="#${item.id}" data-open-error="${item.id}">${item.id} · ${escape(item.title)}</a>：${escape(item.reason)}</p>`).join('')}<p class="note">本组通过${dim.passedCount}/5项。<a href="#pane-manual" data-show-tab="manual">查看每项条件与手册依据 ↑</a></p></article>`;
    }).join('');
    $('review-images').innerHTML = (system.manual.reviewImages || []).map((img) => `<figure><a href="${escape(img.src)}" target="_blank" rel="noopener"><img src="${escape(img.src)}" alt="${escape(img.caption)}" loading="lazy"></a><figcaption>${escape(img.caption)} <button class="inline-button" data-manual-page="${img.page}">查看整页 ↗</button></figcaption></figure>`).join('');
    $('review-disclosure').hidden = !(system.manual.reviewImages || []).length;
    $('review-intro').textContent = '以下保留当前模型实际交付的标注原样，可与手册20项中的图内指认条件和判定依据对照。';
  }
  function selectSystem(id, updateURL = true) {
    selected = Object.hasOwn(data.systems,id) ? id : data.defaultSystem;
    const system = getSystem(); const meta = system.meta; const delivery = system.delivery;
    $('result-system').value = selected;
    for (const row of document.querySelectorAll('#systems-table tr')) row.classList.toggle('active', row.dataset.system === selected);
    for (const button of document.querySelectorAll('[data-select-system]')) { const active = button.dataset.selectSystem === selected; button.setAttribute('aria-pressed',String(active)); button.textContent = active ? '查看当前结果 ↓' : '查看交付与评分 ↓'; }
    $('system-status').textContent = `${system.label} · ${system.result.scoreDisplay} /100`;
    const effortVerified = meta.allRequestsExplicitEffort ?? (meta.reasoningEffort === 'max' ? meta.allRequestsExplicitMax : meta.allRequestsExplicitXhigh);
    $('run-config').innerHTML = [
      ['运行框架',`${meta.framework} ${meta.codexVersion}`],['推理强度',`${meta.reasoningEffort} · ${meta.requestCount}次请求${effortVerified ? '逐条确认' : '记录'}`],['总运行时间',duration(meta.elapsedSeconds)],['工具与转写',`原生工具${meta.toolCalls}次；本地ASR${meta.asrCalls}次`]
    ].map(([key,value]) => `<div><dt>${escape(key)}</dt><dd>${escape(value)}</dd></div>`).join('') + `<div class="run-note">音频工具：${escape(meta.audioTool)}；${meta.nativeAudio ? '使用原生音频输入' : '无原生音频输入'}。${meta.timeLimit == null ? '无总答题时限' : `总时限${duration(meta.timeLimit)}`}，${meta.toolLimit == null ? '无工具次数上限' : `工具上限${meta.toolLimit}次`}。运行时间包含模型与工具，不含评分。</div>`;
    $('delivery-title').textContent = `${system.label} · ${delivery.pages}页实际手册`;
    $('delivery-description').textContent = `${delivery.screenshotsCount}张原截图＋${delivery.annotationsCount}份SVG标注源；PDF、Word和完整交付均可下载。`;
    for (const [element,key] of [['download-pdf','pdf'],['download-docx','docx'],['download-bundle','editableBundle'],['download-answers','answers'],['download-report','report']]) $(element).href = delivery[key];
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
    const loaded = await Promise.allSettled([fetchFile('data-v2.json'),fetchFile('execution-v2.json'),fetchFile('TASK.zh-CN.md',false)]);
    if (loaded[0].status !== 'fulfilled') throw loaded[0].reason;
    data = loaded[0].value;
    if (data.schemaVersion !== 3 || !data.systems[data.defaultSystem]) throw new Error('评分数据版本或默认结果不正确');
    executions = loaded[1].status === 'fulfilled' ? loaded[1].value : null;
    $('task-prompt').innerHTML = loaded[2].status === 'fulfilled' ? markdown(loaded[2].value) : '<p>请通过下方链接阅读题面原文。</p>';
    $('systems-table').innerHTML = Object.entries(data.systems).map(([id,system]) => `<tr data-system="${escape(id)}"><td><b>${escape(system.meta.model)}</b><small>Codex · ${escape(system.meta.reasoningEffort)}</small></td><td class="num total-cell">${escape(system.result.scoreDisplay)}</td>${['answer','time','support','manual'].map((key) => `<td class="num">${system.result.groups[key].score}</td>`).join('')}<td><button data-select-system="${escape(id)}" aria-pressed="false">查看交付与评分 ↓</button></td></tr>`).join('');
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
