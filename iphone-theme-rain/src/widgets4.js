// Widgets & sticker icons for the rainy-day set
const L = require('./lib');
const R3 = require('./motifs3');
const I3 = require('./icons3');
const FILE = 'new-rain.png';

const bg = (w, h, seed) => R3.rainBg(w, h, { seed, streaks: Math.round((w * h) / 9000), drops: Math.round((w * h) / 60000) });

const widgets4 = {
  large_rain_print: [[1092, 1146], () => {
    const card = R3.printCard(FILE, 546, 590, 880, -2, { border: 0.035, crop: [0, 0, 805, 830] });
    return bg(1092, 1146, 21) + card.svg +
      R3.knitTape(150, 140, 290, 84, -38, { seed: 3 }) + R3.knitTape(950, 1030, 290, 84, -38, { seed: 5 });
  }],
  medium_rain_stickers: [[1092, 510], () =>
    bg(1092, 510, 22) +
    L.sticker(220, 262, 160, (cx, cy, r) => L.artCircle('rain', cx, cy, r)) +
    L.sticker(546, 262, 160, (cx, cy, r) => L.artCircle('rainbag', cx, cy, r)) +
    L.sticker(872, 262, 160, (cx, cy, r) => L.artCircle('rainskirt', cx, cy, r)) +
    R3.knitTape(110, 70, 220, 62, -28, { seed: 2 }) + R3.knitTape(990, 450, 220, 62, -28, { seed: 6 })],
  small_rain_face: [[510, 510], () =>
    bg(510, 510, 23) +
    L.sticker(255, 262, 175, (cx, cy, r) => L.artCircle('rain', cx, cy, r)) +
    R3.knitTape(255, 82, 230, 62, -6, { seed: 4 })],
  small_rain_skirt: [[510, 510], () =>
    bg(510, 510, 24) +
    L.sticker(255, 262, 175, (cx, cy, r) => L.artCircle('rainskirt', cx, cy, r)) +
    R3.knitTape(110, 430, 200, 58, 38, { seed: 5 })],
  small_umbrella: [[510, 510], () =>
    bg(510, 510, 25) +
    R3.umbrella(255, 250, 300, { rot: 10, fill: '#ffffff', line: I3.LINE }) +
    L.heart(400, 110, 46, '#c0282d', null) +
    R3.waterDrop(110, 400, 30) + R3.waterDrop(160, 450, 14)],
};

function rainArtIcon(key, i, s = 1024) {
  return L.svgDoc(s, s,
    I3.rainTile(s, 60 + i) +
    L.sticker(s / 2, s * 0.52, s * 0.36, (cx, cy, r) => L.artCircle(key, cx, cy, r), { ring: 0.085 }) +
    R3.knitTape(s * (i % 2 ? 0.78 : 0.24), s * 0.16, s * 0.38, s * 0.1, i % 2 ? 30 : -30, { seed: 40 + i }));
}
const RAIN_ART = ['rain', 'rainbag', 'rainskirt', 'rainwalk'];

module.exports = { widgets4, rainArtIcon, RAIN_ART };
