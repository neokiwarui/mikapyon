// Heisei-retro drafts for the rainy-day theme: flip phone, purikura sheet, personal homepage
const L = require('./lib');
const { rng } = require('./motifs');
const P = require('./motifs2');
const W = 1320, H = 2868;
const FILE = 'new-rain.png';
const INK = '#4b4458';

// ---------- small shared pieces ----------
const SPRITES = {
  heart: ['.XX.XX.', 'XWXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'],
  star: ['...X...', '...X...', 'XXXXXXX', '.XXXXX.', '..XXX..', '.XX.XX.', '.X...X.'],
  umbrella: ['....K....', '..XXXXX..', '.XXXXXXX.', 'XXXXXXXXX', 'X.X.K.X.X', '....K....', '....K....', '..K.K....', '...K.....'],
  drop: ['..X..', '..X..', '.XXX.', 'XXXXX', 'XWXXX', 'XXXXX', '.XXX.'],
  sparkle: ['..X..', '..X..', 'XXXXX', '..X..', '..X..'],
  mail: ['KKKKKKKKK', 'KKWWWWWKK', 'KWKWWWKWK', 'KWWKWKWWK', 'KWWWKWWWK', 'KWWWWWWWK', 'KKKKKKKKK'],
};
function sprite(name, x, y, px, color, { dark = '#4b4458' } = {}) {
  const rows = SPRITES[name];
  let s = '';
  rows.forEach((row, j) => [...row].forEach((ch, i) => {
    if (ch === '.') return;
    const c = ch === 'X' ? color : ch === 'W' ? '#ffffff' : dark;
    s += `<rect x="${x + i * px}" y="${y + j * px}" width="${px + 0.5}" height="${px + 0.5}" fill="${c}"/>`;
  }));
  return s;
}
function scatterSprites(seed, n, areas, { pxMin = 9, pxMax = 15, avoid = [] } = {}) {
  const R = rng(seed);
  const kinds = [['heart', '#e0565b'], ['heart', '#b79be0'], ['star', '#f2cf4a'], ['umbrella', '#7fb3e0'], ['drop', '#8cc6e8'], ['sparkle', '#ffffff'], ['star', '#ffffff']];
  let s = '', tries = 0, placed = [];
  while (placed.length < n && tries++ < n * 40) {
    const [x0, y0, x1, y1] = areas[Math.floor(R() * areas.length)];
    const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0);
    if (avoid.some(([a, b, c, d]) => x > a && x < c && y > b && y < d)) continue;
    if (placed.some(([px, py]) => Math.hypot(px - x, py - y) < 120)) continue;
    placed.push([x, y]);
    const [k, c] = kinds[Math.floor(R() * kinds.length)];
    s += sprite(k, x, y, Math.round(pxMin + R() * (pxMax - pxMin)), c);
  }
  return s;
}
function crystal(cx, cy, r) {
  const g = L.id('cr');
  return `<defs><radialGradient id="${g}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#e6f3ff"/><stop offset="1" stop-color="#9fb4d6"/></radialGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g})" stroke="#c9d2e4" stroke-width="${r * 0.12}"/>
    <path d="M${cx - r * 0.55} ${cy} L${cx + r * 0.55} ${cy} M${cx} ${cy - r * 0.55} L${cx} ${cy + r * 0.55}" stroke="#fff" stroke-width="${r * 0.12}" opacity=".9"/>`;
}
function crystalHeart(cx, cy, s, r = 9) {
  let out = '';
  for (let t = 0; t < 16; t++) {
    const a = (t / 16) * Math.PI * 2;
    const x = 16 * Math.sin(a) ** 3, y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
    out += crystal(cx + (x * s) / 34, cy + (y * s) / 34, r);
  }
  return out;
}
function shadowFilter() {
  return `<filter id="hsh" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="12"/></filter>`;
}
function photo(cx, cy, w, h, crop, clipId) {
  const [iw, ih] = L.ART_SIZE[FILE];
  const [sx, sy, sw, sh] = crop;
  const sc = Math.max(w / sw, h / sh);
  const x = cx - w / 2, y = cy - h / 2;
  return `<clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
    <image href="${L.artUrl(FILE)}" x="${x - sx * sc + (w - sw * sc) / 2}" y="${y - sy * sc + (h - sh * sc) / 2}" width="${iw * sc}" height="${ih * sc}" clip-path="url(#${clipId})" preserveAspectRatio="none"/>`;
}
function txt(x, y, s, { size = 40, fill = INK, family = 'DotGothic', anchor = 'start', weight = 'normal', stroke = null, sw = 0, rot = 0, ls = 0 } = {}) {
  const t = (extra) => `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}" letter-spacing="${ls}" transform="rotate(${rot} ${x} ${y})" ${extra}>${s}</text>`;
  return (stroke ? t(`fill="${stroke}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"`) : '') + t(`fill="${fill}"`);
}

