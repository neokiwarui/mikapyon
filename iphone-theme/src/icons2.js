// App icons restyled for the pink-star set: star tile, white sticker, bright glyph fills
const L = require('./lib');
const { rng } = require('./motifs');
const P = require('./motifs2');

// glyph fill colours, taken from the bubble lettering palette
const GLYPH = [
  { name: 'pink', fill: '#f7a3cb' },
  { name: 'blue', fill: '#9cc0f2' },
  { name: 'yellow', fill: '#f7d871' },
  { name: 'purple', fill: '#c3a8ec' },
  { name: 'mint', fill: '#9fe0d3' },
  { name: 'orange', fill: '#f8b183' },
];

function metalGrad(id, k = 0) {
  const a = [[0, 0, 1, 1], [1, 0, 0, 1], [0, 1, 1, 0]][k % 3];
  return `<linearGradient id="${id}" x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}">
    <stop offset="0" stop-color="#3f3c40"/><stop offset=".35" stop-color="#8d888e"/><stop offset=".55" stop-color="#5a565b"/><stop offset=".8" stop-color="#a7a2a8"/><stop offset="1" stop-color="#555156"/></linearGradient>`;
}

function metalStar(cx, cy, r, rot, k = 0) {
  const g = L.id('ms');
  return `<defs>${metalGrad(g, k)}</defs><path d="${P.starPath(cx, cy, r, rot)}" fill="url(#${g})"/>`;
}

// a few bigger stars in the corners and edges of the tile (clear of the sticker)
const SLOTS = [[0.12, 0.13], [0.1, 0.88], [0.88, 0.88], [0.47, 0.05], [0.04, 0.52], [0.97, 0.6], [0.52, 0.97]];
function edgeStars(s, seed, { n = 5, rmin = 0.05, rmax = 0.1, color = null, metal = false, mix = null } = {}) {
  const R = rng(seed);
  const slots = SLOTS.map((p) => [p, R()]).sort((x, y) => x[1] - y[1]).slice(0, n).map((x) => x[0]);
  return slots.map(([fx, fy], k) => {
    const r = s * (rmin + R() * (rmax - rmin));
    const x = s * (fx + (R() - 0.5) * 0.04), y = s * (fy + (R() - 0.5) * 0.04);
    const useMetal = mix ? k === 0 : metal;
    return useMetal ? metalStar(x, y, r, R() * 72, k) : `<path d="${P.starPath(x, y, r, R() * 72)}" fill="${color}"/>`;
  }).join('');
}

const TILES = {
  // pink washi base with magenta stars, like the tape
  tape: (s, seed) => `<rect width="${s}" height="${s}" fill="#f6c6e3"/>` + edgeStars(s, seed, { n: 5, color: '#e65cbd' }),
  // pale pink with silver stars
  silver: (s, seed) => `<rect width="${s}" height="${s}" fill="#fde8f2"/>` + edgeStars(s, seed, { n: 5, metal: true }),
  // same pink as the wallpaper with silver stars
  wall: (s, seed) => `<rect width="${s}" height="${s}" fill="#fbd9ea"/>` + edgeStars(s, seed, { n: 5, color: '#e65cbd', mix: true }),
};

function accent(i, s, tile) {
  const k = i % 3;
  if (tile === 'tape') {
    if (k === 0) return metalStar(s * 0.79, s * 0.2, s * 0.1, -8, 0) + metalStar(s * 0.9, s * 0.32, s * 0.05, 14, 1);
    if (k === 1) return L.sparkle(s * 0.8, s * 0.2, s * 0.08, '#ffffff', null, true) + L.sparkle(s * 0.9, s * 0.31, s * 0.04, '#ffffff', null, true);
    return metalStar(s * 0.8, s * 0.21, s * 0.085, 10, 2);
  }
  if (k === 0) return `<path d="${P.starPath(s * 0.79, s * 0.2, s * 0.1, -8)}" fill="#e044b2"/><path d="${P.starPath(s * 0.9, s * 0.32, s * 0.05, 14)}" fill="#e044b2"/>`;
  if (k === 1) return L.sparkle(s * 0.8, s * 0.2, s * 0.08, '#e65cbd', null, true) + L.sparkle(s * 0.9, s * 0.31, s * 0.04, '#e65cbd', null, true);
  return `<path d="${P.starPath(s * 0.8, s * 0.21, s * 0.085, 10)}" fill="#e044b2"/>`;
}

function starGlyphIcon(app, i, s = 1024, { tile = 'silver', colorIdx = null } = {}) {
  const col = GLYPH[colorIdx ?? app[4] ?? (i % GLYPH.length)];
  const cx = s / 2, cy = s * 0.52, r = s * 0.345;
  const g = s * 0.41;
  return L.svgDoc(s, s,
    TILES[tile](s, 100 + i) +
    L.sticker(cx, cy, r, () => L.phosphor(app[1], cx - g / 2, cy - g / 2, g, { fill: col.fill, shadow: '#f6c6e3', line: '#594a5c' })) +
    accent(i, s, tile));
}

module.exports = { GLYPH, starGlyphIcon, metalStar, TILES };
