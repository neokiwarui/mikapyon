// Wallpaper v4 (theme 2, rainy day): the umbrella painting on a misty sage background
const L = require('./lib');
const R3 = require('./motifs3');
const W = 1320, H = 2868;
const FILE = 'new-rain.png';

function drops(list) { return list.map(([x, y, r]) => R3.waterDrop(x, y, r)).join(''); }
function hearts(list) { return list.map(([x, y, s]) => L.heart(x, y, s, R3.RC.red, null)).join(''); }

// A: the painting as a print, tilted a little, with knit tapes on two corners
function lockRain({ seed = 3, cy = 1700, w = 900, rot = -2.5 } = {}) {
  const card = R3.printCard(FILE, 660, cy, w, rot);
  const top = cy - card.h / 2, bot = cy + card.h / 2;
  return L.svgDoc(W, H,
    R3.rainBg(W, H, { seed, streaks: 170, drops: 26 }) +
    card.svg +
    R3.knitTape(660 - w / 2 + 40, top + 40, 330, 96, -40, { seed: 4 }) +
    R3.knitTape(660 + w / 2 - 40, bot - 40, 330, 96, -40, { seed: 6 }) +
    R3.umbrella(1150, 980, 120, { rot: 12 }) +
    R3.umbrella(150, 2420, 100, { rot: -14, fill: '#f6eddd' }) +
    drops([[115, 1180, 26], [160, 1260, 14], [1210, 1650, 22], [1180, 2180, 30], [1235, 2245, 13], [95, 1880, 18]]) +
    hearts([[1215, 1080, 34], [120, 2560, 26]]),
    R3.SOFT_SHADOW);
}

// B: the painting fills the screen; its top fades into misty sky so the face sits below the clock
function lockRainFull({ seed = 5, top = 610 } = {}) {
  const [iw, ih] = L.ART_SIZE[FILE];
  const sc = W / iw, ph = ih * sc;
  const y = top; // the bottom of the boots runs off the screen
  const fade = L.id('fd'), mask = L.id('mk');
  return L.svgDoc(W, H,
    R3.rainBg(W, H, { seed, streaks: 60, drops: 0, top: '#e9efe8', bottom: '#dfe6dc' }) +
    `<mask id="${mask}"><rect x="0" y="${y}" width="${W}" height="${ph}" fill="url(#${fade})"/></mask>
     <image href="${L.artUrl(FILE)}" x="0" y="${y}" width="${W}" height="${ph}" mask="url(#${mask})" preserveAspectRatio="none"/>` +
    rainOverlay(seed + 1),
    `<linearGradient id="${fade}" x1="0" y1="${y}" x2="0" y2="${y + 260}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>`);
}

// light rain drawn over a full-bleed picture
function rainOverlay(seed) {
  const { rng } = require('./motifs');
  const Rn = rng(seed);
  let s = '';
  for (let i = 0; i < 90; i++) {
    const x = Rn() * (W + 200) - 100, y = Rn() * H, len = 50 + Rn() * 90;
    s += `<line x1="${x}" y1="${y}" x2="${x - len * 0.24}" y2="${y + len}" stroke="#fff" stroke-width="${2.5 + Rn() * 2}" stroke-linecap="round" opacity="${0.25 + Rn() * 0.3}"/>`;
  }
  return s;
}

function homeRain({ seed = 8 } = {}) {
  return L.svgDoc(W, H,
    R3.rainBg(W, H, { seed, streaks: 130, drops: 18 }) +
    R3.knitTape(150, 300, 360, 100, -38, { seed: 7 }) +
    R3.knitTape(1190, 2580, 360, 100, -38, { seed: 9 }) +
    drops([[1180, 420, 22], [1220, 480, 11], [130, 2420, 20]]));
}

module.exports = { W, H, lockRain, lockRainFull, homeRain };
