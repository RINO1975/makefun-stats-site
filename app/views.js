import { population as p, generations, economy as e, poverty as k, labour as l, consumption as c, health, wage, sources, datasetNote } from './data.js';
import { number as n, percent as pct, rupiah as rp, million as m, moneyMillion as mm, escapeHTML as esc } from './format.js';
import { lineChart, barChart, donutChart } from './charts.js';
import { state, povertyResult, householdResult, filteredProvinces } from './state.js';

const arrow = '<span aria-hidden="true">↗</span>';
const source = text => `<p class="source">${esc(text)}</p>`;
const heading = (eyebrow, title, intro, extra = '') => `<section class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="intro">${intro}</p></div>${extra}</section>`;
const panel = (title, subtitle, body, src, extra = '', cls = '') => `<section class="panel ${cls}"><div class="panel-head"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${extra}</div>${body}${source(src)}</section>`;
const metric = (label, value, unit, note, src, route = '', accent = '') => `<${route ? 'a' : 'div'} ${route ? `href="${route}"` : ''} class="metric ${accent}"><div class="metric-label">${label}${route ? arrow : ''}</div><strong>${value}<span>${unit}</span></strong><p>${note}</p>${source(src)}</${route ? 'a' : 'div'}>`;
const populationGraph = interactive => lineChart(p.trend, { label: 'Tren jumlah penduduk Indonesia, juta jiwa', selected: interactive ? state.year : '', interactive, suffix: interactive ? 'population' : 'home' });
const capitaBars = (unit = state.unit) => barChart([e.previous, e.current].map(d => ({ label: String(d.year), value: unit === 'usd' ? d.usd : d.perCapita })), { label: 'PDB per kapita menurut tahun', unit: unit === 'usd' ? 'USD' : 'Rp juta', format: v => n(v, 1) });
const growthBars = () => barChart([{ label: String(e.previous.year), value: e.previous.growth }, { label: String(e.current.year), value: e.current.growth }, { label: 'Tw. III 2025', value: e.quarter.growth }], { label: 'Pertumbuhan ekonomi: tahunan dan triwulanan yoy', unit: '%', format: v => pct(v) });
const compare = (rows, max, format) => `<div class="comparison">${rows.map((r, i) => `<div class="comparison-row"><div><span>${r.label}</span><strong>${format(r.value)}</strong></div><div class="track"><i style="width:${r.value / max * 100}%;background:${i ? '#B7791F' : '#0E7490'}"></i></div></div>`).join('')}</div>`;
const sectionLinks = () => `<section class="explore"><div><p class="eyebrow">JELAJAHI LEBIH JAUH</p><h2>Data yang dekat dengan kehidupan.</h2></div><div class="topic-links">${[['penduduk', 'Penduduk'], ['ekonomi', 'Ekonomi'], ['kemiskinan', 'Kemiskinan'], ['kerja', 'Ketenagakerjaan'], ['konsumsi', 'Konsumsi & Kesejahteraan'], ['sumber', 'Sumber & Metodologi']].map(([r, text]) => `<a href="#/${r}">${text}${arrow}</a>`).join('')}</div></section>`;

