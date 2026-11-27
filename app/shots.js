import { state } from './state.js';
import { population } from './data.js';
// Pose hanya mengatur tampilan; tidak mengubah dataset atau menyembunyikan konten.
export function applyShot() {
  const pose = new URLSearchParams(location.search).get('shot');
  const routes = { cover: '#/', penduduk: '#/penduduk', ekonomi: '#/ekonomi', phone: '#/' };
  if (!pose || !Object.hasOwn(routes, pose)) return;
  Object.assign(state, { povertyInput: '', familyInput: '', unit: 'idr', year: String(population.year), search: '', sort: 'desc' });
  history.replaceState(null, '', `${location.pathname}${location.search}${routes[pose]}`);
}
