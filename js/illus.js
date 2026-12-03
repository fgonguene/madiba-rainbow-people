/* Madiba — illustration library. Everything is drawn here, ruler and compass, from the validated system:
   the seven arc colours, the seven Ndebele motifs, the flyer tiles, the trailer scenes, the empty shield, the golden river.
   No photograph, no generated image. Each illustration is an SVG string injected into [data-ill]. */
(function () {
const C7 = ['#7446AE', '#4650BE', '#2F8BD3', '#35A563', '#F3CD52', '#EF8A2E', '#D83E33'];
const MOT = ['bands', 'beads', 'waves', 'chev', 'saw', 'diam', 'rays'];
const INK = '#0B0B0C', GOLD = '#D4AF37', IV = '#F2EAD3';
const R = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
let uid = 0;
const gold = id => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5D67B"/><stop offset=".55" stop-color="#D4AF37"/><stop offset="1" stop-color="#8A6D2F"/></linearGradient>`;

/* motif drawn inside a box (colour on carbon = flyer tile ; carbon on colour = trailer band) */
function motif(k, x, y, w, h, col, sw = 3) {
  let s = '';
  if (k === 'bands') { for (let r = 0; r < 6; r++) s += `<rect x="${x}" y="${y + h * (.08 + r * .16)}" width="${w}" height="${h * .07}" fill="${col}"/>`; }
  if (k === 'beads') { const n = Math.max(2, Math.round(w / (h * .22))); for (let r = 0; r < 5; r++) for (let q = 0; q < n; q++) s += `<circle cx="${x + w * (q + .5 + (r % 2) * .5) / (n + .5)}" cy="${y + h * (.12 + r * .19)}" r="${Math.min(w / n, h / 5) * .2}" fill="${col}"/>`; }
  if (k === 'waves') { for (let r = 0; r < 5; r++) { let d = ''; for (let xx = 0; xx <= w; xx += 3) { const Y = y + h * (.12 + r * .19) + Math.sin(xx / (h * .06)) * h * .035; d += (xx ? 'L' : 'M') + (x + xx).toFixed(1) + ' ' + Y.toFixed(1); } s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}"/>`; } }
  if (k === 'chev') { const n = Math.max(1, Math.round(w / (h * .32))); for (let r = 0; r < 4; r++) for (let q = 0; q < n; q++) { const cw = w / n, X = x + q * cw, Y = y + h * (.32 + r * .2); s += `<path d="M${X} ${Y}L${X + cw / 2} ${Y - h * .13}L${X + cw} ${Y}" fill="none" stroke="${col}" stroke-width="${sw * 1.6}"/>`; } }
  if (k === 'saw') { for (let r = 0; r < 3; r++) { const Y = y + h * (.32 + r * .28), n = Math.max(3, Math.round(w / (h * .12))); let d = `M${x} ${Y}`; for (let q = 0; q <= n; q++) d += `L${x + w * q / n} ${Y - (q % 2 ? h * .15 : 0)}`; s += `<path d="${d}L${x + w} ${Y + h * .05}L${x} ${Y + h * .05}Z" fill="${col}"/>`; } }
  if (k === 'diam') { const n = Math.max(1, Math.round(w / (h * .3))); for (let r = 0; r < 4; r++) for (let q = 0; q < n; q++) { const cx = x + w * (q + .5) / n + (r % 2 ? w / n / 2 : 0), cy = y + h * (.14 + r * .24); if (cx > x + w) continue; s += `<path d="M${cx} ${cy - h * .09}L${cx + w / n * .3} ${cy}L${cx} ${cy + h * .09}L${cx - w / n * .3} ${cy}Z" fill="${col}"/>`; } }
  if (k === 'rays') { const fans = Math.max(1, Math.round(w / (h * 1.6))), fw = w / fans, rs = Math.min(fw, h) * .22;
    for (let f = 0; f < fans; f++) { const cx = x + fw * (f + .5), cy = y + h * .97; for (let q = 0; q < 13; q++) { const a = Math.PI + q * Math.PI / 12; s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a) * h}" y2="${cy + Math.sin(a) * h}" stroke="${col}" stroke-width="${sw}"/>`; } s += `<path d="M${cx - rs} ${cy}A${rs} ${rs} 0 0 1 ${cx + rs} ${cy}Z" fill="${col === INK ? INK : '#F5D67B'}"/>`; } }
  return s;
}
/* flyer tile: carbon, gold inner border, coloured motif */
function tile(i, x, y, w, h, lit = true) {
  const id = 'tc' + (uid++);
  return `<g class="tile" data-i="${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${INK}"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" fill="none" stroke="${GOLD}" stroke-width="1.6"/>
  <clipPath id="${id}"><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}"/></clipPath><g clip-path="url(#${id})" class="tm">${motif(MOT[i], x + 6, y + 6, w - 12, h - 12, C7[i], Math.max(2, w * .05))}</g></g>`;
}
/* trailer band: arc colour field, carbon motif, black Ndebele outline */
function band(i, x, y, w, h) {
  const id = 'bc' + (uid++);
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C7[i]}"/><g clip-path="url(#${id})" opacity=".9">${motif(MOT[i], x, y, w, h, INK, 2.4)}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="4"/>`;
}
const shieldPath = (cx, cy, h, r = .42) => { const a = (h * r / 2) / .75; return `M${cx} ${cy - h / 2}C${cx + a} ${cy - h * .36} ${cx + a} ${cy + h * .36} ${cx} ${cy + h / 2}C${cx - a} ${cy + h * .36} ${cx - a} ${cy - h * .36} ${cx} ${cy - h / 2}Z`; };
function shield(cx, cy, h, o = {}) {
  let s = `<path d="${shieldPath(cx, cy, h, o.r)}" fill="${o.fill || 'none'}" stroke="${o.stroke || GOLD}" stroke-width="${o.sw || 2}"/>`;
  s += `<line x1="${cx}" y1="${cy - h * .58}" x2="${cx}" y2="${cy + h * .58}" stroke="${o.stroke || GOLD}" stroke-width="${o.sw || 2}"/>`;
  if (o.lace !== false) for (let k = 0; k < 7; k++) { const y = cy - h * .27 + k * h * .54 / 6; s += `<line x1="${cx - h * .04}" y1="${y}" x2="${cx + h * .04}" y2="${y}" stroke="${o.stroke || GOLD}" stroke-width="${(o.sw || 2) * .8}"/>`; }
  return s;
}
function river(x0, x1, y, amp, n = 7, cls = 'flow') {
  let s = '';
  for (let k = 0; k < n; k++) { let d = ''; const ph = k * .9, f = .011 + k * .0016;
    for (let x = x0; x <= x1; x += 6) { const p = (x - x0) / (x1 - x0), tap = Math.pow(Math.sin(Math.PI * p), .7); const Y = y + tap * (amp * Math.sin(x * f + ph) + amp * .35 * Math.sin(x * f * 2.7 + ph * 2)); d += (x === x0 ? 'M' : 'L') + x.toFixed(1) + ' ' + Y.toFixed(1); }
    const main = k === Math.floor(n / 2);
    s += `<path class="${cls}" d="${d}" fill="none" stroke="url(#gH)" stroke-width="${main ? 2.6 : 1.2}" opacity="${main ? 1 : .55}"/>`; }
  return s;
}
const defs = () => `<defs>${gold('gV')}<linearGradient id="gH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8A6D2F" stop-opacity="0"/><stop offset=".2" stop-color="#D4AF37"/><stop offset=".5" stop-color="#FFF1B8"/><stop offset=".8" stop-color="#D4AF37"/><stop offset="1" stop-color="#8A6D2F" stop-opacity="0"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#F5D67B" stop-opacity=".55"/><stop offset="1" stop-color="#F5D67B" stop-opacity="0"/></radialGradient></defs>`;
const svg = (w, h, body, cls = '') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="presentation" aria-hidden="true">${defs()}${body}</svg>`;

/* ---------- pictograms (gold/ivory line, on carbon) ---------- */
const P = {
  shield: (cx, cy, s) => shield(cx, cy, s * 1.1, { sw: 2.2 }),
  flame: (cx, cy, s) => `<path d="M${cx} ${cy - s * .55}C${cx + s * .38} ${cy - s * .15} ${cx + s * .34} ${cy + s * .42} ${cx} ${cy + s * .5}C${cx - s * .34} ${cy + s * .42} ${cx - s * .38} ${cy - s * .05} ${cx - s * .1} ${cy - s * .2}C${cx - s * .05} ${cy} ${cx + s * .08} ${cy} ${cx} ${cy - s * .55}Z" fill="url(#gV)"/>`,
  circle7: (cx, cy, s) => { let o = ''; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 7; o += `<circle cx="${cx + Math.cos(a) * s * .36}" cy="${cy + Math.sin(a) * s * .36}" r="${s * .09}" fill="${C7[k]}" stroke="${INK}" stroke-width="2"/>`; } return o + `<circle cx="${cx}" cy="${cy}" r="${s * .1}" fill="url(#gV)"/>`; },
  spear: (cx, cy, s) => `<line x1="${cx}" y1="${cy + s * .55}" x2="${cx}" y2="${cy - s * .2}" stroke="url(#gV)" stroke-width="3"/><path d="M${cx} ${cy - s * .58}L${cx + s * .11} ${cy - s * .3}L${cx} ${cy - s * .14}L${cx - s * .11} ${cy - s * .3}Z" fill="url(#gV)"/>`,
  moon: (cx, cy, s) => `<path d="M${cx + s * .18} ${cy - s * .42}A${s * .45} ${s * .45} 0 1 0 ${cx + s * .18} ${cy + s * .42}A${s * .34} ${s * .34} 0 1 1 ${cx + s * .18} ${cy - s * .42}Z" fill="url(#gV)"/>`,
  star: (cx, cy, s) => { let o = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, L = k % 2 ? s * .22 : s * .5; o += `<path d="M${cx} ${cy}L${cx + Math.cos(a - .12) * s * .08} ${cy + Math.sin(a - .12) * s * .08}L${cx + Math.cos(a) * L} ${cy + Math.sin(a) * L}L${cx + Math.cos(a + .12) * s * .08} ${cy + Math.sin(a + .12) * s * .08}Z" fill="url(#gV)"/>`; } return o; },
  rainbow: (cx, cy, s) => { let o = ''; for (let k = 0; k < 7; k++) { const r = s * (.48 - k * .055); o += `<path d="M${cx - r} ${cy + s * .25}A${r} ${r} 0 0 1 ${cx + r} ${cy + s * .25}" fill="none" stroke="${C7[6 - k]}" stroke-width="${s * .05}"/>`; } return o; },
  bridge: (cx, cy, s) => `<path d="M${cx - s * .5} ${cy + s * .2}Q${cx - s * .25} ${cy - s * .3} ${cx - s * .06} ${cy - s * .08}M${cx + s * .06} ${cy - s * .08}Q${cx + s * .25} ${cy - s * .3} ${cx + s * .5} ${cy + s * .2}" fill="none" stroke="url(#gV)" stroke-width="3.5"/><line x1="${cx - s * .5}" y1="${cy + s * .22}" x2="${cx + s * .5}" y2="${cy + s * .22}" stroke="${GOLD}" stroke-width="1.5" stroke-dasharray="4 5"/>`,
  stone: (cx, cy, s) => `<path d="M${cx} ${cy - s * .45}L${cx + s * .38} ${cy - s * .05}L${cx + s * .2} ${cy + s * .42}L${cx - s * .22} ${cy + s * .42}L${cx - s * .38} ${cy - s * .05}Z" fill="#111" stroke="url(#gV)" stroke-width="2.4"/><path d="M${cx} ${cy - s * .45}L${cx + s * .05} ${cy + s * .1}L${cx + s * .38} ${cy - s * .05}M${cx + s * .05} ${cy + s * .1}L${cx - s * .22} ${cy + s * .42}" stroke="${GOLD}" stroke-width="1.2" fill="none"/>`,
  ball: (cx, cy, s) => { let o = `<circle cx="${cx}" cy="${cy}" r="${s * .45}" fill="none" stroke="url(#gV)" stroke-width="3"/>`; const pent = r => Array.from({ length: 5 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
    const p = pent(s * .14); o += `<path d="M${p.map(q => q.join(' ')).join('L')}Z" fill="url(#gV)"/>`; pent(s * .45).forEach((q, k) => { o += `<line x1="${p[k][0]}" y1="${p[k][1]}" x2="${q[0]}" y2="${q[1]}" stroke="${GOLD}" stroke-width="2"/>`; }); return o; },
  book: (cx, cy, s) => `<path d="M${cx} ${cy - s * .3}C${cx - s * .15} ${cy - s * .4} ${cx - s * .38} ${cy - s * .4} ${cx - s * .5} ${cy - s * .32}V${cy + s * .38}C${cx - s * .38} ${cy + s * .3} ${cx - s * .15} ${cy + s * .3} ${cx} ${cy + s * .4}C${cx + s * .15} ${cy + s * .3} ${cx + s * .38} ${cy + s * .3} ${cx + s * .5} ${cy + s * .38}V${cy - s * .32}C${cx + s * .38} ${cy - s * .4} ${cx + s * .15} ${cy - s * .4} ${cx} ${cy - s * .3}Z" fill="none" stroke="url(#gV)" stroke-width="2.6"/><line x1="${cx}" y1="${cy - s * .3}" x2="${cx}" y2="${cy + s * .4}" stroke="${GOLD}" stroke-width="2"/>` + [0, 1, 2, 3].map(k => `<line x1="${cx - s * .4}" y1="${cy - s * .18 + k * s * .14}" x2="${cx - s * .1}" y2="${cy - s * .14 + k * s * .14}" stroke="${GOLD}" stroke-width="1.3" opacity=".7"/><line x1="${cx + s * .1}" y1="${cy - s * .14 + k * s * .14}" x2="${cx + s * .4}" y2="${cy - s * .18 + k * s * .14}" stroke="${GOLD}" stroke-width="1.3" opacity=".7"/>`).join(''),
  radio: (cx, cy, s) => { let o = `<rect x="${cx - s * .42}" y="${cy - s * .18}" width="${s * .84}" height="${s * .52}" rx="${s * .06}" fill="none" stroke="url(#gV)" stroke-width="2.6"/><line x1="${cx - s * .2}" y1="${cy - s * .18}" x2="${cx + s * .25}" y2="${cy - s * .5}" stroke="${GOLD}" stroke-width="2"/>`;
    for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) o += `<circle cx="${cx - s * .3 + q * s * .085}" cy="${cy - s * .04 + r * s * .1}" r="${s * .028}" fill="${GOLD}"/>`; o += `<circle cx="${cx + s * .2}" cy="${cy + s * .08}" r="${s * .1}" fill="none" stroke="${GOLD}" stroke-width="2"/>`;
    for (let k = 1; k <= 3; k++) o += `<path d="M${cx + s * .48} ${cy - s * (.1 + k * .09)}A${s * k * .12} ${s * k * .12} 0 0 1 ${cx + s * .48} ${cy + s * (.04 + k * .09)}" fill="none" stroke="${C7[k + 1]}" stroke-width="2.4" transform="translate(${s * .02 * k} 0)"/>`; return o; },
  mic: (cx, cy, s) => `<rect x="${cx - s * .13}" y="${cy - s * .5}" width="${s * .26}" height="${s * .5}" rx="${s * .13}" fill="none" stroke="url(#gV)" stroke-width="2.6"/>` + [0, 1, 2].map(k => `<line x1="${cx - s * .13}" y1="${cy - s * .36 + k * s * .1}" x2="${cx + s * .13}" y2="${cy - s * .36 + k * s * .1}" stroke="${GOLD}" stroke-width="1.4"/>`).join('') + `<path d="M${cx - s * .25} ${cy - s * .12}A${s * .25} ${s * .25} 0 0 0 ${cx + s * .25} ${cy - s * .12}" fill="none" stroke="${GOLD}" stroke-width="2.2"/><line x1="${cx}" y1="${cy + s * .13}" x2="${cx}" y2="${cy + s * .42}" stroke="${GOLD}" stroke-width="2.2"/><line x1="${cx - s * .18}" y1="${cy + s * .42}" x2="${cx + s * .18}" y2="${cy + s * .42}" stroke="${GOLD}" stroke-width="2.2"/>`,
  scroll: (cx, cy, s) => `<rect x="${cx - s * .32}" y="${cy - s * .4}" width="${s * .64}" height="${s * .78}" fill="none" stroke="url(#gV)" stroke-width="2.4"/>` + [0, 1, 2, 3, 4].map(k => `<line x1="${cx - s * .22}" y1="${cy - s * .26 + k * s * .1}" x2="${cx + s * .22}" y2="${cy - s * .26 + k * s * .1}" stroke="${GOLD}" stroke-width="1.3" opacity=".75"/>`).join('') + P.circle7(cx + s * .2, cy + s * .3, s * .42),
  chain: (cx, cy, s) => { let o = ''; for (let k = 0; k < 4; k++) o += `<rect x="${cx - s * .52 + k * s * .26}" y="${cy - s * .12}" width="${s * .3}" height="${s * .24}" rx="${s * .12}" fill="none" stroke="${C7[(k * 2) % 7]}" stroke-width="3.2"/>`; return o; },
  africa_unity: (cx, cy, s) => { let o = shield(cx, cy, s * .9, { sw: 2 }); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 7; o += `<circle cx="${cx + Math.cos(a) * s * .46}" cy="${cy + Math.sin(a) * s * .46}" r="${s * .06}" fill="${C7[k]}" stroke="${INK}" stroke-width="1.5"/>`; } return o; },
  gift: (cx, cy, s) => tile(5, cx - s * .4, cy - s * .2, s * .8, s * .62) + `<rect x="${cx - s * .46}" y="${cy - s * .34}" width="${s * .92}" height="${s * .16}" fill="${INK}" stroke="url(#gV)" stroke-width="2.4"/><rect x="${cx - s * .05}" y="${cy - s * .34}" width="${s * .1}" height="${s * .76}" fill="url(#gV)"/><path d="M${cx} ${cy - s * .34}C${cx - s * .3} ${cy - s * .6} ${cx - s * .36} ${cy - s * .3} ${cx} ${cy - s * .34}C${cx + s * .3} ${cy - s * .6} ${cx + s * .36} ${cy - s * .3} ${cx} ${cy - s * .34}" fill="none" stroke="url(#gV)" stroke-width="2.6"/>`,
  sankofa: (cx, cy, s) => `<g transform="translate(${cx - s * .5} ${cy - s * .5}) scale(${s / 40})"><path d="M20 36C10 28 4 21 4 13C4 7.5 8 4 13 4C16.5 4 19 6.5 20 9C21 6.5 23.5 4 27 4C32 4 36 7.5 36 13C36 21 30 28 20 36Z M13 12C11 12 10 14 11.5 15.5S15.5 15 15 12.5 M27 12C29 12 30 14 28.5 15.5S24.5 15 25 12.5" fill="none" stroke="url(#gV)" stroke-width="2.2" stroke-linecap="round"/></g>`,
  globe: (cx, cy, s) => { let o = `<circle cx="${cx}" cy="${cy}" r="${s * .45}" fill="none" stroke="url(#gV)" stroke-width="2.6"/>`; for (let k = 1; k < 4; k++) o += `<ellipse cx="${cx}" cy="${cy}" rx="${s * .45 * k / 4}" ry="${s * .45}" fill="none" stroke="${C7[k * 2 - 1]}" stroke-width="2"/>`; for (let k = -1; k <= 1; k++) o += `<line x1="${cx - s * .43}" y1="${cy + k * s * .2}" x2="${cx + s * .43}" y2="${cy + k * s * .2}" stroke="${GOLD}" stroke-width="1.4"/>`; return o; }
};
/* emblem: a flyer tile, a carbon medallion and a pictogram */
function emblem(i, pic, w = 120, h = 150) {
  const s = Math.min(w, h);
  return svg(w, h, tile(i, 0, 0, w, h) + `<path d="${shieldPath(w / 2, h / 2, h * .82, .72)}" fill="${INK}" stroke="${GOLD}" stroke-width="1.6"/>` + P[pic](w / 2, h / 2, s * .5), 'emb-svg');
}

/* ---------- scenes ---------- */
const S = {};
/* the flyer pillar: 7 tiles in a column */
S.pillar = el => { const rev = el.dataset.rev === '1'; const ar = (el.clientHeight || 800) / (el.clientWidth || 46); const th = Math.max(70, 64 * ar / 7); let b = ''; for (let k = 0; k < 7; k++) { const i = rev ? 6 - k : k; b += tile(i, 0, k * th, 64, th); } el.innerHTML = svg(64, 7 * th, b, 'pillar-svg'); };
/* the frieze: tiles side by side (mobile progress, section crest) */
S.frieze = el => { const n = +(el.dataset.n || 7), w = +(el.dataset.w || 60), h = +(el.dataset.h || 80), cur = el.dataset.cur; let b = ''; for (let k = 0; k < n; k++) b += tile(k % 7, k * w, 0, w, h); el.innerHTML = svg(n * w, h, b, 'frieze-svg'); if (cur !== undefined) el.querySelectorAll('.tile').forEach((t, k) => t.classList.toggle('cur', String(k) === cur)); };
/* II · Robben Island: twenty-seven moons over an island and a barred window */
S.island = el => {
  const W = 1200, H = 520; let b = `<rect width="${W}" height="${H}" fill="#08080a"/>`;
  for (let k = 0; k < 90; k++) b += `<circle cx="${R(k) * W}" cy="${R(k + 7) * H * .55}" r="${R(k + 3) < .1 ? 1.8 : 1}" fill="${IV}" opacity="${.2 + R(k + 9) * .5}"/>`;
  for (let k = 0; k < 27; k++) { const a = Math.PI + (k + .5) * Math.PI / 27, x = 600 + Math.cos(a) * 470, y = 380 + Math.sin(a) * 300; b += `<g class="moon" data-k="${k}"><circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${GOLD}" stroke-width="1.4"/><circle class="moon-fill" cx="${x}" cy="${y}" r="7.5" fill="url(#gV)"/></g>`; }
  b += `<ellipse cx="600" cy="380" rx="300" ry="60" fill="url(#glow)" opacity=".5"/>`;
  b += `<path d="M300 392C380 352 470 340 560 344C650 348 760 350 900 392Z" fill="#121214" stroke="${GOLD}" stroke-width="1.6"/>`;
  b += `<rect x="560" y="300" width="130" height="62" fill="${INK}" stroke="${GOLD}" stroke-width="1.6"/>` + band(1, 572, 312, 106, 38);
  for (let k = 0; k < 6; k++) b += `<rect x="${578 + k * 18}" y="306" width="6" height="52" fill="#1a1a1e" stroke="${GOLD}" stroke-width=".8"/>`;
  b += `<line x1="740" y1="350" x2="740" y2="300" stroke="${GOLD}" stroke-width="2"/><circle cx="740" cy="298" r="4" fill="#F5D67B"/>`;
  for (let r = 0; r < 6; r++) { let d = ''; for (let x = 0; x <= W; x += 8) { const Y = 410 + r * 18 + Math.sin(x / 30 + r) * 3; d += (x ? 'L' : 'M') + x + ' ' + Y; } b += `<path class="flow" d="${d}" fill="none" stroke="url(#gH)" stroke-width="${1.6 - r * .18}" opacity="${.9 - r * .12}"/>`; }
  el.innerHTML = svg(W, H, b, 'scene');
};
/* III · the two shores of the Umfè (trailer world) */
S.banks = el => {
  const W = 1200, H = 600, RY = 330; let b = `<rect width="${W}" height="${H}" fill="${INK}"/>`;
  for (let i = 0; i < 7; i++) b += band(i, -4, RY - 40 - (i + 1) * 36, W + 8, 36);
  b += `<rect x="0" y="${RY + 34}" width="${W}" height="${H - RY}" fill="#2b170c"/><rect x="0" y="${RY + 34}" width="${W}" height="${H - RY}" fill="url(#copper)"/>`;
  b = b.replace('</defs>', '') ;
  let cr = ''; for (let k = 0; k < 18; k++) { let x = R(k) * W, y = RY + 60 + R(k + 50) * (H - RY - 80), a = R(k + 9) * 6.28, d = `M${x.toFixed(0)} ${y.toFixed(0)}`; for (let j = 0; j < 8; j++) { a += (R(k * 13 + j) - .5) * 1.4; x += Math.cos(a) * 34; y += Math.sin(a) * 18; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } cr += `<path d="${d}" fill="none" stroke="#EF8A2E" stroke-width="2" opacity=".75"/>`; }
  b += cr + `<g>${motif('saw', 0, RY + 34, W, 18, 'rgba(239,138,46,.6)')}</g>`;
  b += river(0, W, RY, 16, 7);
  const canoe = (x, y, s, lead) => { let c = `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-80 -6Q0 26 90 -10Q0 6 -80 -6Z" fill="#0d0d0f" stroke="${GOLD}" stroke-width="2"/>`;
    for (let p = 0; p < 3; p++) { const px = -40 + p * 36; c += `<path d="M${px - 9} -2L${px} -34L${px + 9} -2Z" fill="#0d0d0f" stroke="${GOLD}" stroke-width=".8"/><circle cx="${px}" cy="-40" r="6" fill="#0d0d0f" stroke="${GOLD}" stroke-width=".8"/>`; }
    if (lead) c += `<path transform="translate(96 -26)" d="M14 0L-6 -22L-2 -2L-22 -6L-10 4L-24 16L0 6Z" fill="#fff"/>`; return c + '</g>'; };
  for (let k = 0; k < 7; k++) b += canoe(620 + k * 82, RY + (k % 2 ? -10 : 12), .62 - k * .035, k === 0);
  el.innerHTML = svg(W, H, b.replace(/<defs>/, '<defs><linearGradient id="copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2612"/><stop offset="1" stop-color="#120905"/></linearGradient>'), 'scene');
};
/* V · the split sky with the crows dressed in white (backdrop) */
S.sky = el => {
  const W = 1200, H = 420; let b = '';
  for (let i = 0; i < 7; i++) { const a0 = Math.PI + i * Math.PI / 7, a1 = a0 + Math.PI / 7, Rr = 900; b += `<path d="M600 420L${600 + Math.cos(a0) * Rr} ${420 + Math.sin(a0) * Rr}A${Rr} ${Rr} 0 0 1 ${600 + Math.cos(a1) * Rr} ${420 + Math.sin(a1) * Rr}Z" fill="${C7[6 - i]}" opacity=".55" stroke="${INK}" stroke-width="10"/>`; }
  b += `<rect y="412" width="${W}" height="8" fill="${INK}"/>`;
  for (let k = 0; k < 9; k++) { const x = 220 + R(k) * 760, y = 80 + R(k + 4) * 220, s = .7 + R(k + 8) * .7; b += `<path class="crow" style="animation-delay:-${(R(k + 2) * 3).toFixed(2)}s" transform="translate(${x} ${y}) scale(${s})" d="M0 0L-30 -14L-12 2L0 8L12 2L30 -14Z" fill="#fff"/>`; }
  b += `<rect width="${W}" height="${H}" fill="url(#fadeSky)"/>`;
  el.innerHTML = svg(W, H, b.replace('', ''), 'scene').replace('</defs>', '<linearGradient id="fadeSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0B0C" stop-opacity=".1"/><stop offset=".7" stop-color="#0B0B0C" stop-opacity=".55"/><stop offset="1" stop-color="#0B0B0C"/></linearGradient></defs>');
};
/* VII · the seven arcs of dawn (trailer finale) */
S.dawn = el => {
  const W = 1200, H = 560, oy = 560; let b = '';
  for (let i = 6; i >= 0; i--) { const r = 250 + i * 46; b += `<path class="arcdraw" style="--d:${(6 - i) * .12}s" d="M${600 - r} ${oy}A${r} ${r} 0 0 1 ${600 + r} ${oy}" fill="none" stroke="${C7[6 - i]}" stroke-width="40" pathLength="1"/>`;
    const n = Math.round(r / 22); let t = ''; for (let k = 1; k < n; k++) { const a = Math.PI + k * Math.PI / n; t += `<line x1="${600 + Math.cos(a) * (r - 14)}" y1="${oy + Math.sin(a) * (r - 14)}" x2="${600 + Math.cos(a) * (r + 14)}" y2="${oy + Math.sin(a) * (r + 14)}" stroke="${INK}" stroke-width="3"/>`; } b += `<g class="arcticks">${t}</g>`; }
  for (let i = 0; i < 8; i++) { const r = 227 + i * 46; b += `<path d="M${600 - r} ${oy}A${r} ${r} 0 0 1 ${600 + r} ${oy}" fill="none" stroke="${INK}" stroke-width="5"/>`; }
  b += `<circle cx="600" cy="${oy}" r="150" fill="url(#glow)"/>` + river(150, 1050, oy - 6, 8, 5);
  el.innerHTML = svg(W, H, b, 'scene');
};
/* VI and IV · window and step vignettes */
S.emblem = el => { el.innerHTML = emblem(+el.dataset.i, el.dataset.pic, +(el.dataset.w || 120), +(el.dataset.h || 150)); };
S.crest = el => { const cur = +el.dataset.i; let b = ''; const w = 26, h = 40, big = 1.55; let x = 0;
  for (let k = 0; k < 7; k++) { const f = k === cur ? big : 1; b += `<g opacity="${k === cur ? 1 : .32}">${tile(k, x, (h * big - h * f) / 2, w * f, h * f)}</g>`; x += w * f + 6; }
  el.innerHTML = svg(x - 6, h * big, b, 'crest-svg'); };
/* hero ornament: shield wrapped by a ring of seven tiles */
S.halo = el => { const W = 520, H = 760; let b = ''; const cx = W / 2, cy = H / 2;
  for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * .3, x = cx + Math.cos(a) * 250 - 22, y = cy + Math.sin(a) * 340 - 30; }
  b += `<path d="${shieldPath(cx, cy, H * .98, .62)}" fill="none" stroke="${GOLD}" stroke-width="1.4" opacity=".55"/>`;
  b += `<path d="${shieldPath(cx, cy, H * .9, .56)}" fill="none" stroke="${GOLD}" stroke-width=".8" opacity=".35"/>`;
  for (let k = 0; k < 14; k++) { const t = k / 13, y = cy - H * .42 + t * H * .84; const half = (Math.sin(Math.PI * t)) * W * .31; const i = k % 7;
    b += `<rect x="${cx - half - 9}" y="${y - 9}" width="18" height="18" transform="rotate(45 ${cx - half} ${y})" fill="${C7[i]}" stroke="${INK}" stroke-width="3"/>`;
    b += `<rect x="${cx + half - 9}" y="${y - 9}" width="18" height="18" transform="rotate(45 ${cx + half} ${y})" fill="${C7[6 - i]}" stroke="${INK}" stroke-width="3"/>`; }
  el.innerHTML = svg(W, H, b, 'halo-svg'); };

window.MadibaIllus = { render(root = document) { root.querySelectorAll('[data-ill]').forEach(el => { const f = S[el.dataset.ill]; if (f) f(el); }); }, tile, emblem };
})();
