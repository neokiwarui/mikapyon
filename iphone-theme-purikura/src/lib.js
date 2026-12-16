// Shared design components (Y2K pastel style: dots, gold stars, scallops, gingham, polaroids)
const path = require('path');
const fs = require('fs');

const ART_DIR = process.env.ART_DIR || path.resolve(__dirname, 'art');

const C = {
  bg: '#fbf4f8',
  bgDot: '#f1dbe6',
  plum: '#594a5c',
  mauve: '#d898b8',
  mauveDeep: '#b96797',
  pinkShadow: '#e8c3d5',
  white: '#ffffff',
  scallop: '#cbe1f0',
  scallopLine: '#93bbd9',
  ginghamA: '#f1dbe6',
  ginghamB: '#e9c6d8',
  ginghamLine: '#d898b8',
  panel: '#9c7e90',
  lavLine: '#c7b8e4',
  // section pastels (NOTE, DIARY, CHARGE, TO DO, STUDY, MONEY)
  sec: [
    { name: 'NOTE',   jp: 'ノート',     bg: '#f4dbe8', deep: '#eab8d0', line: '#d898b8' },
    { name: 'DIARY',  jp: '日記',       bg: '#ece3f5', deep: '#d6c6ec', line: '#b9a3dc' },
    { name: 'CHARGE', jp: '放電・充電', bg: '#e0edf7', deep: '#bfd8ee', line: '#93bbd9' },
    { name: 'TO DO',  jp: 'やること',   bg: '#d9ede1', deep: '#b6dbc3', line: '#8fc3a3' },
    { name: 'STUDY',  jp: '単語帳',     bg: '#f4eab9', deep: '#ebd88b', line: '#d6bd5c' },
    { name: 'MONEY',  jp: '家計簿',     bg: '#f6dfcf', deep: '#f0c4a6', line: '#e0a47c' },
  ],
};

// artwork crops: [file, cx, cy, r] in source pixels
const ART = {
  yellow:  ['art-000.jpg', 420, 580, 330],
  street:  ['art-001.jpg', 510, 170, 160],
  beanie:  ['art-002.jpg', 330, 330, 320],
  stars:   ['art-003.jpg', 420, 560, 360],
  red:     ['art-004.jpg', 400, 470, 330],
  pink:    ['art-005.jpg', 370, 520, 330],
  skull:   ['art-006.jpg', 380, 480, 330],
  brown:   ['art-007.jpg', 300, 230, 250],
  sketch:  ['p12-000.jpg', 330, 520, 330],
  catgirl: ['new-catgirl.jpg', 500, 830, 240],
  cat:     ['new-catgirl.jpg', 830, 450, 190],
  glasses: ['new-glasses.jpg', 540, 800, 470],
  pinkhair:['new-headphones.jpg', 360, 540, 330],
  reporter:['new-reporter.jpg', 470, 470, 150],
  // theme 2 (rainy day)
  rain:     ['new-rain.png', 415, 270, 200],
  rainbag:  ['new-rain.png', 580, 650, 160],
  rainskirt:['new-rain.png', 480, 1090, 240],
  rainwalk: ['new-rain.png', 430, 560, 330],
};
const ART_SIZE = {
  'art-000.jpg': [800, 1042], 'art-001.jpg': [650, 879], 'art-002.jpg': [800, 1131],
  'art-003.jpg': [800, 951], 'art-004.jpg': [800, 1129], 'art-005.jpg': [800, 1136],
  'art-006.jpg': [800, 1189], 'art-007.jpg': [700, 522], 'p12-000.jpg': [800, 1008],
  'new-catgirl.jpg': [1055, 1524], 'new-glasses.jpg': [1080, 1448], 'new-headphones.jpg': [1142, 1412], 'new-reporter.jpg': [1206, 1363],
  'new-rain.png': [805, 1531],
};
const FONT_DIR = process.env.FONT_DIR || path.resolve(__dirname, 'fonts');
const artUrl = (f) => 'file://' + path.join(ART_DIR, f);

let uid = 0;
const id = (p = 'i') => `${p}${++uid}`;

// ---------- primitives ----------
function dotPattern(pid, { spacing = 44, r = 4, color = C.bgDot, offset = 0 } = {}) {
  return `<pattern id="${pid}" width="${spacing}" height="${spacing}" patternUnits="userSpaceOnUse" x="${offset}" y="${offset}">
    <circle cx="${spacing / 2}" cy="${spacing / 2}" r="${r}" fill="${color}"/></pattern>`;
}

