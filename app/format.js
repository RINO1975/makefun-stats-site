// Semua nilai tampilan mengikuti pemisah angka Indonesia.
const numberFormats = new Map();
export function number(value, decimals = 2) {
  if (!numberFormats.has(decimals)) numberFormats.set(decimals, new Intl.NumberFormat('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }));
  return numberFormats.get(decimals).format(value);
}
export const percent = (value, decimals = 2) => `${number(value, decimals)}%`;
export const rupiah = value => `Rp${number(value, 0)}`;
export const million = (value, decimals = 2) => `${number(value, decimals)} juta`;
export const moneyMillion = (value, decimals = 1) => `Rp${million(value, decimals)}`;
export function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
