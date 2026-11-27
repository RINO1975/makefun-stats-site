import { mountRouter, renderRoute } from './router.js';
import { state, saveInput } from './state.js';
import { renderPovertyOutput, renderHouseholdOutput, renderProvinceRows } from './views.js';
import { applyShot } from './shots.js';

applyShot();
mountRouter();
const menu = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open);
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
});
window.addEventListener('hashchange', closeMenu);

document.querySelector('#app').addEventListener('click', event => {
  const unit = event.target.closest('[data-unit]');
  const year = event.target.closest('[data-year]');
  if (unit) {
    state.unit = unit.dataset.unit; renderRoute();
    document.querySelector(`[data-unit="${state.unit}"]`).focus({ preventScroll: true });
  }
  if (year) {
    state.year = year.dataset.year; renderRoute();
    document.querySelector(`[data-year="${state.year}"]`).focus({ preventScroll: true });
  }
});
document.querySelector('#app').addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-year]')) {
    event.preventDefault(); event.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});
document.querySelector('#app').addEventListener('input', event => {
  if (event.target.id === 'poverty-input') {
    saveInput('povertyInput', event.target.value);
    document.querySelector('#poverty-result').innerHTML = renderPovertyOutput();
  }
  if (event.target.id === 'family-input') {
    saveInput('familyInput', event.target.value);
    document.querySelector('#household-result').innerHTML = renderHouseholdOutput();
  }
  if (event.target.id === 'province-search') {
    state.search = event.target.value;
    document.querySelector('#province-rows').innerHTML = renderProvinceRows();
  }
});
document.querySelector('#app').addEventListener('change', event => {
  if (event.target.id === 'province-sort') {
    state.sort = event.target.value;
    document.querySelector('#province-rows').innerHTML = renderProvinceRows();
  }
});
document.querySelector('#app').addEventListener('submit', event => {
  if (event.target.matches('#poverty-form, #household-form')) event.preventDefault();
});