function ginghamPattern(pid, { size = 60, a = C.ginghamA, b = C.ginghamB, base = '#fbeef4', line = null } = {}) {
  const h = size / 2;
  return `<pattern id="${pid}" width="${size}" height="${size}" patternUnits="userSpaceOnUse">
    <rect width="${size}" height="${size}" fill="${base}"/>
    <rect width="${h}" height="${size}" fill="${a}" opacity=".85"/>
    <rect width="${size}" height="${h}" fill="${a}" opacity=".85"/>
    <rect width="${h}" height="${h}" fill="${b}"/>
    ${line ? `<path d="M0 0H${size}M0 0V${size}" stroke="${line}" stroke-width="1.5" opacity=".5"/>` : ''}
  </pattern>`;
}

// beveled gold star (5 arms, each split light/dark)
function goldStar(cx, cy, R, rot = 0, { stroke = true } = {}) {
  const r = R * 0.47;
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2 + (rot * Math.PI) / 180;
    const rr = i % 2 === 0 ? R : r;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  const lights = ['#f6e7ad', '#efd88e', '#e9cf7c', '#f3e09c', '#f8ecbc'];
  const darks = ['#cfac55', '#c49d45', '#b98f3a', '#c9a24c', '#d4b25e'];
  let facets = '';
  for (let k = 0; k < 5; k++) {
    const tip = pts[2 * k];
    const left = pts[(2 * k + 9) % 10];
    const right = pts[2 * k + 1];
    facets += `<path d="M${cx} ${cy}L${left[0]} ${left[1]}L${tip[0]} ${tip[1]}Z" fill="${lights[k]}"/>`;
    facets += `<path d="M${cx} ${cy}L${tip[0]} ${tip[1]}L${right[0]} ${right[1]}Z" fill="${darks[k]}"/>`;
  }
  const outline = 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z';
  const sw = Math.max(1.2, R * 0.055);
  return `<g>
    <path d="${outline}" fill="#8d7036" opacity=".18" transform="translate(${R * 0.05} ${R * 0.08})"/>
    ${facets}
    ${stroke ? `<path d="${outline}" fill="none" stroke="#8a6a2c" stroke-width="${sw}" stroke-linejoin="round"/>` : ''}
    <circle cx="${cx - R * 0.12}" cy="${cy - R * 0.2}" r="${R * 0.07}" fill="#fffbe9" opacity=".9"/>
  </g>`;
}

// 4-point sparkle, outline only
function sparkle(cx, cy, R, color = C.lavLine, sw = null, filled = false) {
  const k = R * 0.16;
  const d = `M${cx} ${cy - R} Q${cx + k} ${cy - k} ${cx + R} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + R} Q${cx - k} ${cy + k} ${cx - R} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - R}Z`;
  return `<path d="${d}" fill="${filled ? color : 'none'}" stroke="${color}" stroke-width="${sw || Math.max(1.5, R * 0.07)}" stroke-linejoin="round"/>`;
}

function heart(cx, cy, s, fill = '#d98fb6', stroke = '#b96797') {
  // s = width
  const w = s / 2;
  const d = `M${cx} ${cy + w * 0.85} C${cx - w * 1.15} ${cy + w * 0.05} ${cx - w * 1.0} ${cy - w * 0.95} ${cx - w * 0.45} ${cy - w * 0.9}
    C${cx - w * 0.15} ${cy - w * 0.88} ${cx} ${cy - w * 0.62} ${cx} ${cy - w * 0.45}
    C${cx} ${cy - w * 0.62} ${cx + w * 0.15} ${cy - w * 0.88} ${cx + w * 0.45} ${cy - w * 0.9}
    C${cx + w * 1.0} ${cy - w * 0.95} ${cx + w * 1.15} ${cy + w * 0.05} ${cx} ${cy + w * 0.85}Z`;
  return `<g><path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${Math.max(1.2, s * 0.05)}" stroke-linejoin="round"/>
    <ellipse cx="${cx - w * 0.5}" cy="${cy - w * 0.45}" rx="${w * 0.16}" ry="${w * 0.1}" fill="#fff" opacity=".7" transform="rotate(-35 ${cx - w * 0.5} ${cy - w * 0.45})"/></g>`;
}

function bead(cx, cy, r, color) {
  const gid = id('bead');
  return `<defs><radialGradient id="${gid}" cx="35%" cy="30%" r="75%">
      <stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${color}" stop-opacity=".75"/>
      <stop offset=".8" stop-color="${color}"/><stop offset="1" stop-color="${shade(color, -0.12)}"/></radialGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${shade(color, -0.25)}" opacity=".15" transform="translate(${r * 0.15} ${r * 0.2})"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gid})"/>
    <ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" rx="${r * 0.22}" ry="${r * 0.14}" fill="#fff" opacity=".9" transform="rotate(-30 ${cx - r * 0.35} ${cy - r * 0.4})"/>`;
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (c) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return '#' + [f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, '0')).join('');
}

