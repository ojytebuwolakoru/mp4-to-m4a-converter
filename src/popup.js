'use strict';
const pages = { source: document.querySelector('#source-page'), output: document.querySelector('#output-page') };
const pageTabs = document.querySelectorAll('[data-page]');
pageTabs.forEach(tab => tab.addEventListener('click', () => {
  Object.entries(pages).forEach(([name, page]) => { page.hidden = name !== tab.dataset.page; });
  pageTabs.forEach(item => { item.classList.toggle('selected', item === tab); item.setAttribute('aria-pressed', String(item === tab)); });
}));
document.querySelector('[data-demo-primary]').addEventListener('click', () => {
  const source = document.querySelector('#recording').value;
  const quality = document.querySelector('#notebook-rate').value;
  document.querySelector('[data-demo-status]').textContent = `${source} example → M4A / AAC / ${quality}. Interface preview only; no audio is processed.`;
});