// ---------- A: flip phone (ガラケー) ----------
function keitai({ seed = 11 } = {}) {
  const x0 = 280, x1 = 1040, pw = x1 - x0, cx = 660;
  const pearl = L.id('pr'), hinge = L.id('hg'), key = L.id('ky'), sky = L.id('sk');
  const defs = `${shadowFilter()}
    <linearGradient id="${pearl}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9c1da"/><stop offset=".18" stop-color="#f4f1f8"/><stop offset=".55" stop-color="#dcd5e8"/><stop offset="1" stop-color="#b9b0cc"/></linearGradient>
    <linearGradient id="${hinge}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a69dba"/><stop offset=".45" stop-color="#f3eff8"/><stop offset="1" stop-color="#9a91ae"/></linearGradient>
    <linearGradient id="${key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2dcec"/></linearGradient>
    <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4f1ec"/><stop offset="1" stop-color="#b7dfe2"/></linearGradient>`;
  const bg = `<rect width="${W}" height="${H}" fill="url(#${sky})"/>` +
    scatterSprites(seed, 26, [[30, 160, 1290, 2840]], { avoid: [[250, 760, 1080, 2580], [1040, 1780, 1260, 2440], [60, 2540, 300, 2780], [1020, 2540, 1260, 2780]] });
  const upper = `<path d="M${x0} 1790 L${x0} 890 Q${x0} 800 ${x0 + 90} 800 L${x1 - 90} 800 Q${x1} 800 ${x1} 890 L${x1} 1790 Z" fill="url(#${pearl})"/>
    <path d="M${x0 + 26} 1770 L${x0 + 26} 900 Q${x0 + 26} 830 ${x0 + 96} 830" fill="none" stroke="#fff" stroke-width="10" opacity=".7" stroke-linecap="round"/>
    <rect x="${cx - 120}" y="842" width="240" height="18" rx="9" fill="#6d6677"/>
    ${[...Array(9)].map((_, i) => `<circle cx="${cx - 96 + i * 24}" cy="851" r="4" fill="#3d3747"/>`).join('')}
    <rect x="330" y="890" width="660" height="840" rx="26" fill="#2a2630"/>`;
  // screen
  const sx = 360, sy = 918, sw = 600, sh = 784;
  const clip = L.id('scr');
  const screen = `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="#f6fbff"/>` +
    photo(cx, sy + 58 + 334, sw, 668, [60, 0, 730, 800], clip) +
    // status bar
    `<rect x="${sx}" y="${sy}" width="${sw}" height="58" fill="#f6fbff"/>` +
    [0, 1, 2].map((i) => `<rect x="${sx + 18 + i * 16}" y="${sy + 40 - (i + 1) * 9}" width="10" height="${(i + 1) * 9}" fill="${INK}"/>`).join('') +
    `<rect x="${sx + 14}" y="${sy + 8}" width="6" height="36" fill="${INK}"/>` +
    sprite('mail', sx + 120, sy + 14, 4, '#fff') +
    txt(sx + 178, sy + 42, '新着メール', { size: 30, fill: '#d9454b' }) +
    `<rect x="${sx + sw - 92}" y="${sy + 16}" width="62" height="28" fill="none" stroke="${INK}" stroke-width="5"/><rect x="${sx + sw - 30}" y="${sy + 24}" width="7" height="12" fill="${INK}"/>` +
    [0, 1, 2].map((i) => `<rect x="${sx + sw - 85 + i * 18}" y="${sy + 22}" width="13" height="16" fill="${INK}"/>`).join('') +
    // soft-key bar
    `<rect x="${sx}" y="${sy + sh - 58}" width="${sw}" height="58" fill="#5d84c4"/><rect x="${sx}" y="${sy + sh - 58}" width="${sw}" height="6" fill="#9fc0ee"/>` +
    txt(sx + 24, sy + sh - 16, 'メール', { size: 32, fill: '#fff' }) +
    txt(cx, sy + sh - 16, 'メニュー', { size: 32, fill: '#fff', anchor: 'middle' }) +
    txt(sx + sw - 24, sy + sh - 16, 'カメラ', { size: 32, fill: '#fff', anchor: 'end' }) +
    // glass shine
    `<path d="M${sx} ${sy} L${sx + sw * 0.55} ${sy} L${sx} ${sy + sh * 0.45} Z" fill="#fff" opacity=".12"/>`;
  const hingeBar = `<rect x="${x0 + 18}" y="1784" width="${pw - 36}" height="78" rx="39" fill="url(#${hinge})"/>`;
  const lower = `<path d="M${x0} 1856 L${x1} 1856 L${x1} 2440 Q${x1} 2560 ${x1 - 120} 2560 L${x0 + 120} 2560 Q${x0} 2560 ${x0} 2440 Z" fill="url(#${pearl})"/>
    <path d="M${x0 + 26} 1880 L${x0 + 26} 2430" stroke="#fff" stroke-width="10" opacity=".7" stroke-linecap="round"/>`;
  // keys
  const pill = (x, y, w, h, extra = '') => `<rect x="${x + 3}" y="${y + 6}" width="${w}" height="${h}" rx="${h / 2}" fill="#8f86a3" opacity=".35"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="url(#${key})" stroke="#c3bbd3" stroke-width="3"/>${extra}`;
  const dpad = `<circle cx="${cx}" cy="2010" r="112" fill="#b9b0cc"/><circle cx="${cx}" cy="2004" r="108" fill="url(#${key})" stroke="#c3bbd3" stroke-width="3"/>
    ${[[0, -78], [0, 78], [-78, 0], [78, 0]].map(([dx, dy]) => `<path d="${triangle(cx + dx, 2004 + dy, 14, Math.atan2(dy, dx))}" fill="#8d84a1"/>`).join('')}
    <circle cx="${cx}" cy="2004" r="46" fill="#cfe9f6" stroke="#9fc0ee" stroke-width="4"/>` + txt(cx, 2016, '決定', { size: 30, fill: '#4f6f9e', anchor: 'middle' });
  const fkeys = pill(330, 1910, 180, 66, txt(420, 1956, 'メール', { size: 30, anchor: 'middle' })) +
    pill(810, 1910, 180, 66, txt(900, 1956, 'カメラ', { size: 30, anchor: 'middle' })) +
    pill(330, 2040, 180, 66, `<rect x="380" y="2066" width="80" height="14" rx="7" fill="#58b27a"/>`) +
    pill(810, 2040, 180, 66, `<rect x="860" y="2066" width="80" height="14" rx="7" fill="#d9454b"/>`);
  const labels = [['1', 'あ'], ['2', 'か'], ['3', 'さ'], ['4', 'た'], ['5', 'な'], ['6', 'は'], ['7', 'ま'], ['8', 'や'], ['9', 'ら'], ['*', '゛゜'], ['0', 'わ'], ['#', '、。']];
  let nums = '';
  labels.forEach(([n, k], i) => {
    const c = i % 3, r = Math.floor(i / 3);
    const x = 326 + c * 232, y = 2150 + r * 92;
    nums += pill(x, y, 204, 74, txt(x + 62, y + 54, n, { size: 50, family: 'MPRounded', anchor: 'middle' }) + txt(x + 136, y + 50, k, { size: 32, anchor: 'middle', fill: '#7a7290' }));
  });
  // decoration: crystal heart, a few loose crystals, beaded strap
  const deco = crystalHeart(940, 872, 64, 8) + crystal(330, 1860, 9) + crystal(990, 2520, 10) + crystal(1010, 2492, 7);
  const strapPts = [];
  for (let t = 0; t <= 1; t += 1 / 14) {
    const x = 1040 + 140 * Math.sin(t * 1.6) * 0.9, y = 1830 + t * 460;
    strapPts.push([x, y]);
  }
  const beadCols = ['#9fdccc', '#c9b3ec', '#f6f1e6', '#8cc6e8', '#f3d46b'];
  let strap = `<path d="M1030 1820 Q1060 1790 1070 1835" fill="none" stroke="#e9e3f2" stroke-width="8"/>`;
  strapPts.forEach(([x, y], i) => { strap += i % 3 === 2 ? crystal(x, y, 15) : L.bead(x, y, 19, beadCols[i % beadCols.length]); });
  const [ex, ey] = strapPts[strapPts.length - 1];
  strap += `<g transform="translate(${ex} ${ey + 70}) rotate(8)">${require('./motifs3').umbrella(0, 0, 130, { fill: '#a9d3f0', line: INK })}</g>` + L.heart(ex - 40, ey + 150, 44, '#c9b3ec', '#8a6cc0');
  return L.svgDoc(W, H,
    bg + `<g filter="url(#hsh)" opacity=".28"><rect x="${x0 + 20}" y="830" width="${pw}" height="1750" rx="100" fill="#3f4a5a"/></g>` +
    upper + screen + hingeBar + lower + dpad + fkeys + nums + deco + strap, defs);
}
function triangle(cx, cy, r, a) {
  const p = [0, 1, 2].map((k) => [cx + r * Math.cos(a + (k * 2 * Math.PI) / 3), cy + r * Math.sin(a + (k * 2 * Math.PI) / 3)]);
  return `M${p[0].join(' ')} L${p[1].join(' ')} L${p[2].join(' ')}Z`;
}