// rainbow washi tape strip (horizontal), with zigzag + dots
function washiStripe(x, y, w, h, rot = 0) {
  const bands = [
    ['#e9b896', 0.12], ['#f3e6b0', 0.12], ['#b9dcb1', 0.14], ['#aecee4', 0.12],
    ['#f1d3e3', 0.2], ['#c4dec5', 0.12], ['#f1e5cf', 0.18],
  ];
  let yy = y, s = '';
  const ys = [];
  for (const [col, f] of bands) { s += `<rect x="${x}" y="${yy}" width="${w}" height="${h * f + 0.5}" fill="${col}"/>`; ys.push(yy); yy += h * f; }
  // zigzag across green band
  const zy = ys[2] + h * 0.07, amp = h * 0.07, step = h * 0.32;
  let zz = `M${x} ${zy}`;
  for (let xx = x, i = 0; xx <= x + w; xx += step / 2, i++) zz += `L${Math.min(xx, x + w)} ${zy + (i % 2 ? -amp : amp)}`;
  s += `<path d="${zz}" fill="none" stroke="#fff" stroke-width="${h * 0.04}" stroke-linejoin="miter"/>`;
  // dots on pink band
  const dy = ys[4] + h * 0.1;
  for (let xx = x + h * 0.25; xx < x + w; xx += h * 0.5) s += `<circle cx="${xx}" cy="${dy}" r="${h * 0.04}" fill="#e3a9c8"/>`;
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" opacity=".95">${s}</g>`;
}

// small translucent washi piece
function tape(cx, cy, w, h, rot, color = '#e6b9cf', dots = true) {
  let s = `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" fill="${color}" opacity=".75"/>`;
  if (dots) for (let x = cx - w / 2 + h * 0.4; x < cx + w / 2 - h * 0.2; x += h * 0.55) s += `<circle cx="${x}" cy="${cy}" r="${h * 0.07}" fill="#fff" opacity=".8"/>`;
  return `<g transform="rotate(${rot} ${cx} ${cy})">${s}</g>`;
}