export function renderHome() {
  return heading('POTRET NASIONAL · 2025', 'Memahami Indonesia, <em>melalui data.</em>', 'Angka penting tentang penduduk, ekonomi, dan kesejahteraan.<br class="desktop-break"> Baca polanya. Kenali konteksnya.', '<a href="#/sumber" class="source-link"><span class="status-dot"></span> Bersumber dari BPS ' + arrow + '</a>') +
    `<section class="metrics home-metrics" aria-label="Indikator utama">${[
      metric('Jumlah penduduk', n(p.total), 'juta jiwa', 'Hasil survei penduduk antarsensus', sources.population, '#/penduduk', 'featured'),
      metric('PDB per kapita', `Rp${n(e.current.perCapita, 1)}`, 'juta / tahun', `Naik ${pct(e.perCapitaRise, 1)} dari ${e.previous.year}`, sources.gdpCurrent, '#/ekonomi'),
      metric('Pertumbuhan ekonomi', pct(e.current.growth), '', 'Pertumbuhan tahunan', sources.gdpCurrent, '#/ekonomi'),
      metric('Penduduk miskin', pct(k.rate), '', `${m(k.people)} orang`, sources.poverty, '#/kemiskinan'),
      metric('Pengangguran terbuka', pct(l.rate), '', `${m(l.unemployed)} orang`, sources.labour, '#/kerja'),
    ].join('')}</section>` +
    `<div class="grid home-charts">${panel('Penduduk terus bertambah', 'Jumlah penduduk · juta jiwa', populationGraph(false), sources.population, `<a class="text-link" href="#/penduduk">Lihat data ${arrow}</a>`)}
    ${panel('PDB per kapita meningkat', 'Atas dasar harga berlaku · Rp juta / tahun', capitaBars('idr'), sources.economy, '<span class="badge">↑ ' + pct(e.perCapitaRise, 1) + '</span>')}</div>` +
    `<section class="highlights" aria-label="Sorotan data"><p class="eyebrow">DI BALIK ANGKA</p><div class="highlight-grid">
      <a href="#/kemiskinan"><span class="highlight-icon">↘</span><div><h3>Kemiskinan terendah dalam dua dekade</h3><p>${pct(k.rate)} pada Maret 2025. ${sources.poverty}.</p></div>${arrow}</a>
      <a href="#/ekonomi"><span class="highlight-icon">↗</span><div><h3>PDB per kapita tembus ${mm(e.current.perCapita)}</h3><p>Per tahun, atas dasar harga berlaku. BPS · 2025.</p></div>${arrow}</a>
      <a href="#/kerja"><span class="highlight-icon">↘</span><div><h3>TPT turun ke ${pct(l.rate)}</h3><p>Dari ${pct(l.previousRate)} pada Agustus 2024. BPS · Sakernas 2025.</p></div>${arrow}</a>
    </div></section>` + sectionLinks();
}

export function renderPopulation() {
  const selected = p.trend.find(r => r.label === state.year) || p.trend.at(-1);
  return heading('PENDUDUK · SUPAS 2025', 'Mengenal penduduk <em>Indonesia.</em>', 'Seberapa banyak kita, di mana kita tinggal, dan generasi yang membentuk masa depan.') +
    `<section class="metrics three">${metric('Jumlah penduduk', n(p.total), 'juta jiwa', `Indonesia · ${p.year}`, sources.population, '', 'featured')}${metric('Laju pertumbuhan', pct(p.growth), 'per tahun', `${p.growthPeriod} tahun terakhir · ${p.earlierYear}: ${pct(p.earlierGrowth)}`, sources.population)}${metric('Tinggal di Pulau Jawa', pct(p.javaShare), '', `${m(p.java)} jiwa`, sources.population)}</section>` +
    `<div class="grid population-charts">${panel('Perjalanan jumlah penduduk', 'Juta jiwa · pilih titik tahun untuk melihat detail', populationGraph(true) + `<div class="chart-selection" aria-live="polite"><span>Tahun <strong>${selected.label}</strong></span><strong>${m(selected.value)} jiwa</strong></div>`, sources.population)}
    ${panel('Wajah lintas generasi', 'Pangsa dari total penduduk · tahun kelahiran', donutChart(generations, { label: 'Komposisi penduduk menurut generasi', center: n(p.total), subline: 'juta jiwa', decimals: 1 }), sources.population, '', 'generation-panel')}</div>` +
    `<div class="grid two">${panel('Jawa & luar Jawa', 'Persebaran penduduk Indonesia', `<div class="split-labels"><span>Jawa <strong>${pct(p.javaShare)}</strong></span><span>Luar Jawa <strong>${pct(p.outsideShare)}</strong></span></div><div class="split-bar"><i style="width:${p.javaShare}%"></i><i style="width:${p.outsideShare}%"></i></div><div class="split-labels"><span>${m(p.java)} jiwa</span><span>${m(p.outside)} jiwa</span></div>`, sources.population)}
    ${panel('Dua ujung jumlah penduduk', 'Provinsi dengan penduduk terbanyak dan paling sedikit', `<div class="province-extremes"><div><span>Terbanyak · ${p.largest.name}</span><strong>~${m(p.largest.value)}</strong><small>jiwa</small></div><div><span>Paling sedikit · ${p.smallest.name}</span><strong>~${n(p.smallest.value, 0)}</strong><small>jiwa</small></div></div>`, sources.population)}</div>` +
    `<p class="method-note">Pangsa generasi dihitung terhadap ${m(p.total)} jiwa dan dibulatkan. Jumlah pangsa dapat berbeda dari keseluruhan karena pembulatan. <a href="#/sumber">Baca metodologi ${arrow}</a></p>`;
}

