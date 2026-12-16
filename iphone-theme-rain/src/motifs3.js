// Theme 2 motifs (rainy day): misty sage background with rain, knit-stripe tape, water drops, umbrellas
const L = require('./lib');
const { rng } = require('./motifs');

// colours picked from the umbrella painting
const RC = {
  skyTop: '#e8efe5', skyBottom: '#cbd6c6', mist: '#f4f7f1',
  line: '#3e3538', grey: '#9a9091', warmGrey: '#b6aa9e', cream: '#f6eddd',
  red: '#b3262a', redSoft: '#d9534f',
  orange: '#e09a5c', mustard: '#e3b75f', green: '#a9c25c', blue: '#69a5d0', navy: '#5e81ae', pink: '#dc93b0', lilac: '#b9a6b5',
  drop: '#a9c3d6',
};

// misty sage gradient with slanted rain streaks and a few drops
function rainBg(w, h, { seed = 1, streaks = 150, drops = 22, top = RC.skyTop, bottom = RC.skyBottom, slant = 14, skip = [] } = {}) {
  const R = rng(seed);
  const g = L.id('rg');
  const a = (slant * Math.PI) / 180;
  let s = '';
  for (let i = 0; i < streaks; i++) {
    const x = R() * (w + 200) - 100, y = R() * (h + 200) - 100;
    if (skip.some(([x0, y0, x1, y1]) => x > x0 && x < x1 && y > y0 && y < y1)) continue;
    const len = (0.02 + R() * 0.035) * h * (w > 800 ? 1 : 1.6);
    const sw = Math.max(2, w * (0.0022 + R() * 0.0016));
    s += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - Math.sin(a) * len).toFixed(1)}" y2="${(y + Math.cos(a) * len).toFixed(1)}" stroke="#ffffff" stroke-width="${sw.toFixed(1)}" stroke-linecap="round" opacity="${(0.35 + R() * 0.4).toFixed(2)}"/>`;
  }
  for (let i = 0; i < drops; i++) {
    const x = R() * w, y = R() * h;
    if (skip.some(([x0, y0, x1, y1]) => x > x0 && x < x1 && y > y0 && y < y1)) continue;
    s += teardrop(x, y, w * (0.008 + R() * 0.012), R() < 0.5 ? '#ffffff' : RC.drop, 0.55 + R() * 0.35);
  }
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#${g})"/>${s}`;
}

function teardrop(cx, cy, r, fill, opacity = 1) {
  return `<path d="M${cx} ${cy - r * 1.7} C${cx + r * 0.35} ${cy - r * 0.9} ${cx + r} ${cy - r * 0.35} ${cx + r} ${cy + r * 0.25} A${r} ${r} 0 0 1 ${cx - r} ${cy + r * 0.25} C${cx - r} ${cy - r * 0.35} ${cx - r * 0.35} ${cy - r * 0.9} ${cx} ${cy - r * 1.7}Z" fill="${fill}" opacity="${opacity}"/>`;
}

// glossy water drop sitting on glass / paper
function waterDrop(cx, cy, r, { stretch = 1.12 } = {}) {
  const rx = r, ry = r * stretch;
  return `<g>
    <ellipse cx="${cx + r * 0.12}" cy="${cy + r * 0.2}" rx="${rx}" ry="${ry}" fill="#55645e" opacity=".16"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffffff" opacity=".28"/>
    <path d="M${cx - rx * 0.78} ${cy + ry * 0.35} A${rx * 0.92} ${ry * 0.92} 0 0 0 ${cx + rx * 0.8} ${cy + ry * 0.3}" fill="none" stroke="#6f817a" stroke-width="${r * 0.12}" stroke-linecap="round" opacity=".35"/>
    <ellipse cx="${cx - rx * 0.32}" cy="${cy - ry * 0.4}" rx="${rx * 0.26}" ry="${ry * 0.17}" transform="rotate(-35 ${cx - rx * 0.32} ${cy - ry * 0.4})" fill="#ffffff" opacity=".95"/>
    <circle cx="${cx + rx * 0.42}" cy="${cy + ry * 0.42}" r="${r * 0.08}" fill="#ffffff" opacity=".8"/>
  </g>`;
}

// knitted stripe tape, after the skirt in the painting
function knitTape(cx, cy, w, h, rot, { seed = 2, opacity = 0.96 } = {}) {
  const R = rng(seed);
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const teeth = 7;
  let d = `M${x0} ${y0}L${x0 + w} ${y0}`;
  for (let i = 1; i <= teeth; i++) d += `L${x0 + w + (i % 2 ? -h * 0.05 : h * 0.02)} ${y0 + (h * i) / teeth}`;
  d += `L${x0} ${y0 + h}`;
  for (let i = teeth - 1; i >= 0; i--) d += `L${x0 + (i % 2 ? h * 0.05 : -h * 0.02)} ${y0 + (h * i) / teeth}`;
  d += 'Z';
  const cid = L.id('kt');
  const band = (fy, fh, c) => `<rect x="${x0 - h}" y="${y0 + fy * h}" width="${w + 2 * h}" height="${fh * h}" fill="${c}"/>`;
  const zig = (fy, amp, c) => {
    let p = `M${x0 - h} ${y0 + fy * h}`;
    const step = h * 0.09;
    for (let x = x0 - h, k = 0; x < x0 + w + h; x += step, k++) p += `L${x + step} ${y0 + (fy + (k % 2 ? -amp : amp)) * h}`;
    return `<path d="${p}" fill="none" stroke="${c}" stroke-width="${h * 0.06}" stroke-linejoin="round"/>`;
  };
  const dots = (fy, r, c, gap) => {
    let s = '';
    for (let x = x0 - h + R() * gap; x < x0 + w + h; x += gap) s += `<circle cx="${x.toFixed(1)}" cy="${y0 + fy * h}" r="${r * h}" fill="${c}"/>`;
    return s;
  };
  const rows = band(0.08, 0.08, RC.orange) + zig(0.28, 0.07, RC.pink) + band(0.43, 0.06, RC.blue) + dots(0.6, 0.05, RC.green, h * 0.16) +
    band(0.74, 0.07, RC.mustard) + dots(0.9, 0.035, RC.warmGrey, h * 0.12);
  return `<g transform="rotate(${rot} ${cx} ${cy})" opacity="${opacity}">
    <clipPath id="${cid}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="#3a3a30" opacity=".12" transform="translate(${h * 0.05} ${h * 0.08})"/>
    <path d="${d}" fill="${RC.cream}"/>
    <g clip-path="url(#${cid})">${rows}<rect x="${x0}" y="${y0}" width="${w}" height="${h * 0.16}" fill="#fff" opacity=".2"/></g>
  </g>`;
}

