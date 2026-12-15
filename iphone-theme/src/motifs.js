// Phone-specific motifs: sky, clouds, hanging stars, moon + orbit, photo strip, doodles, ribbon, locket
const L = require('./lib');
const { C } = L;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function skyGradient(w, h, stops) {
  const gid = L.id('sky');
  const st = stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('');
  return `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">${st}</linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#${gid})"/>`;
}

// scattered twinkles (filled 4-point sparkles + tiny dots)
function twinkles(seed, n, x0, y0, x1, y1, { color = '#ffffff', rmin = 5, rmax = 15, dots = true, opacity = [0.55, 0.95] } = {}) {
  const R = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0);
    const o = opacity[0] + R() * (opacity[1] - opacity[0]);
    if (dots && R() < 0.45) s += `<circle cx="${x}" cy="${y}" r="${rmin * 0.5 + R() * rmin * 0.5}" fill="${color}" opacity="${o}"/>`;
    else s += `<g opacity="${o}">${L.sparkle(x, y, rmin + R() * (rmax - rmin), color, 1, true)}</g>`;
  }
  return s;
}

// puffy flat cloud with a soft shade underneath
function cloud(cx, cy, w, { fill = '#ffffff', shade = '#d9e6f4', flip = false } = {}) {
  const f = flip ? -1 : 1;
  const bumps = [[-0.3, 0.02, 0.17], [-0.12, -0.08, 0.24], [0.1, -0.04, 0.21], [0.29, 0.04, 0.15]];
  const shape = (dy, col) => {
    let s = `<rect x="${cx - w * 0.45}" y="${cy + dy}" width="${w * 0.9}" height="${w * 0.17}" rx="${w * 0.085}" fill="${col}"/>`;
    for (const [bx, by, br] of bumps) s += `<circle cx="${cx + f * bx * w}" cy="${cy + by * w + dy}" r="${br * w}" fill="${col}"/>`;
    return s;
  };
  return `<g>${shape(w * 0.045, shade)}${shape(0, fill)}</g>`;
}

// a bank of clouds across the bottom (back layer + front layer)
function cloudBank(w, h, yTop, { back = '#e3e9f7', backShade = '#d0d9ee', front = '#fdf7fb', frontShade = '#e6e3f3', seed = 3 } = {}) {
  const R = rng(seed);
  const layer = (y, col, shade, step, rmin, rmax, off) => {
    let s = '', sh = '';
    for (let x = -off; x < w + rmax; x += step) {
      const r = rmin + R() * (rmax - rmin), yy = y + (R() - 0.5) * 50;
      sh += `<circle cx="${x}" cy="${yy + r * 0.12}" r="${r}" fill="${shade}"/>`;
      s += `<circle cx="${x}" cy="${yy}" r="${r}" fill="${col}"/>`;
    }
    return sh + s + `<rect x="0" y="${y + 40}" width="${w}" height="${h - y}" fill="${col}"/>`;
  };
  return layer(yTop, back, backShade, 210, 130, 190, 40) + layer(yTop + 170, front, frontShade, 250, 150, 220, 120);
}

// star hanging from the top edge on a beaded string
function hangingStar(x, y, R, rot = 0, { color = '#c9b8e0' } = {}) {
  return `<line x1="${x}" y1="-10" x2="${x}" y2="${y - R * 0.95}" stroke="${color}" stroke-width="${Math.max(2, R * 0.05)}" stroke-linecap="round" stroke-dasharray="0.1 ${R * 0.2}"/>
    <line x1="${x}" y1="-10" x2="${x}" y2="${y - R * 0.95}" stroke="${color}" stroke-width="${Math.max(1, R * 0.02)}" opacity=".6"/>
    <circle cx="${x}" cy="${y - R * 1.02}" r="${R * 0.09}" fill="#fff" stroke="${color}" stroke-width="2"/>
    ${L.goldStar(x, y, R, rot)}`;
}

function glow(cx, cy, r, color = '#ffffff', o = 0.75) {
  const gid = L.id('glow');
  return `<defs><radialGradient id="${gid}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset=".55" stop-color="${color}" stop-opacity="${o * 0.45}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gid})"/>`;
}