// ---------- B: purikura sheet on a sticker-book page ----------
function puffy(shape, cx, cy, s, color, rot = 0) {
  const g = L.id('pf');
  const d = shape === 'heart' ? heartD(cx, cy, s) : shape === 'star' ? P.starPath(cx, cy, s * 0.55, rot, 0.5) : dropD(cx, cy, s);
  return `<defs><radialGradient id="${g}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${color}"/><stop offset="1" stop-color="${L.shade(color, -0.18)}"/></radialGradient></defs>
    <path d="${d}" fill="#000" opacity=".14" transform="translate(${s * 0.05} ${s * 0.08})" stroke="#000" stroke-width="${s * 0.16}" stroke-linejoin="round"/>
    <path d="${d}" fill="#fff" stroke="#fff" stroke-width="${s * 0.16}" stroke-linejoin="round"/>
    <path d="${d}" fill="url(#${g})"/>
    <ellipse cx="${cx - s * 0.16}" cy="${cy - s * 0.18}" rx="${s * 0.12}" ry="${s * 0.07}" fill="#fff" opacity=".85" transform="rotate(-30 ${cx - s * 0.16} ${cy - s * 0.18})"/>`;
}
function heartD(cx, cy, s) {
  const w = s / 2;
  return `M${cx} ${cy + w * 0.85} C${cx - w * 1.15} ${cy + w * 0.05} ${cx - w * 1.0} ${cy - w * 0.95} ${cx - w * 0.45} ${cy - w * 0.9} C${cx - w * 0.15} ${cy - w * 0.88} ${cx} ${cy - w * 0.62} ${cx} ${cy - w * 0.45} C${cx} ${cy - w * 0.62} ${cx + w * 0.15} ${cy - w * 0.88} ${cx + w * 0.45} ${cy - w * 0.9} C${cx + w * 1.0} ${cy - w * 0.95} ${cx + w * 1.15} ${cy + w * 0.05} ${cx} ${cy + w * 0.85}Z`;
}
function dropD(cx, cy, s) {
  const r = s * 0.36;
  return `M${cx} ${cy - r * 1.7} C${cx + r * 0.35} ${cy - r * 0.9} ${cx + r} ${cy - r * 0.35} ${cx + r} ${cy + r * 0.25} A${r} ${r} 0 0 1 ${cx - r} ${cy + r * 0.25} C${cx - r} ${cy - r * 0.35} ${cx - r * 0.35} ${cy - r * 0.9} ${cx} ${cy - r * 1.7}Z`;
}
function stamp4(cx, cy, r, color) { // purikura sparkle stamp with white rim
  return L.sparkle(cx, cy, r * 1.25, '#ffffff', null, true) + L.sparkle(cx, cy, r, color, null, true);
}
// sticker-book paper: lilac to mint, white polka dots and glitter
function puriPaper(w, h, seed, { k = 1 } = {}) {
  const R = rng(seed);
  const bgId = L.id('pb');
  const step = 90 * k, dr = 13 * k;
  let glitter = '';
  const n = Math.round((w * h) / 9000);
  for (let i = 0; i < n; i++) glitter += `<circle cx="${(R() * w).toFixed(0)}" cy="${(R() * h).toFixed(0)}" r="${((1.5 + R() * 3.5) * Math.max(1, k * 0.8)).toFixed(1)}" fill="${R() < 0.6 ? '#ffffff' : '#c9d6ea'}" opacity="${(0.5 + R() * 0.5).toFixed(2)}"/>`;
  let dots = '';
  for (let j = 0, y = 0; y < h + step; y += step, j++) for (let x = j % 2 ? step / 2 : 0; x < w + step; x += step) dots += `<circle cx="${x}" cy="${y}" r="${dr}" fill="#fff" opacity=".55"/>`;
  return `<defs><linearGradient id="${bgId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3dbf3"/><stop offset="1" stop-color="#d2e9ea"/></linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#${bgId})"/>${dots}${glitter}`;
}

