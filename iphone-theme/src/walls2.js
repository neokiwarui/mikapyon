// Phone wallpapers, v2: three lock/home pairs designed for the phone (no notebook text)
const L = require('./lib');
const M = require('./motifs');
const { C } = L;
const W = 1320, H = 2868;

const SKY = [[0, '#c5daf0'], [0.36, '#d9ddf3'], [0.68, '#efdcee'], [1, '#f9e5ef']];

function gingham(w, h, size = 120) {
  const pid = L.id('gh');
  return `<defs>${L.ginghamPattern(pid, { size, a: '#f7e3ec', b: '#f0d1e0', base: '#fdf6f9' })}</defs><rect width="${w}" height="${h}" fill="url(#${pid})"/>`;
}
function lavDots(w, h) {
  const pid = L.id('ld');
  return `<rect width="${w}" height="${h}" fill="#eee5f6"/><defs>${L.dotPattern(pid, { spacing: 54, r: 5.5, color: '#ffffff' })}</defs><rect width="${w}" height="${h}" fill="url(#${pid})" opacity=".9"/>`;
}
function pearlGarland(x0, x1, y, sag, r = 15, step = null) {
  step = step || r * 2.5;
  let s = '';
  const n = Math.round((x1 - x0) / step);
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, yy = y + 4 * sag * t * (1 - t);
    s += `<circle cx="${x + 2}" cy="${yy + 3}" r="${r}" fill="#a58fa3" opacity=".3"/><circle cx="${x}" cy="${yy}" r="${r}" fill="#fffaf6"/><circle cx="${x - r * 0.3}" cy="${yy - r * 0.35}" r="${r * 0.3}" fill="#fff"/>`;
  }
  return s;
}
function laceBand(w, h, y) {
  let s = `<rect x="0" y="${y}" width="${w}" height="${h - y}" fill="${C.scallop}"/>`;
  for (let x = 0; x <= w + 60; x += 84) s += `<circle cx="${x}" cy="${y}" r="46" fill="${C.scallop}"/><circle cx="${x}" cy="${y + 6}" r="12" fill="#fff" opacity=".9"/>`;
  const pid = L.id('lb');
  s += `<defs><pattern id="${pid}" width="110" height="110" patternUnits="userSpaceOnUse"><circle cx="27" cy="27" r="14" fill="#fff" opacity=".8"/><circle cx="82" cy="82" r="14" fill="#fff" opacity=".8"/></pattern></defs>
    <rect x="0" y="${y + 70}" width="${w}" height="${h - y}" fill="url(#${pid})"/>
    <path d="M0 ${y + 60}H${w}" stroke="${C.scallopLine}" stroke-width="5" stroke-dasharray="14 16" opacity=".7"/>`;
  return s;
}
const sc = (items) => items.map(([t, x, y, s, r]) =>
  t === 's' ? L.goldStar(x, y, s, r || 0) : t === 'k' ? L.sparkle(x, y, s, r || '#bfaee2') : t === 'h' ? L.heart(x, y, s) : t === 'b' ? L.bead(x, y, s, r) : '').join('');

// ---------- 1. SKY ----------
function lockSky() {
  return L.svgDoc(W, H,
    M.skyGradient(W, H, SKY) +
    M.twinkles(7, 80, 0, 0, W, 2350, { rmin: 6, rmax: 17 }) +
    M.cloud(110, 1040, 420) + M.cloud(1215, 900, 390, { flip: true }) + M.cloud(1150, 1420, 210, { flip: true }) +
    M.hangingStar(118, 540, 54, -8) + M.hangingStar(270, 250, 30, 10) + M.hangingStar(1205, 620, 60, 6) + M.hangingStar(1060, 255, 28, -12) +
    M.moonWithOrbit('stars', 660, 1760, 400, { tilt: -11, zoom: 0.9, focus: [400, 520], starAt: 0.86 }) +
    L.heart(1040, 1395, 56) + L.sparkle(1135, 1530, 30, '#bfaee2') + L.sparkle(215, 1620, 40, '#bfaee2') + L.sparkle(250, 1335, 22, '#ffffff', 1, true) +
    M.cloudBank(W, H, 2380, { seed: 4 }) +
    M.cloud(1080, 2330, 320, { flip: true }) + M.cloud(260, 2370, 360) +
    M.twinkles(21, 14, 60, 2560, W - 60, 2860, { color: '#e3c86f', rmin: 8, rmax: 16, dots: false }) +
    sc([['s', 640, 2680, 36, 8], ['h', 980, 2760, 34]]));
}
function homeSky() {
  return L.svgDoc(W, H,
    M.skyGradient(W, H, SKY) +
    M.twinkles(11, 70, 0, 0, W, 2400, { rmin: 5, rmax: 15 }) +
    M.hangingStar(62, 330, 40, -8) + M.hangingStar(1258, 440, 46, 8) +
    M.cloud(20, 1350, 260) + M.cloud(1300, 1900, 240, { flip: true }) +
    M.cloudBank(W, H, 2470, { seed: 9 }) +
    sc([['s', 1230, 2420, 44, 10], ['k', 60, 860, 28], ['h', 1268, 1180, 34]]));
}