// character "moon": sticker circle with a tilted dotted orbit passing behind and in front
function moonWithOrbit(key, cx, cy, r, { rx = r * 1.42, ry = r * 0.3, tilt = -12, ring = 0.075, orbitColor = '#ffffff', zoom = 1, focus = null, starAt = 0.62 } = {}) {
  const pid = L.id('orb');
  const orbit = (extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${orbitColor}" stroke-width="${r * 0.022}" stroke-linecap="round" stroke-dasharray="${r * 0.001} ${r * 0.06}" ${extra}/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${orbitColor}" stroke-width="${r * 0.006}" opacity=".8" ${extra}/>`;
  // a point on the front half of the orbit for a star
  const a = starAt * Math.PI;
  const sx = cx + rx * Math.cos(a), sy = cy + ry * Math.sin(a);
  const b = 1.92 * Math.PI;
  const bx = cx + rx * Math.cos(b), by = cy + ry * Math.sin(b);
  return `<g transform="rotate(${tilt} ${cx} ${cy})">${orbit()}</g>
    ${glow(cx, cy, r * 1.55, '#ffffff', 0.8)}
    ${L.sticker(cx, cy, r, (x, y, rr) => L.artCircle(key, x, y, rr, { zoom, focus }), { ring })}
    <clipPath id="${pid}"><rect x="${cx - rx - 50}" y="${cy}" width="${rx * 2 + 100}" height="${ry + 50}"/></clipPath>
    <g transform="rotate(${tilt} ${cx} ${cy})"><g clip-path="url(#${pid})">${orbit()}</g>
      ${L.goldStar(sx, sy, r * 0.13, 10)}
      ${L.bead(bx, by, r * 0.055, '#f1b3cf')}
    </g>`;
}

// purikura-style doodles drawn on top of photos
function doodle(type, x, y, s, color = '#ffffff', sw = null) {
  const w = sw || Math.max(3, s * 0.09);
  const st = `fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  if (type === 'heart') {
    const h = s / 2;
    return `<path d="M${x} ${y + h * 0.8} C${x - h * 1.2} ${y} ${x - h * 0.9} ${y - h * 0.95} ${x} ${y - h * 0.35} C${x + h * 0.9} ${y - h * 0.95} ${x + h * 1.2} ${y} ${x} ${y + h * 0.8}Z" ${st}/>`;
  }
  if (type === 'star') {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? s * 0.22 : s * 0.5;
      d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)) + ' ' + (y + rr * Math.sin(a));
    }
    return `<path d="${d}Z" ${st}/>`;
  }
  if (type === 'spark') return `<g>${L.sparkle(x, y, s / 2, color, w)}</g>`;
  if (type === 'plus') return `<path d="M${x - s / 2} ${y}H${x + s / 2}M${x} ${y - s / 2}V${y + s / 2}" ${st}/>`;
  if (type === 'wave') {
    let d = `M${x} ${y}`;
    for (let i = 1; i <= 4; i++) d += ` q${s * 0.125} ${i % 2 ? -s * 0.18 : s * 0.18} ${s * 0.25} 0`;
    return `<path d="${d}" ${st}/>`;
  }
  if (type === 'dots') return [0, 1, 2].map((i) => `<circle cx="${x + i * s * 0.4}" cy="${y}" r="${w * 0.7}" fill="${color}"/>`).join('');
  return '';
}

// vertical photo-booth strip
function photoStrip(cx, top, w, items, rot, { bg = '#ece3f5', dot = '#ffffff', footer = 150 } = {}) {
  const pad = w * 0.075, gap = w * 0.055;
  const pw = w - pad * 2, ph = pw * 0.88;
  const h = pad + items.length * ph + (items.length - 1) * gap + footer;
  const x = cx - w / 2;
  const pid = L.id('stp');
  let photos = '';
  items.forEach(({ key, focus, zoom, doodles = [] }, i) => {
    const py = top + pad + i * (ph + gap);
    photos += `<rect x="${x + pad - 8}" y="${py - 8}" width="${pw + 16}" height="${ph + 16}" rx="22" fill="#fff"/>`;
    photos += L.artImage(key, x + pad, py, pw, ph, { focus, zoom, rx: 16 });
    photos += doodles.map(([t, dx, dy, s, col]) => doodle(t, x + pad + dx * pw, py + dy * ph, s, col)).join('');
  });
  const fy = top + h - footer / 2 - 6;
  const foot = [['heart', -0.22], ['star', 0], ['heart', 0.22]].map(([t, dx], k) =>
    doodle(t, cx + dx * w, fy, footer * 0.36, k === 1 ? '#e2c56a' : '#d98fb6', footer * 0.045)).join('');
  return `<g transform="rotate(${rot} ${cx} ${top + h / 2})">
    <rect x="${x + w * 0.03}" y="${top + w * 0.04}" width="${w}" height="${h}" rx="14" fill="#7a6170" opacity=".16"/>
    <defs><pattern id="${pid}" width="${w * 0.14}" height="${w * 0.14}" patternUnits="userSpaceOnUse"><circle cx="${w * 0.035}" cy="${w * 0.035}" r="${w * 0.016}" fill="${dot}"/><circle cx="${w * 0.105}" cy="${w * 0.105}" r="${w * 0.016}" fill="${dot}"/></pattern></defs>
    <rect x="${x}" y="${top}" width="${w}" height="${h}" rx="14" fill="${bg}"/>
    <rect x="${x}" y="${top}" width="${w}" height="${h}" rx="14" fill="url(#${pid})"/>
    ${photos}${foot}
  </g>`;
}