function purikura({ seed = 12 } = {}) {
  const defs = shadowFilter();
  const bg = puriPaper(W, H, seed);
  // sheet
  const sx = 200, sy = 820, sw = 920, sh = 1540, rot = 2;
  const big = { cx: 660, cy: 1360, w: 840, h: 1000 };
  const smallY = 2070, sm = 250;
  const c1 = L.id('pk'), c2 = L.id('pk'), c3 = L.id('pk'), c4 = L.id('pk');
  const frameBand = (x, y, w, h, color) => `<rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="20" fill="none" stroke="${color}" stroke-width="22"/>
    <rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="20" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 12"/>`;
  const bx = big.cx - big.w / 2, by = big.cy - big.h / 2;
  let sheet = `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="28" fill="#fff"/>` +
    photo(big.cx, big.cy, big.w, big.h, [0, 0, 805, 958], c1) + frameBand(bx, by, big.w, big.h, '#b9a3e0');
  [['rain', 330], ['rainbag', 660], ['rainskirt', 990]].forEach(([k, x], i) => {
    sheet += `<rect x="${x - sm / 2}" y="${smallY - sm / 2}" width="${sm}" height="${sm}" rx="18" fill="#eef7f6"/>` +
      L.artCircle(k, x, smallY, sm * 0.42) + `<circle cx="${x}" cy="${smallY}" r="${sm * 0.42}" fill="none" stroke="${['#9fdccc', '#f3d46b', '#8cc6e8'][i]}" stroke-width="14"/>`;
  });
  // cut lines
  sheet += `<line x1="${sx + 20}" y1="1895" x2="${sx + sw - 20}" y2="1895" stroke="#c9c2d6" stroke-width="3" stroke-dasharray="12 10"/>` +
    [495, 825].map((x) => `<line x1="${x}" y1="1915" x2="${x}" y2="2225" stroke="#c9c2d6" stroke-width="3" stroke-dasharray="12 10"/>`).join('') +
    txt(660, 2300, '☆ rainy day ☆ 2009.06.12 ☆', { size: 34, fill: '#9a90b0', anchor: 'middle' });
  // rakugaki (pen doodles) on the big photo
  const pen = (x, y, s, c, size, rot2) => txt(x, y, s, { size, fill: c, family: 'HachiMaru', stroke: '#ffffff', sw: size * 0.28, rot: rot2 });
  const rakugaki = pen(262, 1610, '雨の日も', '#5f8fd6', 84, -8) + pen(300, 1712, 'ごきげん', '#8a6cc0', 84, -8) +
    stamp4(812, 960, 34, '#f3d46b') + stamp4(870, 1010, 18, '#9fdccc') + stamp4(275, 935, 22, '#ffffff') +
    puffy('heart', 560, 1790, 64, '#e0565b') + puffy('star', 1000, 1720, 80, '#f3d46b', 8) +
    txt(1035, 1830, '09.6.12', { size: 40, fill: '#f08a3c', anchor: 'end', family: 'DotGothic', stroke: '#fff', sw: 8 });
  const stickers = puffy('heart', 235, 860, 110, '#c9b3ec') + puffy('star', 1110, 1230, 120, '#f3d46b', -12) +
    puffy('drop', 1120, 2300, 120, '#8cc6e8') + puffy('heart', 210, 2290, 90, '#9fdccc') +
    puffy('star', 150, 1500, 70, '#ffffff', 20) + puffy('heart', 1180, 1590, 62, '#e0565b');
  return L.svgDoc(W, H,
    bg + `<g transform="rotate(${rot} 660 ${sy + sh / 2})"><rect x="${sx + 10}" y="${sy + 24}" width="${sw}" height="${sh}" rx="28" fill="#3f3a55" opacity=".25" filter="url(#hsh)"/>${sheet}${rakugaki}</g>` + stickers,
    defs);
}

