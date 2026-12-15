const L = require('./lib');
const { C } = L;
const W = 1320, H = 2868;

function dotBg(w, h, { spacing = 48, r = 4.5, color = C.bgDot, base = C.bg } = {}) {
  const pid = L.id('bgd');
  return `<defs>${L.dotPattern(pid, { spacing, r, color })}</defs>
    <rect width="${w}" height="${h}" fill="${base}"/><rect width="${w}" height="${h}" fill="url(#${pid})"/>`;
}

function purplePanel(x, y, w, h, rot) {
  const pid = L.id('pp');
  return `<defs>${L.dotPattern(pid, { spacing: 56, r: 7, color: '#ffffff' })}</defs>
    <g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="70" fill="${C.panel}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="70" fill="url(#${pid})" opacity=".55"/></g>`;
}

function ginghamPanel(x, y, w, h, rx = 60, size = 90) {
  const pid = L.id('gp');
  return `<defs>${L.ginghamPattern(pid, { size, line: C.ginghamLine })}</defs>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${pid})" stroke="${C.mauve}" stroke-width="5"/>`;
}

function titleCard(x, y, w, h, rot, { top = "Mika's", main = 'NOTEBOOK', sub = 'ideas * diary * study * money', foot = '' } = {}) {
  const cx = x + w / 2;
  const ms = Math.min(w / (main.length * 0.62), h * 0.36);
  return `${L.paperCard(x, y, w, h, rot, { seed: 7 })}
    <g transform="rotate(${rot} ${cx} ${y + h / 2})">
      ${L.outlinedText(top, cx, y + h * 0.24, ms * 0.5, { sw: ms * 0.03 })}
      ${L.outlinedText(main, cx, y + h * 0.58, ms, { sw: ms * 0.045 })}
      <text x="${cx}" y="${y + h * 0.78}" text-anchor="middle" font-family="FreeMono" font-size="${ms * 0.26}" fill="#c3a3b8" letter-spacing="${ms * 0.02}">${sub}</text>
      ${foot ? `<text x="${cx}" y="${y + h * 0.9}" text-anchor="middle" font-family="FreeMonoBold" font-size="${ms * 0.2}" fill="${C.mauveDeep}">${foot}</text>` : ''}
    </g>
    ${L.tape(x + w * 0.2, y + h * 0.02, w * 0.26, h * 0.1, -4, '#e6b9cf', true)}
    ${L.tape(x + w * 0.83, y + h * 0.05, w * 0.24, h * 0.1, 5, '#cdbfe6', false)}`;
}

function scatter(items) {
  return items.map(([t, x, y, s, r]) =>
    t === 's' ? L.goldStar(x, y, s, r || 0)
      : t === 'k' ? L.sparkle(x, y, s, '#c3b3e3')
        : t === 'h' ? L.heart(x, y, s)
          : t === 'b' ? L.bead(x, y, s, r) : '').join('');
}

// ---------------- LOCK: cover collage ----------------
function lockCover() {
  const body = dotBg(W, H) +
    L.washiStripe(330, 190, 900, 70, 0) + L.goldStar(1220, 225, 62, 6) +
    scatter([['k', 140, 560, 38], ['k', 1190, 760, 30], ['h', 1150, 430, 40]]) +
    purplePanel(30, 1010, 620, 760, -9) +
    L.scallopRect(150, 1290, 1020, 900, { bump: 62 }) +
    L.polaroid('yellow', 360, 1270, 470, -7, { tapeColor: '#e6b9cf', tapeRot: -6, focus: [400, 520] }) +
    L.polaroid('street', 1010, 1220, 430, 5, { tapeColor: '#bcd6ec', tapeRot: 3, focus: [420, 430], zoom: 1 }) +
    L.sticker(680, 1210, 118, (cx, cy, r) => L.artCircle('brown', cx, cy, r)) +
    titleCard(180, 1600, 960, 470, -2) +
    L.pill(660, 2190, 420, 104, 'OPEN&#160;&#160;&gt;&gt;') +
    L.sticker(1150, 2090, 120, (cx, cy, r) => L.artCircle('red', cx, cy, r)) +
    L.polaroid('beanie', 300, 2450, 450, -3, { tapeColor: '#c9e6d3', tapeRot: 4, focus: [360, 430] }) +
    L.sticker(690, 2440, 150, (cx, cy, r) => L.artCircle('stars', cx, cy, r)) +
    ginghamPanel(820, 2340, 470, 450) +
    L.sticker(1030, 2610, 125, (cx, cy, r) => L.artCircle('pink', cx, cy, r)) +
    L.heart(1150, 2420, 50) +
    L.sticker(640, 2700, 85, (cx, cy, r) => L.artCircle('yellow', cx, cy, r)) +
    scatter([
      ['s', 100, 1640, 70, -6], ['s', 190, 1730, 36, 10], ['s', 1240, 1700, 64, 8], ['s', 640, 2085, 42, 14],
      ['s', 760, 2810, 46, -10], ['s', 70, 2800, 40, 0], ['k', 1250, 1950, 44], ['k', 110, 2140, 34], ['k', 930, 1160, 30],
      ['b', 770, 2660, 26, '#f1b3cf'], ['b', 815, 2700, 30, '#f3e09c'], ['b', 860, 2650, 24, '#c9b6ea'], ['b', 520, 2790, 26, '#b6e0c6'], ['b', 560, 2820, 22, '#f1b3cf'],
    ]);
  return L.svgDoc(W, H, body);
}

