// Widgets & sticker icons for the pink-star / cat-girl set
const L = require('./lib');
const M = require('./motifs');
const P = require('./motifs2');
const W3 = require('./walls3');

const widgets3 = {
  large_locket_cat: [[1092, 1146], () =>
    P.starBg(1092, 1146, { seed: 12, n: 22, rmin: 26, rmax: 60, minGap: 1.4 }) +
    M.locket('catgirl', 546, 600, 340, 460, { focus: [527, 780] }) +
    P.starTape(250, 290, 250, 72, -38, { seed: 3 }) + P.starTape(830, 930, 250, 72, -38, { seed: 5 }) +
    M.bow(546, 140, 300, { tail: 0.42, ...W3.BOWS.pink })],
  medium_stickers: [[1092, 510], () =>
    P.starBg(1092, 510, { seed: 14, n: 14, rmin: 24, rmax: 54, minGap: 1.5 }) +
    L.sticker(330, 262, 175, (cx, cy, r) => L.artCircle('catgirl', cx, cy, r)) +
    L.sticker(770, 262, 175, (cx, cy, r) => L.artCircle('cat', cx, cy, r)) +
    P.starTape(180, 80, 240, 66, -24, { seed: 2 }) +
    P.starTape(900, 440, 220, 62, 24, { seed: 6 }) +
    L.sparkle(550, 150, 26, '#ffffff', null, true) + L.sparkle(560, 360, 16, '#ffffff', null, true)],
  small_cat: [[510, 510], () =>
    P.starBg(510, 510, { seed: 15, n: 8, rmin: 22, rmax: 46, minGap: 1.5 }) +
    L.sticker(255, 262, 175, (cx, cy, r) => L.artCircle('cat', cx, cy, r)) +
    P.starTape(255, 82, 230, 62, -6, { seed: 4 })],
  small_glasses: [[510, 510], () =>
    P.starBg(510, 510, { seed: 16, n: 8, rmin: 22, rmax: 46, minGap: 1.5 }) +
    L.sticker(255, 262, 175, (cx, cy, r) => L.artCircle('glasses', cx, cy, r)) +
    P.starTape(110, 430, 200, 58, 38, { seed: 5 })],
};

// sticker icons on the pink star background
function starArtIcon(key, i, s = 1024) {
  return L.svgDoc(s, s,
    P.starBg(s, s, { seed: 30 + i, n: 9, rmin: s * 0.045, rmax: s * 0.09, minGap: 1.4 }) +
    L.sticker(s / 2, s * 0.52, s * 0.36, (cx, cy, r) => L.artCircle(key, cx, cy, r), { ring: 0.085 }) +
    P.starTape(s * (i % 2 ? 0.78 : 0.24), s * 0.16, s * 0.38, s * 0.1, i % 2 ? 30 : -30, { seed: 40 + i }));
}
const NEW_ART = ['catgirl', 'cat', 'glasses', 'pinkhair', 'reporter'];

module.exports = { widgets3, starArtIcon, NEW_ART };