// ---------- 2. PURIKURA ----------
function lockPurikura() {
  const strip = M.photoStrip(660, 1010, 600, [
    { key: 'brown', focus: [300, 230], doodles: [['heart', 0.86, 0.2, 70, '#fff'], ['spark', 0.12, 0.8, 64, '#fff'], ['plus', 0.9, 0.84, 30, '#fff']] },
    { key: 'yellow', focus: [420, 560], doodles: [['heart', 0.14, 0.16, 72, '#e27fb3'], ['star', 0.86, 0.8, 76, '#e27fb3'], ['dots', 0.6, 0.12, 40, '#e27fb3']] },
    { key: 'pink', focus: [370, 500], doodles: [['spark', 0.86, 0.2, 72, '#fff'], ['heart', 0.15, 0.84, 62, '#fff'], ['wave', 0.5, 0.92, 130, '#fff']] },
  ], -4);
  return L.svgDoc(W, H,
    gingham(W, H) +
    L.sticker(1065, 1330, 150, (cx, cy, r) => L.artCircle('red', cx, cy, r)) +
    L.sticker(250, 2160, 135, (cx, cy, r) => L.artCircle('stars', cx, cy, r)) +
    strip +
    L.washiStripe(470, 985, 380, 64, -14) +
    L.tape(930, 2585, 230, 62, 28, '#cdbfe6', true) +
    sc([['s', 300, 1050, 74, -8], ['s', 388, 1132, 34, 10], ['h', 1090, 2240, 84], ['k', 1150, 1810, 46], ['k', 165, 1640, 36],
      ['s', 1190, 2470, 40, 12], ['b', 180, 2560, 26, '#f1b3cf'], ['b', 225, 2595, 30, '#f3e09c'], ['b', 272, 2560, 24, '#c9b6ea'], ['b', 316, 2598, 26, '#b6e0c6'],
      ['k', 1190, 760, 30], ['h', 150, 820, 36]]));
}
function homePurikura() {
  return L.svgDoc(W, H,
    gingham(W, H) +
    L.washiStripe(-60, 150, 420, 60, -32) + L.washiStripe(1000, 2700, 440, 60, -32) +
    L.tape(1230, 230, 200, 56, 40, '#cdbfe6', true) + L.tape(90, 2640, 200, 56, 40, '#e6b9cf', true) +
    sc([['s', 1205, 1020, 46, 10], ['h', 60, 1460, 36], ['k', 1262, 1900, 30], ['s', 62, 2200, 40, -8], ['k', 70, 700, 28]]));
}

// ---------- 3. LOCKET ----------
function lockLocket() {
  return L.svgDoc(W, H,
    lavDots(W, H) + M.glow(660, 1800, 900, '#ffffff', 0.55) +
    M.twinkles(5, 40, 0, 0, W, H, { color: '#ffffff', rmin: 6, rmax: 14, dots: false }) +
    sc([['s', 360, 1210, 40, -10], ['s', 960, 1210, 40, 10], ['s', 250, 1380, 26, 0], ['s', 1070, 1380, 26, 0]]) +
    M.locket('beanie', 660, 1840, 420, 560, { focus: [380, 560] }) +
    M.bow(660, 1236, 380, { tail: 0.42 }) +
    L.heart(205, 1820, 70) + L.heart(1115, 2190, 56) + L.sparkle(1120, 1640, 44, '#bfaee2') + L.sparkle(210, 2260, 36, '#bfaee2') +
    sc([['s', 1150, 2440, 52, 8], ['s', 1230, 2520, 24, -4], ['s', 170, 1060, 30, 6]]) +
    pearlGarland(-30, W + 30, 2560, 110, 17));
}
function homeLocket() {
  return L.svgDoc(W, H,
    lavDots(W, H) +
    pearlGarland(-30, W + 30, 168, 46, 12) +
    laceBand(W, H, 2480) + pearlGarland(-30, W + 30, 2420, 40, 14) +
    sc([['s', 60, 900, 38, -8], ['h', 1262, 1320, 34], ['k', 58, 1800, 30], ['s', 1260, 2150, 40, 10]]));
}

module.exports = { W, H, lockSky, homeSky, lockPurikura, homePurikura, lockLocket, homeLocket, gingham, lavDots, pearlGarland, laceBand, SKY };