// ---------------- LOCK: note mood (page-3 look) ----------------
function lockMood() {
  const body = dotBg(W, H) +
    L.washiStripe(60, 190, 1200, 62, 0) +
    scatter([['k', 1170, 620, 36], ['h', 160, 700, 40]]) +
    L.scallopRect(150, 1080, 760, 1000, { bump: 46, dashed: false }) +
    L.polaroid('pink', 530, 1580, 680, -4, { caption: 'note mood', tapeOn: false, photoH: 760, focus: [400, 560] }) +
    L.heart(810, 1130, 64) +
    L.scallopOval(1080, 1220, 200, 260, { bump: 24 }) +
    `<ellipse cx="1080" cy="1220" rx="180" ry="240" fill="#fff"/>` +
    `<clipPath id="ov"><ellipse cx="1080" cy="1220" rx="160" ry="220"/></clipPath><g clip-path="url(#ov)">${L.artImage('brown', 900, 1000, 360, 440, { focus: [330, 230] })}</g>` +
    L.outlinedText('01', 1040, 1830, 230, { sw: 12 }) +
    L.outlinedText('NOTE', 120, 2350, 190, { anchor: 'start', sw: 10 }) +
    `<text x="130" y="2440" font-family="IPAGothic" font-size="58" fill="${C.mauveDeep}">ノート</text>` +
    `<text x="130" y="2510" font-family="FreeMono" font-size="38" fill="#b4a9b2" letter-spacing="3">my phone, my mood</text>` +
    L.sticker(1080, 2420, 150, (cx, cy, r) => L.artCircle('skull', cx, cy, r)) +
    scatter([
      ['s', 170, 1080, 74, -8], ['s', 255, 1030, 40, 10], ['s', 860, 2050, 66, 6], ['s', 1240, 1010, 46, 12], ['s', 1170, 960, 28, 0],
      ['k', 1160, 1600, 40], ['k', 990, 2620, 30], ['s', 1210, 2300, 44, -6],
      ['b', 300, 2700, 26, '#f1b3cf'], ['b', 345, 2730, 30, '#f3e09c'], ['b', 395, 2700, 24, '#c9b6ea'],
    ]);
  return L.svgDoc(W, H, body);
}