export function renderEconomy() {
  return heading('EKONOMI · BPS', 'Membaca gerak <em>perekonomian.</em>', 'Nilai produksi nasional, pertumbuhannya, dan PDB per kapita dalam konteks.') +
    `<section class="metrics three">${metric(`PDB ${e.current.year}`, `Rp${n(e.current.gdp, 1)}`, 'triliun', 'Atas dasar harga berlaku', sources.economy, '', 'featured')}${metric(`PDB ${e.previous.year}`, `Rp${n(e.previous.gdp, 1)}`, 'triliun', 'Atas dasar harga berlaku', sources.economy)}${metric('PDB per kapita / bulan', mm(e.current.monthly, 2), '', `Perkiraan bulanan · ${e.current.year}`, sources.gdpCurrent)}</section>` +
    `<div class="grid two economy-charts">${panel('PDB per kapita', 'Atas dasar harga berlaku · per tahun', `<div class="segmented" role="group" aria-label="Satuan PDB per kapita"><button data-unit="idr" aria-pressed="${state.unit === 'idr'}">Rp juta</button><button data-unit="usd" aria-pressed="${state.unit === 'usd'}">USD</button></div>${capitaBars()}<p class="chart-foot">${state.unit === 'usd' ? `USD ${n(e.previous.usd, 1)} → USD ${n(e.current.usd, 1)}` : `${mm(e.previous.perCapita)} → ${mm(e.current.perCapita)}`}</p>`, sources.economy, `<span class="badge">↑ ${pct(e.perCapitaRise, 1)}</span>`)}
    ${panel('Pertumbuhan ekonomi', 'Tahunan & triwulanan · persen', growthBars() + `<p class="chart-foot">Triwulan III 2025: ${pct(e.quarter.growth)} dibanding triwulan yang sama tahun sebelumnya (yoy).</p>`, sources.economy)}</div>` +
    `<aside class="insight"><span class="insight-mark">↗</span><div><h2>Produksi per orang, bukan pendapatan pribadi.</h2><p>PDB per kapita ${mm(e.current.perCapita)} pada ${e.current.year} naik ${pct(e.perCapitaRise, 1)} dari ${e.previous.year}. Ukuran ini membagi nilai produksi nasional dengan jumlah penduduk; bukan gaji atau uang yang diterima setiap orang.</p>${source(sources.economy)}</div></aside>`;
}

export function renderPovertyOutput() {
  const r = povertyResult(state.povertyInput);
  if (!r) return '<p>Masukkan pengeluaran untuk melihat perbandingan dengan garis kemiskinan.</p>';
  if (r.error) return `<p class="input-error">${r.error}</p>`;
  const label = r.position === 'below' ? 'Di bawah garis kemiskinan' : r.position === 'above' ? 'Di atas garis kemiskinan' : 'Tepat pada garis kemiskinan';
  return `<span class="result-label">${label}</span><strong>${rp(r.difference)}</strong><p>${r.position === 'equal' ? 'Tidak ada selisih' : 'Selisih terhadap garis kemiskinan'} · per kapita per bulan.</p>`;
}