// scalloped "cloud" rectangle with white polka dots inside
function scallopRect(x, y, w, h, { bump = 46, fill = C.scallop, dots = true, dashed = true, pid = id('sd') } = {}) {
  let s = '';
  const per = (len) => Math.max(2, Math.round(len / (bump * 1.55)));
  const nx = per(w), ny = per(h);
  const circles = [];
  for (let i = 0; i <= nx; i++) { circles.push([x + (w * i) / nx, y]); circles.push([x + (w * i) / nx, y + h]); }
  for (let j = 1; j < ny; j++) { circles.push([x, y + (h * j) / ny]); circles.push([x + w, y + (h * j) / ny]); }
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  for (const [cx, cy] of circles) s += `<circle cx="${cx}" cy="${cy}" r="${bump}" fill="${fill}"/>`;
  if (dots) {
    s += `<defs><pattern id="${pid}" width="${bump * 2.6}" height="${bump * 2.6}" patternUnits="userSpaceOnUse">
      <circle cx="${bump * 0.65}" cy="${bump * 0.65}" r="${bump * 0.42}" fill="#fff" opacity=".85"/>
      <circle cx="${bump * 1.95}" cy="${bump * 1.95}" r="${bump * 0.42}" fill="#fff" opacity=".85"/></pattern></defs>
      <rect x="${x - bump}" y="${y - bump}" width="${w + bump * 2}" height="${h + bump * 2}" fill="url(#${pid})" clip-path="url(#${pid}c)"/>
      <clipPath id="${pid}c"><rect x="${x}" y="${y}" width="${w}" height="${h}"/>${circles.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="${bump}"/>`).join('')}</clipPath>`;
  }
  if (dashed) s += `<rect x="${x + bump * 0.7}" y="${y + bump * 0.7}" width="${w - bump * 1.4}" height="${h - bump * 1.4}" rx="${bump}" fill="none" stroke="${C.scallopLine}" stroke-width="${bump * 0.09}" stroke-dasharray="${bump * 0.25} ${bump * 0.35}" opacity=".7"/>`;
  return `<g>${s}</g>`;
}

// scalloped circle / oval frame (lace) like page 3
function scallopOval(cx, cy, rx, ry, { bump = 22, fill = C.scallop } = {}) {
  const n = Math.round((Math.PI * (rx + ry)) / (bump * 1.5));
  let s = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n;
    s += `<circle cx="${cx + rx * Math.cos(a)}" cy="${cy + ry * Math.sin(a)}" r="${bump}" fill="${fill}"/>`;
    s += `<circle cx="${cx + (rx - bump * 0.05) * Math.cos(a)}" cy="${cy + (ry - bump * 0.05) * Math.sin(a)}" r="${bump * 0.28}" fill="#fff" opacity=".9"/>`;
  }
  return `<g>${s}</g>`;
}

// image placed with crop (cover) into a box
function artImage(key, x, y, w, h, { pid = id('ac'), focus = null, zoom = 1, rx = 0 } = {}) {
  const [f, fcx, fcy] = ART[key];
  const [iw, ih] = ART_SIZE[f];
  const cx = focus ? focus[0] : fcx, cy = focus ? focus[1] : fcy;
  const s = Math.max(w / iw, h / ih) * zoom;
  let ox = x + w / 2 - cx * s, oy = y + h / 2 - cy * s;
  ox = Math.min(x, Math.max(x + w - iw * s, ox));
  oy = Math.min(y, Math.max(y + h - ih * s, oy));
  return `<clipPath id="${pid}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/></clipPath>
    <image href="${artUrl(f)}" x="${ox}" y="${oy}" width="${iw * s}" height="${ih * s}" clip-path="url(#${pid})" preserveAspectRatio="none"/>`;
}

function artCircle(key, cx, cy, r, { zoom = 1, focus = null } = {}) {
  const [f, acx, acy, fr] = ART[key];
  const [fcx, fcy] = focus || [acx, acy];
  const [iw, ih] = ART_SIZE[f];
  const s = (r / fr) * zoom;
  const pid = id('cc');
  return `<clipPath id="${pid}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
    <image href="${artUrl(f)}" x="${cx - fcx * s}" y="${cy - fcy * s}" width="${iw * s}" height="${ih * s}" clip-path="url(#${pid})" preserveAspectRatio="none"/>`;
}

// round sticker badge: white ring + soft shadow
function sticker(cx, cy, r, inner, { ring = 0.1, shadow = true } = {}) {
  const ri = r * (1 - ring);
  return `<g>
    ${shadow ? `<circle cx="${cx + r * 0.05}" cy="${cy + r * 0.07}" r="${r}" fill="#7a6170" opacity=".14"/>` : ''}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#efe4ea" stroke-width="${r * 0.015}"/>
    ${inner(cx, cy, ri)}
  </g>`;
}

// polaroid with artwork
function polaroid(key, cx, cy, w, rot, { caption = '', tapeColor = '#cfe0ee', tapeRot = -4, photoH = null, focus = null, zoom = 1, tapeOn = true } = {}) {
  const pad = w * 0.06;
  const pw = w - pad * 2;
  const ph = photoH || pw * 1.12;
  const h = ph + pad + w * 0.2;
  const x = cx - w / 2, y = cy - h / 2;
  const cap = caption ? `<text x="${cx}" y="${y + pad + ph + w * 0.12}" text-anchor="middle" font-family="FreeMono" font-size="${w * 0.055}" fill="#8f8590" letter-spacing="1">${caption}</text>` : '';
  return `<g transform="rotate(${rot} ${cx} ${cy})">
    <rect x="${x + w * 0.02}" y="${y + w * 0.035}" width="${w}" height="${h}" rx="${w * 0.015}" fill="#7a6170" opacity=".14"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.015}" fill="#fff"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.015}" fill="none" stroke="#ece3e8" stroke-width="${w * 0.004}"/>
    ${artImage(key, x + pad, y + pad, pw, ph, { focus, zoom })}
    ${cap}
    ${tapeOn ? tape(cx, y + w * 0.01, w * 0.42, w * 0.11, tapeRot, tapeColor, false) : ''}
  </g>`;
}

// white paper card with faint crack lines (the title card look)
function paperCard(x, y, w, h, rot = 0, { seed = 1, shadow = '#e5d6df' } = {}) {
  let rnd = seed * 9301 + 49297;
  const R = () => ((rnd = (rnd * 9301 + 49297) % 233280) / 233280);
  let cracks = '';
  for (let i = 0; i < 7; i++) {
    let px = x + R() * w, py = y + R() * h, d = `M${px} ${py}`;
    for (let k = 0; k < 3; k++) { px = Math.min(x + w, Math.max(x, px + (R() - 0.5) * w * 0.6)); py = Math.min(y + h, Math.max(y, py + (R() - 0.5) * h * 0.7)); d += `L${px} ${py}`; }
    cracks += `<path d="${d}" fill="none" stroke="#e7e1e6" stroke-width="${Math.max(1, w * 0.002)}"/>`;
  }
  const pid = id('pc');
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    <rect x="${x + w * 0.012}" y="${y + h * 0.035}" width="${w}" height="${h}" fill="${shadow}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>
    <clipPath id="${pid}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
    <g clip-path="url(#${pid})">${cracks}</g>
  </g>`;
}

