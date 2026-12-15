// Wallpaper v3: locket with the girl & cat painting on a pink star background
const L = require('./lib');
const M = require('./motifs');
const P = require('./motifs2');
const W = 1320, H = 2868;

const BOWS = {
  mint: { fill: '#c9eadf', deep: '#a3d6c5', line: '#5f9e88' },
  pink: { fill: '#fbd3e6', deep: '#f3b2d2', line: '#c4569a' },
  white: { fill: '#ffffff', deep: '#f1e4ec', line: '#c4569a' },
  lilac: { fill: '#dccbf2', deep: '#c6b0ea', line: '#8a6cc0' },
};

function sparkles(list) { return list.map(([x, y, r]) => L.sparkle(x, y, r, '#ffffff', null, true)).join(''); }

function lockCat({ lace = '#cbe1f0', bow = 'pink', lettering = true, seed = 4 } = {}) {
  const cx = 660, cy = 1800, rx = 460, ry = 620;
  return L.svgDoc(W, H,
    P.starBg(W, H, { seed, n: 58, rmin: 30, rmax: 78, minGap: 1.35 }) +
    M.locket('catgirl', cx, cy, rx, ry, { focus: [527, 780], lace }) +
    P.starTape(300, 1400, 330, 92, -38, { seed: 3 }) +
    P.starTape(1035, 2270, 330, 92, -38, { seed: 5 }) +
    M.bow(cx, cy - ry - 8, 410, { tail: 0.42, ...BOWS[bow] }) +
    sparkles([[1120, 1450, 30], [1160, 1520, 16], [190, 2080, 26], [240, 2140, 14], [1135, 1960, 20]]) +
    (lettering ? P.bubbleText('mika', cx, 2670, 250, { family: 'MPRoundedBlack' }) : ''));
}

function homeCat({ seed = 9 } = {}) {
  return L.svgDoc(W, H,
    P.starBg(W, H, { seed, n: 42, rmin: 26, rmax: 64, minGap: 1.7 }) +
    P.starTape(150, 300, 360, 96, -38, { seed: 7 }) +
    P.starTape(1190, 2580, 360, 96, -38, { seed: 8 }));
}

module.exports = { W, H, lockCat, homeCat, BOWS };
