// App icons for the rainy-day set: misty sage tile with rain, white sticker, knit-skirt glyph fills
const L = require('./lib');
const { rng } = require('./motifs');
const R3 = require('./motifs3');

// glyph fills taken from the striped knit skirt (same order as theme 1's colour sets)
const RAIN_GLYPH = [
  { name: 'pink', fill: '#e9a9c2' },
  { name: 'blue', fill: '#8fbfe3' },
  { name: 'mustard', fill: '#eec872' },
  { name: 'lilac', fill: '#c8b6d6' },
  { name: 'green', fill: '#bcd47a' },
  { name: 'orange', fill: '#f0ae7c' },
];
const LINE = '#3e3538';

function rainTile(s, seed) {
  const R = rng(seed);
  let streaks = '';
  for (let k = 0; k < 9; k++) {
    const x = s * (0.05 + R() * 0.95), y = s * (R() * 0.9), len = s * (0.08 + R() * 0.07);
    // keep streaks off the sticker
    if (Math.hypot(x - s / 2, y + len / 2 - s * 0.52) < s * 0.42) continue;
    streaks += `<line x1="${x}" y1="${y}" x2="${x - len * 0.25}" y2="${y + len}" stroke="#fff" stroke-width="${s * 0.012}" stroke-linecap="round" opacity=".8"/>`;
  }
  const drops = [[0.1, 0.86, 0.03, R3.RC.drop], [0.2, 0.94, 0.017, '#ffffff'], [0.9, 0.84, 0.024, '#ffffff'], [0.08, 0.5, 0.018, R3.RC.drop]]
    .map(([fx, fy, fr, c]) => R3.teardrop(s * fx, s * fy, s * fr, c, 0.95)).join('');
  return `<rect width="${s}" height="${s}" fill="#e2eadf"/>` + streaks + drops;
}

function accent(i, s) {
  const k = i % 3;
  if (k === 0) return R3.umbrella(s * 0.81, s * 0.19, s * 0.2, { rot: 14, line: LINE });
  if (k === 1) return L.heart(s * 0.81, s * 0.2, s * 0.13, '#c0282d', null);
  return R3.teardrop(s * 0.79, s * 0.2, s * 0.045, '#7fb0d6') + R3.teardrop(s * 0.9, s * 0.3, s * 0.026, '#7fb0d6');
}

function rainGlyphIcon(app, i, s = 1024, { colorIdx = null } = {}) {
  const col = RAIN_GLYPH[colorIdx ?? app[4] ?? (i % RAIN_GLYPH.length)];
  const cx = s / 2, cy = s * 0.52, r = s * 0.345, g = s * 0.41;
  return L.svgDoc(s, s,
    rainTile(s, 200 + i) +
    L.sticker(cx, cy, r, () => L.phosphor(app[1], cx - g / 2, cy - g / 2, g, { fill: col.fill, shadow: '#d7dfd2', line: LINE })) +
    accent(i, s));
}

module.exports = { RAIN_GLYPH, rainTile, rainGlyphIcon, LINE };