export function renderPoverty() {
  return heading('KEMISKINAN · SUSENAS MARET 2025', 'Melihat kesejahteraan <em>lebih dekat.</em>', 'Tren kemiskinan, kebutuhan dasar, dan perbandingan pengeluaran per kapita.') +
    `<section class="metrics three">${metric('Penduduk miskin', pct(k.rate), '', `${m(k.people)} orang · Maret 2025`, sources.poverty, '', 'featured')}${metric('Garis kemiskinan', rp(k.line), '/ kapita / bulan', 'Kebutuhan dasar makanan & bukan makanan', sources.poverty)}${metric('Kemiskinan ekstrem', pct(k.extremeRate), '', `${m(k.extremePeople)} orang`, sources.poverty)}</section>` +
    `<div class="grid two">${panel('Kemiskinan terus menurun', 'Persentase penduduk miskin', lineChart(k.trend, { label: 'Tren tingkat kemiskinan', unit: '%', suffix: 'poverty' }) + `<div class="trend-detail">${k.trend.map(r => `<div><span>${r.label}</span><strong>${m(r.people)} orang</strong></div>`).join('')}</div>`, sources.povertyTrend, '<span class="badge">Tren turun</span>')}
    ${panel('Kota & desa', 'Persentase penduduk miskin · Maret 2025', compare([{ label: 'Perkotaan', value: k.urban }, { label: 'Perdesaan', value: k.rural }], k.rural, pct) + '<p class="chart-foot">Maret 2025 mencatat tingkat kemiskinan terendah dalam dua dekade.</p>', sources.poverty)}</div>` +
    `<div class="grid two lower-grid">${panel('Apa isi garis kemiskinan?', `${rp(k.line)} per kapita per bulan`, compare([{ label: 'Makanan', value: k.food }, { label: 'Bukan makanan', value: k.nonfood }], k.line, rp), sources.poverty)}
    ${panel('Bandingkan pengeluaranmu', 'Kalkulator pengeluaran per kapita / bulan', `<form id="poverty-form" class="calculator"><label for="poverty-input">Pengeluaran bulanan (rupiah)</label><div class="input-group"><span>Rp</span><input id="poverty-input" name="amount" type="number" min="0" step="1" inputmode="numeric" value="${esc(state.povertyInput)}" placeholder="Tanpa titik atau koma ribuan" aria-describedby="poverty-help"></div><small id="poverty-help">Per orang, bukan total rumah tangga. Hasil diperbarui saat diketik.</small><div id="poverty-result" class="calc-result" role="status">${renderPovertyOutput()}</div></form><p class="chart-foot">Bandingkan pengeluaran, bukan pendapatan. Hasil ini bukan penetapan status kemiskinan resmi.</p>`, sources.poverty)}</div>`;
}

export function renderProvinceRows() {
  const rows = filteredProvinces(l.provinces);
  return rows.length ? rows.map(r => `<tr><th scope="row">${r.name}</th><td><div class="table-bar"><i style="width:${r.rate / Math.max(...l.provinces.map(p => p.rate)) * 100}%"></i></div></td><td>${pct(r.rate)}</td></tr>`).join('') : '<tr><td colspan="3" class="empty-state">Tidak ada provinsi yang cocok. Coba nama lain.</td></tr>';
}
export function renderLabour() {
  return heading('KETENAGAKERJAAN · SAKERNAS AGUSTUS 2025', 'Di balik dunia <em>kerja.</em>', 'Partisipasi, pengangguran, dan komposisi pekerja Indonesia.') +
    `<section class="metrics four">${metric('Pengangguran terbuka', pct(l.rate), '', `${m(l.unemployed)} penganggur`, sources.labour, '', 'featured')}${metric('Partisipasi angkatan kerja', pct(l.participation), '', 'Tingkat Partisipasi Angkatan Kerja', sources.labour)}${metric('Angkatan kerja', m(l.workforce, 0), 'orang', `${m(l.workingAge)} penduduk usia kerja`, sources.labour)}${metric('Penduduk bekerja', m(l.employed), 'orang', `Pekerja formal ${pct(l.formal)}`, sources.labour)}</section>` +
    `<div class="grid two">${panel('Komposisi pekerja', 'Pangsa & jumlah penduduk bekerja', donutChart(l.composition, { label: 'Komposisi jam kerja penduduk bekerja', center: n(l.employed), subline: 'juta pekerja' }), sources.labour)}
    ${panel('TPT provinsi pilihan', 'Provinsi dengan TPT tertinggi & terendah', `<div class="table-controls"><label for="province-search">Cari provinsi<input id="province-search" type="search" placeholder="Nama provinsi…" value="${esc(state.search)}"></label><label for="province-sort">Urutan TPT<select id="province-sort"><option value="desc" ${state.sort === 'desc' ? 'selected' : ''}>Tertinggi dahulu</option><option value="asc" ${state.sort === 'asc' ? 'selected' : ''}>Terendah dahulu</option></select></label></div><table><caption class="sr-only">Tingkat Pengangguran Terbuka per provinsi, Agustus 2025</caption><thead><tr><th scope="col">Provinsi</th><th scope="col"><span class="sr-only">Perbandingan</span></th><th scope="col">TPT</th></tr></thead><tbody id="province-rows">${renderProvinceRows()}</tbody></table><p class="chart-foot">Papua tertinggi; Bali terendah. Daftar ini menampilkan provinsi dalam data rujukan.</p>`, sources.labour)}</div>` +
    `<aside class="insight"><span class="insight-mark">↘</span><div><h2>TPT turun dari ${pct(l.previousRate)} ke ${pct(l.rate)}.</h2><p>Perbandingan Agustus 2024 dan Agustus 2025. TPT mengukur penganggur sebagai bagian dari angkatan kerja, bukan seluruh penduduk.</p>${source(sources.labourTrend)}</div></aside>`;
}

