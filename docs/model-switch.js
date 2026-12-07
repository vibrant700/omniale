'use strict';

(() => {
  const switcher = document.querySelector('[data-model-switch]');
  const buttons = [...switcher.querySelectorAll('button')];
  const blocks = [...document.querySelectorAll('[data-results-model]')];
  const models = buttons.map(button => button.value);
  const modelLinks = [...document.querySelectorAll('[data-available-model]')];

  function modelInHash() {
    const id = location.hash.slice(1);
    if (id === 'analysis' && document.getElementById('panel-analysis')) return models[0];
    try {
      return document.getElementById(decodeURIComponent(id))
        ?.closest('[data-results-model]')?.dataset.resultsModel;
    } catch {
      return undefined;
    }
  }

  function selectModel(requested) {
    const model = models.includes(requested) ? requested : models[0];
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.value === model));
    }
    for (const link of modelLinks) {
      link.hidden = link.dataset.availableModel !== model;
    }
    for (const block of blocks) {
      const show = block.dataset.resultsModel === model;
      block.hidden = !show;
      if (!show) {
        for (const media of block.querySelectorAll('audio, video')) media.pause();
      }
    }
  }

  function selectFromLocation() {
    selectModel(modelInHash() || new URLSearchParams(location.search).get('model'));
  }

  switcher.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;
    const url = new URL(location.href);
    url.searchParams.set('model', button.value);
    url.hash = 'results';
    history.pushState(null, '', url);
    selectModel(button.value);
  });
  window.addEventListener('popstate', selectFromLocation);
  window.addEventListener('hashchange', selectFromLocation);
  selectFromLocation();
  switcher.hidden = false;
})();