// ---------- C: personal homepage window (個人サイト) ----------
function homepage({ seed = 13 } = {}) {
  const tile = L.id('tl');
  const defs = `${shadowFilter()}<pattern id="${tile}" width="180" height="180" patternUnits="userSpaceOnUse">
      <rect width="180" height="180" fill="#dff1fa"/>
      ${sprite('drop', 30, 26, 7, '#9fcdea')}${sprite('sparkle', 120, 40, 6, '#ffffff')}${sprite('star', 112, 116, 6, '#f6e08a')}${sprite('sparkle', 28, 128, 5, '#ffffff')}
    </pattern>
    <linearGradient id="tbar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a246a"/><stop offset="1" stop-color="#a6caf0"/></linearGradient>`;
  const x0 = 120, x1 = 1200, y0 = 790, y1 = 2510;
  const bevel = (x, y, w, h, inset = false) => {
    const a = inset ? '#808080' : '#ffffff', b = inset ? '#ffffff' : '#404040';
    return `<path d="M${x} ${y + h} L${x} ${y} L${x + w} ${y}" fill="none" stroke="${a}" stroke-width="5"/><path d="M${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h}" fill="none" stroke="${b}" stroke-width="5"/>`;
  };
  const btn = (x, label) => `<rect x="${x}" y="${y0 + 18}" width="54" height="48" fill="#c0c0c0"/>${bevel(x, y0 + 18, 54, 48)}` + txt(x + 27, y0 + 55, label, { size: 36, fill: '#000', anchor: 'middle' });
  const win = `<rect x="${x0 + 14}" y="${y0 + 24}" width="${x1 - x0}" height="${y1 - y0}" fill="#203040" opacity=".25" filter="url(#hsh)"/>
    <rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#c0c0c0"/>${bevel(x0, y0, x1 - x0, y1 - y0)}
    <rect x="${x0 + 10}" y="${y0 + 10}" width="${x1 - x0 - 20}" height="64" fill="url(#tbar)"/>` +
    txt(x0 + 30, y0 + 56, '☂ あめのひ の おへや ☂', { size: 38, fill: '#fff' }) +
    btn(x1 - 196, '_') + btn(x1 - 136, '□') + btn(x1 - 76, '×') +
    txt(x0 + 26, y0 + 122, 'ファイル(F)  編集(E)  表示(V)  お気に入り(A)', { size: 30, fill: '#000' }) +
    `<rect x="${x0 + 16}" y="${y0 + 140}" width="${x1 - x0 - 32}" height="${y1 - y0 - 156}" fill="#ffffff"/>${bevel(x0 + 16, y0 + 140, x1 - x0 - 32, y1 - y0 - 156, true)}`;
  const top = y0 + 140;
  const marquee = txt(660, top + 70, '☆★ ようこそ！ あめのひ の おへや へ ★☆', { size: 40, fill: '#1d5fbf', anchor: 'middle' });
  const clip = L.id('hp');
  const imgW = 760, imgH = 1110, icy = top + 120 + imgH / 2;
  const pic = `<rect x="${660 - imgW / 2 - 8}" y="${icy - imgH / 2 - 8}" width="${imgW + 16}" height="${imgH + 16}" fill="#9fcdea"/>` + photo(660, icy, imgW, imgH, [0, 0, 805, 1176], clip) +
    `<g transform="rotate(-12 1080 ${top + 190})"><rect x="1010" y="${top + 160}" width="140" height="60" fill="#f6e04a" stroke="#d9454b" stroke-width="5"/>` + txt(1080, top + 205, 'NEW!', { size: 44, fill: '#d9454b', anchor: 'middle' }) + '</g>' +
    sprite('umbrella', 175, top + 300, 11, '#7fb3e0') + sprite('heart', 185, top + 520, 12, '#e0565b') + sprite('star', 1080, top + 760, 11, '#f2cf4a') + sprite('drop', 1100, top + 980, 11, '#8cc6e8');
  const cy = icy + imgH / 2 + 90;
  const digits = '00612'.split('').map((d, i) => `<rect x="${560 + i * 50}" y="${cy - 46}" width="44" height="60" fill="#111"/>` + txt(582 + i * 50, cy + 2, d, { size: 46, fill: '#7dff8a', anchor: 'middle' })).join('');
  const counter = txt(545, cy, 'あなたは', { size: 36, fill: '#000', anchor: 'end' }) + digits + txt(820, cy, '人目の', { size: 36, fill: '#000' }) +
    txt(660, cy + 62, 'おきゃくさま です♪', { size: 36, fill: '#000', anchor: 'middle' }) +
    txt(660, cy + 132, 'キリ番 ふんだら BBSに カキコしてね☆', { size: 34, fill: '#d9454b', anchor: 'middle' }) +
    txt(660, cy + 200, '▶日記  ▶BBS  ▶リンク  ▶プロフ', { size: 36, fill: '#1d3fbf', anchor: 'middle' }) +
    `<line x1="400" y1="${cy + 210}" x2="920" y2="${cy + 210}" stroke="#1d3fbf" stroke-width="3"/>`;
  const bg = `<rect width="${W}" height="${H}" fill="url(#${tile})"/>`;
  return L.svgDoc(W, H, bg + win + marquee + pic + counter, defs);
}

module.exports = { W, H, keitai, purikura, homepage, sprite, SPRITES, puffy, crystal, puriPaper, stamp4, photo, txt, shadowFilter };
