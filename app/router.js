import { renderHome, renderPopulation, renderEconomy, renderPoverty, renderLabour, renderConsumption, renderSources } from './views.js';
const routes = {
  '/': [renderHome, 'Beranda'], '/penduduk': [renderPopulation, 'Penduduk'], '/ekonomi': [renderEconomy, 'Ekonomi'],
  '/kemiskinan': [renderPoverty, 'Kemiskinan'], '/kerja': [renderLabour, 'Ketenagakerjaan'],
  '/konsumsi': [renderConsumption, 'Konsumsi & Kesejahteraan'], '/sumber': [renderSources, 'Sumber & Metodologi'],
};
let currentPath = '';
export function renderRoute({ navigate = false } = {}) {
  const path = location.hash === '#main-content' ? (currentPath || '/') : (location.hash.slice(1) || '/');
  const route = Object.hasOwn(routes, path) ? routes[path] : null;
  document.querySelector('#app').innerHTML = route ? route[0]() : '<section class="page-heading"><div><p class="eyebrow">HALAMAN TIDAK DITEMUKAN</p><h1>Jalur ini belum tersedia.</h1><p><a href="#/">Kembali ke beranda ↗</a></p></div></section>';
  document.title = `${route ? route[1] : 'Halaman tidak ditemukan'} · DataNusa — Statistik Indonesia`;
  document.querySelectorAll('#main-nav a').forEach(link => {
    if (link.getAttribute('href') === `#${path}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (navigate && path !== currentPath) {
    window.scrollTo(0, 0);
    document.querySelector('#main-content').focus({ preventScroll: true });
  }
  currentPath = path;
}
export function mountRouter() {
  window.addEventListener('hashchange', () => renderRoute({ navigate: true }));
  renderRoute();
}