export function renderHouseholdOutput() {
  const r = householdResult(state.familyInput);
  if (!r) return '<p>Isi jumlah anggota keluarga untuk melihat perkiraan bulanan.</p>';
  if (r.error) return `<p class="input-error">${r.error}</p>`;
  return `<span class="result-label">Perkiraan rumah tangga / bulan</span><strong>${rp(r.total)}</strong><div class="result-breakdown"><span>Makanan <b>${rp(r.food)}</b></span><span>Bukan makanan <b>${rp(r.nonfood)}</b></span></div>`;
}
export function renderConsumption() {
  return heading('KONSUMSI & KESEJAHTERAAN · SUSENAS 2025', 'Membaca pengeluaran <em>sehari-hari.</em>', 'Rata-rata per kapita sebagai konteks kebutuhan rumah tangga, kesehatan, dan upah.') +
    `<section class="metrics three">${metric(`Pengeluaran · ${c.march.label}`, mm(c.march.totalMillion, 2), '/ kapita / bulan', 'Rata-rata nasional', sources.consumption)}${metric(`Pengeluaran · ${c.september.label}`, rp(c.september.total), '/ kapita / bulan', `Pangsa makanan ${pct(c.september.foodShare)}`, sources.consumption, '', 'featured')}${metric('Pengeluaran kesehatan kuratif', rp(health.curative), '/ kapita / bulan', 'Pengeluaran untuk pengobatan', sources.health)}</section>` +
    `<div class="grid two">${panel('Makanan & bukan makanan', 'Pengeluaran per kapita per bulan', `<div class="period-block"><h3>${c.march.label} <small>perkiraan</small></h3>${compare([{ label: 'Makanan', value: c.march.food }, { label: 'Bukan makanan', value: c.march.nonfood }], c.september.food, v => `~${rp(v)}`)}</div><div class="period-block"><h3>${c.september.label}</h3>${compare([{ label: 'Makanan', value: c.september.food }, { label: 'Bukan makanan', value: c.september.nonfood }], c.september.food, rp)}</div>`, sources.consumption)}
    ${panel('Perkirakan kebutuhan keluarga', 'Kalkulator berbasis rata-rata Susenas September 2025', `<form id="household-form" class="calculator"><label for="family-input">Jumlah anggota keluarga</label><div class="input-group"><input id="family-input" name="members" type="number" min="1" step="1" inputmode="numeric" value="${esc(state.familyInput)}" placeholder="Isi jumlah anggota" aria-describedby="family-help"><span>orang</span></div><small id="family-help">Anggota × ${rp(c.september.total)} per bulan. Dihitung saat diketik.</small><div id="household-result" class="calc-result" role="status">${renderHouseholdOutput()}</div></form><p class="chart-foot">Ini rata-rata statistik, bukan anjuran anggaran. Total dan rincian mengikuti angka rilis, sehingga penjumlahan rincian dapat berbeda karena pembulatan.</p>`, sources.consumption)}</div>` +
    `<div class="grid two lower-grid">${panel('Pengeluaran kota & desa', `Perkiraan per kapita per bulan · ${c.march.label}`, compare([{ label: 'Perkotaan', value: c.march.urbanMillion }, { label: 'Perdesaan', value: c.march.ruralMillion }], c.march.urbanMillion, v => `~${mm(v, 2)}`), sources.consumption)}
    ${panel('Rujukan upah wilayah', 'Upah minimum provinsi · DKI Jakarta', `<div class="wage-value">${rp(wage.jakarta)}<span>per bulan · 2025</span></div><p class="chart-foot">UMP adalah rujukan upah minimum wilayah, sedangkan pengeluaran Susenas adalah rata-rata per orang. Keduanya mengukur hal yang berbeda.</p>`, sources.wage)}</div>`;
}

