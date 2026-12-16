// Version 1 of the rainy theme, Heisei purikura style: puffy-sticker icons, sticker-book paper, purikura widgets
const L = require('./lib');
const HS = require('./heisei');
const W = 1320, H = 2868;

// dome colours for the puffy stickers (slot 5 stays orange-ish for Claude)
const PURI = [
  { name: 'lilac', fill: '#bfa6ee' },
  { name: 'sky', fill: '#86c0ee' },
  { name: 'lemon', fill: '#efcf55' },
  { name: 'mint', fill: '#86d4bf' },
  { name: 'silver', fill: '#b9bccb' },
  { name: 'apricot', fill: '#f2a874' },
];

function accent(i, s) {
  const k = i % 3;
  if (k === 0) return HS.stamp4(s * 0.82, s * 0.18, s * 0.075, '#f3d46b') + HS.stamp4(s * 0.92, s * 0.3, s * 0.04, '#9fdccc');
  if (k === 1) return HS.puffy('heart', s * 0.83, s * 0.19, s * 0.13, '#c9b3ec');
  return HS.puffy('star', s * 0.83, s * 0.19, s * 0.16, '#f3d46b', 10);
}

function puffyGlyphIcon(app, i, s = 1024, { colorIdx = null } = {}) {
  const col = PURI[colorIdx ?? app[4] ?? (i % PURI.length)].fill;
  const cx = s / 2, cy = s * 0.52, r = s * 0.35, g = s * 0.4;
  const dome = L.id('dm');
  return L.svgDoc(s, s,
    HS.puriPaper(s, s, 300 + i, { k: s / 760 }) +
    `<defs><radialGradient id="${dome}" cx="38%" cy="30%" r="78%"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="${L.shade(col, 0.25)}"/><stop offset=".85" stop-color="${col}"/><stop offset="1" stop-color="${L.shade(col, -0.14)}"/></radialGradient></defs>
    <circle cx="${cx + r * 0.05}" cy="${cy + r * 0.09}" r="${r}" fill="#4a3f63" opacity=".16"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.86}" fill="url(#${dome})"/>` +
    L.phosphor(app[1], cx - g / 2, cy - g / 2, g, { fill: '#ffffff', shadow: L.shade(col, -0.18), line: L.shade(col, -0.55) }) +
    `<path d="M${cx - r * 0.66} ${cy - r * 0.12} A${r * 0.7} ${r * 0.7} 0 0 1 ${cx - r * 0.05} ${cy - r * 0.72}" fill="none" stroke="#fff" stroke-width="${r * 0.09}" stroke-linecap="round" opacity=".75"/>
    <circle cx="${cx - r * 0.66}" cy="${cy + r * 0.08}" r="${r * 0.045}" fill="#fff" opacity=".75"/>` +
    accent(i, s));
}

// purikura frame: photo with a coloured band and white stitch
function puriFrame(cx, cy, w, h, crop, band = '#b9a3e0') {
  const x = cx - w / 2, y = cy - h / 2, bw = Math.max(10, w * 0.026);
  return HS.photo(cx, cy, w, h, crop, L.id('pf')) +
    `<rect x="${x + bw / 2}" y="${y + bw / 2}" width="${w - bw}" height="${h - bw}" rx="${bw}" fill="none" stroke="${band}" stroke-width="${bw}"/>
    <rect x="${x + bw / 2}" y="${y + bw / 2}" width="${w - bw}" height="${h - bw}" rx="${bw}" fill="none" stroke="#fff" stroke-width="${bw * 0.2}" stroke-dasharray="${bw * 0.65} ${bw * 0.55}"/>`;
}
const CROP = { face: [235, 60, 330, 330], bag: [430, 500, 300, 300], skirt: [250, 930, 450, 450], upper: [0, 0, 805, 958] };
const pen = (x, y, s, c, size, rot) => HS.txt(x, y, s, { size, fill: c, family: 'HachiMaru', stroke: '#ffffff', sw: size * 0.28, rot });
const sheet = (x, y, w, h, rot) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x + 6}" y="${y + 14}" width="${w}" height="${h}" rx="22" fill="#3f3a55" opacity=".22" filter="url(#hsh)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#fff"/>`;