// outlined typewriter text with pink offset shadow
function outlinedText(txt, x, y, size, { anchor = 'middle', ls = 0, stroke = C.plum, shadow = C.pinkShadow, fill = '#fff', sw = null, family = 'FreeMonoBold' } = {}) {
  const w = sw || size * 0.055;
  const off = size * 0.045;
  const t = (dx, dy, extra) => `<text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-family="${family}" font-size="${size}" letter-spacing="${ls}" ${extra}>${txt}</text>`;
  return `<g>
    ${t(off, off, `fill="${shadow}" stroke="${shadow}" stroke-width="${w}" stroke-linejoin="round"`)}
    ${t(0, 0, `fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"`)}
    ${t(0, 0, `fill="${fill}"`)}
  </g>`;
}

function pill(cx, cy, w, h, label, { fill = C.mauve, stroke = C.mauveDeep, size = null } = {}) {
  const fs = size || h * 0.42;
  return `<g>
    <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${h * 0.04}"/>
    <text x="${cx}" y="${cy + fs * 0.35}" text-anchor="middle" font-family="FreeMonoBold" font-size="${fs}" fill="#fff" letter-spacing="${fs * 0.05}">${label}</text>
  </g>`;
}

// phosphor duotone icon recolored, with offset shadow
const PH_DIR = path.resolve(__dirname, 'node_modules/@phosphor-icons/core/assets/duotone');
function phosphor(name, x, y, size, { line = C.plum, fill = '#f4dbe8', shadow = C.pinkShadow, shadowOff = 0.035 } = {}) {
  const raw = fs.readFileSync(path.join(PH_DIR, `${name}-duotone.svg`), 'utf8');
  const inner = raw.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  // separate: elements with opacity .2 → fill layer; rest → line layer
  const parts = inner.match(/<[a-z]+[^>]*\/>/g) || [];
  const fillParts = parts.filter((p) => /opacity="0\.2"/.test(p)).map((p) => p.replace(/opacity="0\.2"/, `fill="${fill}"`));
  const lineParts = parts.filter((p) => !/opacity="0\.2"/.test(p));
  const s = size / 256;
  const off = size * shadowOff;
  return `<g transform="translate(${x + off} ${y + off}) scale(${s})" fill="${shadow}">${lineParts.join('')}</g>
    <g transform="translate(${x} ${y}) scale(${s})">${fillParts.join('')}</g>
    <g transform="translate(${x} ${y}) scale(${s})" fill="${line}">${lineParts.join('')}</g>`;
}

function svgDoc(w, h, body, defs = '') {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:FreeMonoBold;src:url(file:///usr/share/fonts/truetype/freefont/FreeMonoBold.ttf)}
  @font-face{font-family:FreeMono;src:url(file:///usr/share/fonts/truetype/freefont/FreeMono.ttf)}
  @font-face{font-family:IPAGothic;src:url(file:///usr/share/fonts/opentype/ipafont-gothic/ipag.ttf)}
  @font-face{font-family:MPRounded;src:url(file://${FONT_DIR}/MPLUSRounded1c-ExtraBold.ttf)}
  @font-face{font-family:MPRoundedBlack;src:url(file://${FONT_DIR}/MPLUSRounded1c-Black.ttf)}
  @font-face{font-family:HachiMaru;src:url(file://${FONT_DIR}/HachiMaruPop-Regular.ttf)}
  @font-face{font-family:DotGothic;src:url(file://${FONT_DIR}/DotGothic16-Regular.ttf)}
  html,body{margin:0;padding:0;background:transparent}
  svg{display:block}
  </style></head><body>
  <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}</svg>
  </body></html>`;
}

module.exports = { C, ART, ART_SIZE, artUrl, id, dotPattern, ginghamPattern, goldStar, sparkle, heart, bead, shade, washiStripe, tape, scallopRect, scallopOval, artImage, artCircle, sticker, polaroid, paperCard, outlinedText, pill, phosphor, svgDoc };