export function renderSources() {
  const entries = [
    ['SUPAS 2025', 'BPS · Survei Penduduk Antar Sensus', 'Jumlah dan pertumbuhan penduduk, tren penduduk, persebaran Jawa dan luar Jawa, generasi, serta provinsi dengan penduduk terbanyak dan paling sedikit.'],
    ['Susenas Maret 2025', 'BPS · Survei Sosial Ekonomi Nasional', 'Kemiskinan, garis kemiskinan, kemiskinan ekstrem, serta pengeluaran per kapita. Tren kemiskinan juga memakai Susenas Maret dan September 2024.'],
    ['Susenas September 2025', 'BPS · Survei Sosial Ekonomi Nasional', 'Pengeluaran per kapita, komponen makanan dan bukan makanan, serta pangsa makanan. Dasar kalkulator rumah tangga.'],
    ['Sakernas Agustus 2025', 'BPS · Survei Angkatan Kerja Nasional', 'Pengangguran, partisipasi angkatan kerja, penduduk bekerja, komposisi pekerja dan TPT provinsi. Perbandingan TPT memakai Agustus 2024.'],
    ['Berita Resmi Statistik PDB', 'BPS · Tahun 2024 & 2025', 'Pertumbuhan ekonomi, PDB atas dasar harga berlaku, PDB per kapita dalam rupiah dan USD, serta pertumbuhan Triwulan III 2025.'],
    ['Profil Statistik Kesehatan 2025', 'BPS · Statistik kesehatan', 'Rata-rata pengeluaran kesehatan kuratif per kapita per bulan.'],
    ['UMP DKI Jakarta 2025', 'Rujukan upah minimum provinsi', 'Upah minimum DKI Jakarta per bulan, disajikan sebagai konteks kesejahteraan wilayah.'],
  ];
  return heading('SUMBER & METODOLOGI', 'Angka dengan <em>konteks yang jelas.</em>', 'Kenali asal data, satuan, dan batas interpretasinya sebelum menarik kesimpulan.') +
    `<div class="grid sources-grid"><section class="panel"><div class="panel-head"><div><h2>Daftar rujukan</h2><p>Survei & publikasi yang mendasari DataNusa</p></div></div><div class="source-list">${entries.map(([name, org, desc]) => `<article><span class="source-marker" aria-hidden="true">↗</span><div><h3>${name}</h3><p class="source-org">${org}</p><p>${desc}</p></div></article>`).join('')}</div></section>
    <div><section class="panel methodology"><p class="eyebrow">CARA MEMBACA DATA</p><h2>Metodologi ringkas</h2><ul><li>Angka penduduk berasal dari SUPAS 2025; kemiskinan dan konsumsi dari Susenas; ketenagakerjaan dari Sakernas; PDB dari Berita Resmi Statistik BPS.</li><li>Persentase kemiskinan dan pengangguran dikutip apa adanya dari rilis BPS dan tidak dihitung ulang dari jumlah penduduk.</li><li>Pangsa generasi dihitung dari ${m(p.total)} jiwa. ${datasetNote}</li><li>PDB memakai harga berlaku. PDB per kapita bukan ukuran pendapatan pribadi. Pertumbuhan triwulanan memakai perbandingan yoy.</li><li>Periode survei berbeda. Bandingkan indikator dengan memperhatikan tahun, periode, dan satuannya.</li></ul></section><aside class="source-note"><h2>Transparan sejak sumbernya.</h2><p>Semua angka statistik di situs ini berasal dari rilis BPS. UMP DKI Jakarta disertakan sebagai rujukan upah wilayah. DataNusa menyajikan kumpulan angka rujukan ini secara mandiri dan tidak berafiliasi dengan BPS.</p><p>Seluruh data tersimpan di situs. Penjelajahan dan perhitungan berjalan tanpa layanan eksternal.</p></aside></div></div>`;
}