// pink ribbon bow
function bow(cx, cy, w, { fill = '#f2bcd6', deep = '#e39cbf', line = '#c46f9e', tail = 1 } = {}) {
  const sw = w * 0.018;
  const loop = (f) => `<path d="M${cx} ${cy} C${cx + f * w * 0.12} ${cy - w * 0.36} ${cx + f * w * 0.56} ${cy - w * 0.34} ${cx + f * w * 0.5} ${cy - w * 0.02}
      C${cx + f * w * 0.55} ${cy + w * 0.28} ${cx + f * w * 0.16} ${cy + w * 0.2} ${cx} ${cy}Z" fill="${fill}" stroke="${line}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M${cx + f * w * 0.06} ${cy - w * 0.03} C${cx + f * w * 0.18} ${cy - w * 0.2} ${cx + f * w * 0.36} ${cy - w * 0.2} ${cx + f * w * 0.4} ${cy - w * 0.05}" fill="none" stroke="${deep}" stroke-width="${sw * 1.2}" stroke-linecap="round"/>
    <ellipse cx="${cx + f * w * 0.3}" cy="${cy - w * 0.17}" rx="${w * 0.07}" ry="${w * 0.03}" fill="#fff" opacity=".7" transform="rotate(${-f * 20} ${cx + f * w * 0.3} ${cy - w * 0.17})"/>`;
  const tl = (f) => `<path d="M${cx + f * w * 0.02} ${cy + w * 0.04} C${cx + f * w * 0.12} ${cy + w * 0.25} ${cx + f * w * 0.2} ${cy + w * 0.45} ${cx + f * w * 0.3} ${cy + w * 0.62}
      L${cx + f * w * 0.2} ${cy + w * 0.6} L${cx + f * w * 0.17} ${cy + w * 0.7} C${cx + f * w * 0.08} ${cy + w * 0.5} ${cx - f * w * 0.02} ${cy + w * 0.3} ${cx - f * w * 0.06} ${cy + w * 0.06}Z"
      fill="${deep}" stroke="${line}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  return `<g><g transform="translate(0 ${cy}) scale(1 ${tail}) translate(0 ${-cy})">${tl(-1)}${tl(1)}</g>${loop(-1)}${loop(1)}
    <rect x="${cx - w * 0.085}" y="${cy - w * 0.1}" width="${w * 0.17}" height="${w * 0.2}" rx="${w * 0.06}" fill="${fill}" stroke="${line}" stroke-width="${sw}"/>
    <path d="M${cx - w * 0.04} ${cy - w * 0.06}V${cy + w * 0.06}" stroke="${deep}" stroke-width="${sw}" stroke-linecap="round"/></g>`;
}

// oval locket: blue scallop lace + white mat + pearl trim + artwork
function locket(key, cx, cy, rx, ry, { focus = null, zoom = 1, lace = C.scallop, mat = '#fff' } = {}) {
  const pid = L.id('lk');
  const ix = rx * 0.86, iy = ry * 0.88;
  let pearls = '';
  const n = Math.round((Math.PI * (ix + iy)) / (rx * 0.075));
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n;
    const px = cx + (ix + rx * 0.005) * Math.cos(a), py = cy + (iy + rx * 0.005) * Math.sin(a);
    pearls += `<circle cx="${px + 1.5}" cy="${py + 2.5}" r="${rx * 0.026}" fill="#b9a5b3" opacity=".35"/><circle cx="${px}" cy="${py}" r="${rx * 0.026}" fill="#fffaf6"/><circle cx="${px - rx * 0.008}" cy="${py - rx * 0.009}" r="${rx * 0.008}" fill="#fff"/>`;
  }
  return `<ellipse cx="${cx + rx * 0.05}" cy="${cy + ry * 0.06}" rx="${rx * 1.06}" ry="${ry * 1.05}" fill="#7a6170" opacity=".12"/>
    ${L.scallopOval(cx, cy, rx, ry, { bump: rx * 0.065, fill: lace })}
    <ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.93}" ry="${ry * 0.945}" fill="${mat}"/>
    <clipPath id="${pid}"><ellipse cx="${cx}" cy="${cy}" rx="${ix * 0.97}" ry="${iy * 0.975}"/></clipPath>
    <g clip-path="url(#${pid})">${L.artImage(key, cx - ix, cy - iy, ix * 2, iy * 2, { focus, zoom })}</g>
    ${pearls}`;
}

module.exports = { rng, skyGradient, twinkles, cloud, cloudBank, hangingStar, glow, moonWithOrbit, doodle, photoStrip, bow, locket };
