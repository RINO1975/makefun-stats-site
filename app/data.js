// Dataset rujukan DataNusa. Nilai rilis disimpan tanpa menghitung ulang rasionya.
export const sources = {
  population: 'BPS · SUPAS 2025',
  gdpCurrent: 'BPS · Berita Resmi Statistik PDB · 2025',
  economy: 'BPS · Berita Resmi Statistik PDB · 2025 & 2024',
  poverty: 'BPS · Susenas Maret 2025',
  povertyTrend: 'BPS · Susenas Maret & September 2024, Maret 2025',
  labour: 'BPS · Sakernas Agustus 2025',
  labourTrend: 'BPS · Sakernas Agustus 2024 & 2025',
  consumption: 'BPS · Susenas Maret & September 2025',
  health: 'BPS · Profil Statistik Kesehatan 2025',
  wage: 'UMP DKI Jakarta · 2025',
};
export const population = {
  year: 2025, total: 284.67, growth: 1.08, earlierGrowth: 1.43, earlierYear: 2010,
  growthPeriod: 5, javaShare: 55.65, outsideShare: 44.35, java: 158.42, outside: 126.25,
  largest: { name: 'Jawa Barat', value: 50.76 },
  smallest: { name: 'Papua Selatan', value: 549700 },
  trend: [{ label: '2010', value: 237.64 }, { label: '2015', value: 255.18 },
    { label: '2020', value: 270.20 }, { label: '2025', value: 284.67 }],
};
export const generations = [
  { name: 'Post-Gen Z', birth: '2013 ke atas', value: 55.93, share: 19.6 },
  { name: 'Gen Z', birth: '1997–2012', value: 70.98, share: 24.9 },
  { name: 'Milenial', birth: '1981–1996', value: 69.30, share: 24.3 },
  { name: 'Gen X', birth: '1965–1980', value: 56.08, share: 19.7 },
  { name: 'Baby Boomer', birth: '1946–1964', value: 29.35, share: 10.3 },
  { name: 'Pre-Boomer', birth: '1945 ke bawah', value: 3.04, share: 1.1 },
];
export const economy = {
  current: { year: 2025, growth: 5.11, gdp: 23821.1, perCapita: 83.7, usd: 5083.4, monthly: 6.98 },
  previous: { year: 2024, growth: 5.03, gdp: 22139.0, perCapita: 78.6, usd: 4960.3 },
  perCapitaRise: 6.5, quarter: { label: 'Triwulan III 2025', growth: 5.04 },
};
export const poverty = {
  rate: 8.47, people: 23.85, line: 609160, food: 454299, nonfood: 154861,
  urban: 6.73, rural: 11.03, extremeRate: 0.85, extremePeople: 2.38,
  trend: [{ label: 'Mar 2024', value: 9.03, people: 25.22 },
    { label: 'Sep 2024', value: 8.57, people: 24.06 },
    { label: 'Mar 2025', value: 8.47, people: 23.85 }],
};
export const labour = {
  rate: 4.85, previousRate: 4.91, unemployed: 7.46, workforce: 154, participation: 70.59,
  workingAge: 218.17, employed: 146.54, formal: 42.20,
  composition: [{ name: 'Penuh waktu', share: 67.32, value: 98.65 },
    { name: 'Paruh waktu', share: 24.77, value: 36.29 },
    { name: 'Setengah penganggur', share: 7.91, value: 11.60 }],
  provinces: [{ name: 'Papua', rate: 6.96 }, { name: 'Papua Barat Daya', rate: 6.85 },
    { name: 'Jawa Barat', rate: 6.77 }, { name: 'Bali', rate: 1.49 }],
};
export const consumption = {
  march: { label: 'Maret 2025', totalMillion: 1.57, food: 775500, nonfood: 793600,
    urbanMillion: 1.81, ruralMillion: 1.21 },
  september: { label: 'September 2025', total: 1584473, food: 804430, nonfood: 780042, foodShare: 50.77 },
};
export const health = { curative: 28366 };
export const wage = { jakarta: 5396761 };

// Pangsa generasi adalah angka pembulatan; jangan dinormalisasi pada label.
export const datasetNote = 'Angka rilis dipertahankan, termasuk pembulatan total dan rincian.';
