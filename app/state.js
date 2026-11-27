import { poverty, consumption, population } from './data.js';
const storageKey = 'datanusa-kalkulator';
function readInputs() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
  } catch { return {}; }
}
const saved = readInputs();
export const state = {
  povertyInput: typeof saved.povertyInput === 'string' ? saved.povertyInput : '',
  familyInput: typeof saved.familyInput === 'string' ? saved.familyInput : '',
  unit: 'idr', year: String(population.year), search: '', sort: 'desc',
};
export function saveInput(key, value) {
  state[key] = value;
  try { localStorage.setItem(storageKey, JSON.stringify({ povertyInput: state.povertyInput, familyInput: state.familyInput })); } catch { /* Perhitungan tetap bekerja tanpa penyimpanan. */ }
}
export function povertyResult(input) {
  if (String(input).trim() === '') return null;
  const amount = Number(input);
  if (!Number.isSafeInteger(amount) || amount < 0) return { error: 'Masukkan rupiah berupa bilangan bulat nol atau lebih dalam rentang yang wajar.' };
  return { amount, difference: Math.abs(amount - poverty.line), position: amount < poverty.line ? 'below' : amount > poverty.line ? 'above' : 'equal' };
}
export function householdResult(input) {
  if (String(input).trim() === '') return null;
  const members = Number(input);
  if (!Number.isSafeInteger(members) || members < 1 || !Number.isSafeInteger(members * consumption.september.total)) return { error: 'Masukkan jumlah anggota berupa bilangan bulat positif yang wajar.' };
  return { members, total: members * consumption.september.total, food: members * consumption.september.food, nonfood: members * consumption.september.nonfood };
}
export function filteredProvinces(rows) {
  return rows.filter(r => r.name.toLocaleLowerCase('id-ID').includes(state.search.trim().toLocaleLowerCase('id-ID')))
    .sort((a, b) => state.sort === 'asc' ? a.rate - b.rate : b.rate - a.rate);
}