// little umbrella doodle (canopy + J handle)
function umbrella(cx, cy, s, { fill = '#ffffff', line = RC.line, rot = 0 } = {}) {
  const r = s / 2, sw = s * 0.06;
  const ribs = [-0.5, 0, 0.5].map((k) => `<path d="M${cx} ${cy - r * 0.55} Q${cx + k * r * 0.5} ${cy - r * 0.1} ${cx + k * r} ${cy + r * 0.08}" fill="none" stroke="${line}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>`).join('');
  const edge = `M${cx - r} ${cy + r * 0.08} Q${cx - r * 0.75} ${cy - r * 0.1} ${cx - r * 0.5} ${cy + r * 0.08} Q${cx - r * 0.25} ${cy - r * 0.1} ${cx} ${cy + r * 0.08} Q${cx + r * 0.25} ${cy - r * 0.1} ${cx + r * 0.5} ${cy + r * 0.08} Q${cx + r * 0.75} ${cy - r * 0.1} ${cx + r} ${cy + r * 0.08}`;
  return `<g transform="rotate(${rot} ${cx} ${cy})" stroke-linejoin="round">
    <path d="M${cx - r} ${cy + r * 0.08} A${r} ${r * 0.85} 0 0 1 ${cx + r} ${cy + r * 0.08} ${edge.replace(/^M[^Q]*/, '').replace(/Q/g, 'Q')}" fill="${fill}"/>
    <path d="M${cx - r} ${cy + r * 0.08} A${r} ${r * 0.85} 0 0 1 ${cx + r} ${cy + r * 0.08}" fill="none" stroke="${line}" stroke-width="${sw}"/>
    <path d="${edge}" fill="none" stroke="${line}" stroke-width="${sw}" stroke-linecap="round"/>
    ${ribs}
    <path d="M${cx} ${cy + r * 0.05} L${cx} ${cy + r * 0.75} Q${cx} ${cy + r * 0.95} ${cx - r * 0.17} ${cy + r * 0.95} Q${cx - r * 0.32} ${cy + r * 0.95} ${cx - r * 0.32} ${cy + r * 0.8}" fill="none" stroke="${line}" stroke-width="${sw}" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy - r * 0.85}" x2="${cx}" y2="${cy - r * 1.02}" stroke="${line}" stroke-width="${sw}" stroke-linecap="round"/>
  </g>`;
}

// zebra crossing bars
function crosswalk(x, y, w, h, { bars = 6, color = '#ffffff', opacity = 0.85, rot = 0 } = {}) {
  const bw = w / (bars * 2 - 1);
  let s = '';
  for (let i = 0; i < bars; i++) s += `<rect x="${x + i * 2 * bw}" y="${y}" width="${bw}" height="${h}" rx="${bw * 0.08}" fill="${color}" opacity="${opacity}"/>`;
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">${s}</g>`;
}

// the whole painting as a white-bordered print with a soft shadow
function printCard(file, cx, cy, w, rot, { border = 0.035, crop = null } = {}) {
  const [iw, ih] = L.ART_SIZE[file];
  const [sx, sy, sw, sh] = crop || [0, 0, iw, ih];
  const b = w * border;
  const pw = w - 2 * b, ph = (pw * sh) / sw;
  const h = ph + 2 * b;
  const x = cx - w / 2, y = cy - h / 2;
  const sc = pw / sw;
  const cid = L.id('pc');
  return {
    h,
    svg: `<g transform="rotate(${rot} ${cx} ${cy})">
      <rect x="${x + w * 0.012}" y="${y + w * 0.028}" width="${w}" height="${h}" rx="${w * 0.012}" fill="#2f3a33" opacity=".22" filter="url(#softsh)"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.012}" fill="#fbfaf6"/>
      <clipPath id="${cid}"><rect x="${x + b}" y="${y + b}" width="${pw}" height="${ph}"/></clipPath>
      <image href="${L.artUrl(file)}" x="${x + b - sx * sc}" y="${y + b - sy * sc}" width="${iw * sc}" height="${ih * sc}" clip-path="url(#${cid})" preserveAspectRatio="none"/>
    </g>`,
  };
}

const SOFT_SHADOW = `<filter id="softsh" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter>`;

module.exports = { RC, rainBg, teardrop, waterDrop, knitTape, umbrella, crosswalk, printCard, SOFT_SHADOW };