const widgetsPuri = {
  large_puri_sheet: [[1092, 1146], () =>
    HS.puriPaper(1092, 1146, 41) + sheet(110, 70, 872, 1006, 1.5) +
    puriFrame(546, 573, 820, 954, CROP.upper) +
    pen(150, 820, '雨の日も', '#5f8fd6', 78, -8) + pen(185, 915, 'ごきげん', '#8a6cc0', 78, -8) +
    HS.stamp4(720, 190, 32, '#f3d46b') + HS.stamp4(775, 240, 16, '#9fdccc') +
    HS.txt(920, 1010, '09.6.12', { size: 38, fill: '#f08a3c', anchor: 'end', stroke: '#fff', sw: 8 }) + '</g>' +
    HS.puffy('heart', 120, 110, 110, '#c9b3ec') + HS.puffy('star', 990, 1050, 120, '#f3d46b', -10) + HS.puffy('drop', 1010, 300, 86, '#8cc6e8')],
  medium_puri_strip: [[1092, 510], () => {
    let s = HS.puriPaper(1092, 510, 42) + sheet(60, 60, 972, 390, -1);
    [[230, 'face', '#9fdccc'], [546, 'bag', '#f3d46b'], [862, 'skirt', '#8cc6e8']].forEach(([x, k, c]) => { s += puriFrame(x, 255, 290, 330, CROP[k], c); });
    s += [388, 704].map((x) => `<line x1="${x}" y1="80" x2="${x}" y2="430" stroke="#c9c2d6" stroke-width="3" stroke-dasharray="12 10"/>`).join('') + '</g>';
    return s + HS.puffy('heart', 80, 70, 96, '#c9b3ec') + HS.puffy('star', 1020, 450, 100, '#f3d46b', 12) + HS.stamp4(1035, 70, 26, '#f3d46b');
  }],
  small_puri_face: [[510, 510], () =>
    HS.puriPaper(510, 510, 43) + sheet(60, 55, 390, 400, 2) + puriFrame(255, 255, 350, 360, CROP.face) +
    HS.txt(410, 418, '09.6.12', { size: 26, fill: '#f08a3c', anchor: 'end', stroke: '#fff', sw: 6 }) + '</g>' +
    HS.stamp4(415, 90, 26, '#f3d46b') + HS.puffy('heart', 85, 440, 70, '#c9b3ec')],
  small_puri_skirt: [[510, 510], () =>
    HS.puriPaper(510, 510, 44) + sheet(60, 55, 390, 400, -2) + puriFrame(255, 255, 350, 360, CROP.skirt, '#8cc6e8') + '</g>' +
    HS.puffy('star', 420, 430, 84, '#f3d46b', 8) + HS.stamp4(95, 95, 24, '#ffffff')],
  small_puffy_stickers: [[510, 510], () =>
    HS.puriPaper(510, 510, 45) +
    HS.puffy('heart', 170, 170, 150, '#c9b3ec') + HS.puffy('star', 350, 180, 150, '#f3d46b', -8) +
    HS.puffy('drop', 160, 360, 140, '#8cc6e8') + HS.puffy('heart', 345, 360, 130, '#9fdccc') +
    HS.stamp4(255, 270, 26, '#ffffff') + HS.stamp4(455, 60, 18, '#ffffff')],
};

function puriArtIcon(key, i, s = 1024) {
  return L.svgDoc(s, s,
    HS.puriPaper(s, s, 60 + i, { k: s / 760 }) +
    L.sticker(s / 2, s * 0.52, s * 0.36, (cx, cy, r) => L.artCircle(key, cx, cy, r), { ring: 0.085 }) +
    accent(i, s));
}
const PURI_ART = ['rain', 'rainbag', 'rainskirt', 'rainwalk'];

function homePuri({ seed = 46 } = {}) {
  return L.svgDoc(W, H,
    HS.puriPaper(W, H, seed) +
    HS.puffy('heart', 170, 320, 150, '#c9b3ec') + HS.stamp4(300, 250, 34, '#f3d46b') +
    HS.puffy('star', 1150, 2600, 160, '#f3d46b', 12) + HS.puffy('drop', 1010, 2690, 100, '#8cc6e8'), HS.shadowFilter());
}

module.exports = { PURI, puffyGlyphIcon, puriArtIcon, PURI_ART, widgetsPuri, homePuri };