// ---------------- HOME: notebook tabs ----------------
function homeNotebook() {
  let tabs = '';
  const ty0 = 420, th = 300, gap = 22;
  C.sec.forEach((s, i) => {
    const y = ty0 + i * (th + gap);
    tabs += `<rect x="1252" y="${y}" width="140" height="${th}" rx="28" fill="${s.bg}" stroke="${s.line}" stroke-width="4"/>
      <text transform="translate(1290 ${y + th / 2}) rotate(90)" text-anchor="middle" font-family="FreeMonoBold" font-size="34" fill="${C.plum}" letter-spacing="2">${s.name}</text>`;
  });
  // bottom gingham band with scalloped top edge
  const gy = 2470;
  const pid = L.id('gb');
  let scal = '';
  for (let x = 0; x <= W + 60; x += 84) scal += `<circle cx="${x}" cy="${gy}" r="46" fill="${C.scallop}"/>`;
  for (let x = 0; x <= W + 60; x += 84) scal += `<circle cx="${x}" cy="${gy + 8}" r="12" fill="#fff" opacity=".9"/>`;
  const body = dotBg(W, H) + tabs +
    `<rect x="1252" y="262" width="140" height="136" rx="28" fill="${C.mauve}" stroke="${C.mauveDeep}" stroke-width="4"/>` + L.goldStar(1298, 330, 38, -6) +
    `<defs>${L.ginghamPattern(pid, { size: 96, line: C.ginghamLine })}</defs>` +
    `<rect x="-10" y="${gy - 10}" width="${W + 20}" height="${H - gy + 20}" fill="${C.scallop}"/>` + scal +
    `<rect x="0" y="${gy + 40}" width="${W}" height="${H - gy}" fill="url(#${pid})"/>` +
    `<path d="M0 ${gy + 40}H${W}" stroke="${C.scallopLine}" stroke-width="5" stroke-dasharray="14 16" opacity=".7"/>` +
    L.washiStripe(-20, 150, 1200, 54, 0) +
    scatter([
      ['s', 60, 420, 40, -8], ['k', 50, 900, 28], ['h', 52, 1350, 30], ['s', 56, 1830, 36, 10], ['k', 46, 2250, 26],
      ['s', 1180, 2420, 56, 8], ['s', 1240, 2470, 28, 0], ['k', 140, 2400, 30],
    ]);
  return L.svgDoc(W, H, body);
}

// ---------------- HOME: soft gingham ----------------
function homeGingham() {
  const pid = L.id('hg');
  const body = `<defs>${L.ginghamPattern(pid, { size: 132, a: '#f6e4ec', b: '#f0d4e2', base: '#fdf6f9' })}</defs>
    <rect width="${W}" height="${H}" fill="url(#${pid})"/>` +
    L.washiStripe(80, 150, 1160, 60, -1.5) + L.goldStar(1230, 170, 56, 8) + L.goldStar(1170, 245, 26, -6) +
    scatter([
      ['k', 70, 700, 34], ['h', 1260, 1100, 40], ['s', 60, 1500, 44, -6], ['k', 1260, 1900, 30], ['h', 70, 2250, 34],
      ['s', 1240, 2400, 50, 10],
      ['b', 560, 2440, 22, '#f1b3cf'], ['b', 600, 2468, 26, '#f3e09c'], ['b', 645, 2440, 20, '#c9b6ea'], ['b', 690, 2462, 24, '#b6e0c6'], ['b', 735, 2440, 21, '#bcd6ec'],
    ]);
  return L.svgDoc(W, H, body);
}

// ---------------- HOME: blue polka (scallop sky) ----------------
function homePolka() {
  const pid = L.id('hp');
  let top = '', bot = '';
  for (let x = 0; x <= W + 60; x += 92) { top += `<circle cx="${x}" cy="0" r="58" fill="#fff"/>`; bot += `<circle cx="${x}" cy="${H}" r="58" fill="#fff"/>`; }
  const body = `<defs><pattern id="${pid}" width="150" height="150" patternUnits="userSpaceOnUse">
      <circle cx="37" cy="37" r="17" fill="#fff" opacity=".8"/><circle cx="112" cy="112" r="17" fill="#fff" opacity=".8"/></pattern></defs>
    <rect width="${W}" height="${H}" fill="${C.scallop}"/><rect width="${W}" height="${H}" fill="url(#${pid})"/>
    <rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#fff" stroke-width="0"/>` + top + bot +
    `<rect x="60" y="80" width="${W - 120}" height="${H - 160}" rx="80" fill="none" stroke="${C.scallopLine}" stroke-width="6" stroke-dasharray="18 22" opacity=".6"/>` +
    scatter([
      ['s', 1200, 210, 56, 8], ['s', 1130, 280, 26, -6], ['k', 120, 640, 36], ['h', 1230, 1150, 40],
      ['s', 90, 1600, 46, -8], ['k', 1240, 2000, 30], ['s', 110, 2600, 56, 6], ['s', 190, 2660, 26, 0],
    ]);
  return L.svgDoc(W, H, body);
}

module.exports = { W, H, lockCover, lockMood, homeNotebook, homeGingham, homePolka, dotBg, titleCard, ginghamPanel, purplePanel, scatter };
