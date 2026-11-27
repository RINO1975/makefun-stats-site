import { number, percent, escapeHTML } from './format.js';
export const palette = ['#0E7490', '#123B5F', '#B7791F', '#538D83', '#9DAAAB', '#C8B998'];
const title = text => `<title>${escapeHTML(text)}</title>`;

export function lineChart(rows, { label, unit = '', selected = '', interactive = false, suffix = '' } = {}) {
  const width = 640, height = 212, left = 66, right = 48, top = 37, bottom = 39;
  const values = rows.map(r => r.value), low = Math.min(...values), high = Math.max(...values);
  const x = i => left + i * (width - left - right) / Math.max(1, rows.length - 1);
  const y = v => top + (high - v) / (high - low || 1) * (height - top - bottom);
  const points = rows.map((r, i) => `${x(i)},${y(r.value)}`).join(' ');
  const base = height - bottom;
  return `<svg class="line-chart" viewBox="0 0 ${width} ${height}" role="${interactive ? 'group' : 'img'}" aria-label="${escapeHTML(label)}">${title(label)}
    <defs><linearGradient id="wash-${suffix}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0E7490" stop-opacity=".14"/><stop offset="100%" stop-color="#0E7490" stop-opacity="0"/></linearGradient></defs>
    ${[low, high].map(v => `<line x1="${left}" x2="${width - right}" y1="${y(v)}" y2="${y(v)}" class="gridline"/><text x="${left - 12}" y="${y(v) + 4}" text-anchor="end" class="axis">${number(v)}${unit}</text>`).join('')}
    <polygon points="${left},${base} ${points} ${x(rows.length - 1)},${base}" fill="url(#wash-${suffix})"/>
    <polyline points="${points}" fill="none" stroke="#0E7490" stroke-width="3" stroke-linejoin="round"/>
    ${rows.map((r, i) => `<g ${interactive ? `role="button" tabindex="0" data-year="${r.label}" aria-label="${r.label}: ${number(r.value)} ${unit}" aria-pressed="${selected === r.label}"` : ''} class="chart-point">
      <circle cx="${x(i)}" cy="${y(r.value)}" r="19" fill="transparent"/>
      ${selected === r.label ? `<circle cx="${x(i)}" cy="${y(r.value)}" r="12" fill="#0E7490" opacity=".14"/>` : ''}
      <circle cx="${x(i)}" cy="${y(r.value)}" r="${interactive ? 7 : 5}" fill="#FDFCF9" stroke="#0E7490" stroke-width="3"/>
      <text x="${x(i)}" y="${y(r.value) - 17}" text-anchor="middle" class="value">${number(r.value)}${unit}</text>
      <text x="${x(i)}" y="${height - 10}" text-anchor="middle" class="axis">${r.label}</text></g>`).join('')}
    </svg>`;
}

export function barChart(rows, { label, format = v => number(v), unit = '' } = {}) {
  const width = 480, height = 212, left = 42, bottom = 38, top = 35;
  const max = Math.max(...rows.map(r => r.value)) || 1;
  const span = (width - left - 25) / rows.length, bar = Math.min(80, span * .5), baseline = height - bottom;
  return `<svg class="bar-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHTML(label)}">${title(label)}
    <text x="12" y="${top}" class="axis">${escapeHTML(unit)}</text>
    <text x="${left - 12}" y="${baseline + 4}" text-anchor="end" class="axis">0</text>
    <line x1="${left}" x2="${width - 22}" y1="${baseline}" y2="${baseline}" class="gridline"/>
    ${rows.map((r, i) => {
      const h = r.value / max * (baseline - top), cx = left + span * (i + .5);
      return `<rect x="${cx - bar / 2}" y="${baseline - h}" width="${bar}" height="${h}" rx="5" fill="${i === rows.length - 1 ? palette[0] : palette[1]}"/>
        <text x="${cx}" y="${baseline - h - 12}" text-anchor="middle" class="value">${format(r.value)}</text>
        <text x="${cx}" y="${height - 12}" text-anchor="middle" class="axis">${escapeHTML(r.label)}</text>`;
    }).join('')}</svg>`;
}

export function donutChart(rows, { label, center, subline, decimals = 2 } = {}) {
  const radius = 67, perimeter = 2 * Math.PI * radius, total = rows.reduce((sum, r) => sum + r.share, 0);
  let offset = 0;
  const arcs = rows.map((r, i) => {
    const length = r.share / total * perimeter;
    const arc = `<circle cx="100" cy="100" r="${radius}" fill="none" stroke="${palette[i]}" stroke-width="23" stroke-dasharray="${Math.max(0, length - 3)} ${perimeter}" stroke-dashoffset="${-offset}" transform="rotate(-90 100 100)"><title>${escapeHTML(r.name)}: ${percent(r.share, decimals)}</title></circle>`;
    offset += length; return arc;
  }).join('');
  return `<div class="donut-layout"><svg viewBox="0 0 200 200" class="donut" role="img" focusable="false" aria-label="${escapeHTML(label)}">${title(label)}${arcs}
    <text x="100" y="98" text-anchor="middle" class="donut-center">${escapeHTML(center)}</text>
    <text x="100" y="119" text-anchor="middle" class="axis">${escapeHTML(subline)}</text></svg>
    <div class="legend">${rows.map((r, i) => `<div class="legend-row"><i style="--swatch:${palette[i]}"></i><div><span>${escapeHTML(r.name)}</span><small>${r.birth ? `Lahir ${r.birth} · ` : ''}${number(r.value)} juta</small></div><strong>${percent(r.share, decimals)}</strong></div>`).join('')}</div></div>`;
}
