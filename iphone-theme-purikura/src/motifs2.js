// Motifs from the second set of references: pink star background, star washi tape, puffy rounded lettering
const L = require('./lib');
const { rng } = require('./motifs');

const PINK = '#f4aed2';
const LETTER_COLORS = ['#f08c4a', '#5b8fe0', '#ec7fb6', '#9d7ad8', '#f2c84b', '#6fcdbd'];

function starPath(cx, cy, R, rot = 0, inner = 0.42) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2 + (rot * Math.PI) / 180;
    const r = i % 2 ? R * inner : R;
    d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
  }
  return d + 'Z';
}

// metallic grey stars on bubblegum pink (like a printed sheet)
function starBg(w, h, { seed = 1, base = PINK, n = 60, rmin = 22, rmax = 70, minGap = 1.25, light = 0, skip = [] } = {}) {
  const R = rng(seed);
  const g = L.id('mg');
  const grads = [0, 1, 2].map((k) => {
    const a = [[0, 0, 1, 1], [1, 0, 0, 1], [0, 1, 1, 0]][k];
    return `<linearGradient id="${g}${k}" x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}">
      <stop offset="0" stop-color="#3f3c40"/><stop offset=".35" stop-color="#8d888e"/><stop offset=".55" stop-color="#5a565b"/><stop offset=".8" stop-color="#a7a2a8"/><stop offset="1" stop-color="#555156"/></linearGradient>`;
  }).join('');
  const placed = [];
  let s = '', tries = 0;
  while (placed.length < n && tries < n * 60) {
    tries++;
    const r = rmin + Math.pow(R(), 1.15) * (rmax - rmin);
    const x = -r * 0.3 + R() * (w + r * 0.6), y = -r * 0.3 + R() * (h + r * 0.6);
    if (placed.some(([px, py, pr]) => Math.hypot(px - x, py - y) < (pr + r) * minGap)) continue;
    if (skip.some(([x0, y0, x1, y1]) => x > x0 && x < x1 && y > y0 && y < y1)) continue;
    placed.push([x, y, r]);
    const isLight = R() < light;
    const fill = isLight ? '#fbd3e7' : `url(#${g}${Math.floor(R() * 3)})`;
    s += `<path d="${starPath(x, y, r, R() * 72)}" fill="${fill}" opacity="${isLight ? 0.9 : 0.78 + R() * 0.2}"/>`;
  }
  return `<defs>${grads}</defs><rect width="${w}" height="${h}" fill="${base}"/>${s}`;
}

// pink washi tape with magenta stars and torn ends
function starTape(cx, cy, w, h, rot, { base = '#f2bde4', star = '#e044b2', seed = 2, opacity = 0.93 } = {}) {
  const R = rng(seed);
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const teeth = 7;
  let d = `M${x0} ${y0}`;
  d += `L${x0 + w} ${y0}`;
  for (let i = 1; i <= teeth; i++) d += `L${x0 + w + (i % 2 ? -h * 0.045 : h * 0.02)} ${y0 + (h * i) / teeth}`;
  d += `L${x0} ${y0 + h}`;
  for (let i = teeth - 1; i >= 0; i--) d += `L${x0 + (i % 2 ? h * 0.045 : -h * 0.02)} ${y0 + (h * i) / teeth}`;
  d += 'Z';
  const cid = L.id('tp');
  let stars = '';
  const spots = [[0.5, 0.5, 0.62], [0.2, 0.35, 0.34], [0.8, 0.62, 0.36], [0.04, 0.85, 0.3], [0.97, 0.15, 0.3], [0.33, 0.95, 0.2], [0.68, 0.08, 0.2]];
  for (const [fx, fy, fr] of spots) stars += `<path d="${starPath(x0 + fx * w, y0 + fy * h, fr * h, (R() - 0.5) * 30)}" fill="${star}"/>`;
  return `<g transform="rotate(${rot} ${cx} ${cy})" opacity="${opacity}">
    <clipPath id="${cid}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="#7a3a62" opacity=".10" transform="translate(${h * 0.04} ${h * 0.07})"/>
    <path d="${d}" fill="${base}"/>
    <g clip-path="url(#${cid})">${stars}<rect x="${x0}" y="${y0}" width="${w}" height="${h * 0.18}" fill="#fff" opacity=".18"/></g>
  </g>`;
}

// puffy, multicoloured rounded lettering with a white sticker edge
function bubbleText(text, x, y, size, { colors = LETTER_COLORS, anchor = 'middle', rot = 0, family = 'MPRounded', ls = 0.02, edge = true, offset = 0 } = {}) {
  const fid = L.id('puffy');
  const spans = [...text].map((ch, i) => `<tspan fill="${ch === ' ' ? 'none' : colors[(i + offset) % colors.length]}">${ch}</tspan>`).join('');
  const t = (extra) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${family}" font-size="${size}" letter-spacing="${size * ls}" ${extra}>`;
  return `<defs><filter id="${fid}" x="-10%" y="-20%" width="120%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="${size * 0.03}" result="b"/>
      <feSpecularLighting in="b" surfaceScale="${size * 0.06}" specularConstant="1" specularExponent="22" lighting-color="#ffffff" result="sp"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting>
      <feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/>
      <feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k1="0" k2="1" k3="0.8" k4="0"/>
    </filter></defs>
    <g transform="rotate(${rot} ${x} ${y})">
      ${edge ? `${t(`fill="#7a3a62" opacity=".18" stroke="#7a3a62" stroke-width="${size * 0.2}" stroke-linejoin="round" transform="translate(${size * 0.03} ${size * 0.05})"`)}${text}</text>
      ${t(`fill="#fff" stroke="#fff" stroke-width="${size * 0.2}" stroke-linejoin="round"`)}${text}</text>` : ''}
      ${t(`filter="url(#${fid})"`)}${spans}</text>
    </g>`;
}

module.exports = { PINK, LETTER_COLORS, starPath, starBg, starTape, bubbleText };
