const L = require('./lib');
const Wl = require('./walls');
const { C } = L;
const S = [510, 510], M = [1092, 510], LG = [1092, 1146];

function dot(w, h, base = C.bg, color = C.bgDot, spacing = 34, r = 3.5) { return Wl.dotBg(w, h, { base, color, spacing, r }); }

const widgets = {
  // small
  s_polaroid_pink: [S, () => {
    const [w, h] = S;
    return dot(w, h, C.sec[0].bg, '#ffffff', 34, 4) +
      L.polaroid('pink', w / 2, h / 2 + 8, 300, -5, { caption: 'note mood', tapeColor: '#cdbfe6', focus: [400, 560] }) +
      L.goldStar(400, 88, 46, -8) + L.goldStar(450, 140, 22, 10) + L.heart(108, 420, 40);
  }],
  s_polaroid_skull: [S, () => {
    const [w, h] = S;
    return dot(w, h, C.sec[1].bg, '#ffffff', 34, 4) +
      L.polaroid('skull', w / 2, h / 2 + 8, 300, 4, { caption: 'good day', tapeColor: '#e6b9cf', focus: [380, 470] }) +
      L.goldStar(100, 96, 44, 6) + L.sparkle(430, 400, 28, '#b9a3dc');
  }],
  s_sticker_stars: [S, () => {
    const [w, h] = S;
    return L.scallopRect(-40, -40, w + 80, h + 80, { bump: 34, dashed: false }) +
      L.sticker(w / 2, h / 2 + 6, 185, (cx, cy, r) => L.artCircle('stars', cx, cy, r)) +
      L.goldStar(410, 92, 50, -8) + L.goldStar(460, 150, 24, 12);
  }],
  s_title: [S, () => {
    const [w, h] = S;
    return dot(w, h) +
      L.paperCard(40, 120, 430, 270, -3, { seed: 4 }) +
      `<g transform="rotate(-3 255 255)">` +
      L.outlinedText("Mika's", 255, 230, 92, { sw: 5 }) +
      `<text x="255" y="300" text-anchor="middle" font-family="FreeMono" font-size="27" fill="#c3a3b8" letter-spacing="2">ideas * diary</text>` +
      `<text x="255" y="338" text-anchor="middle" font-family="FreeMono" font-size="27" fill="#c3a3b8" letter-spacing="2">study * money</text></g>` +
      L.tape(130, 128, 150, 40, -6, '#e6b9cf', true) +
      L.goldStar(430, 110, 50, -8) + L.goldStar(470, 170, 24, 12) + L.sparkle(80, 440, 28, '#b9a3dc') + L.heart(430, 440, 36);
  }],
  // medium
  m_title: [M, () => {
    const [w, h] = M;
    return L.scallopRect(-40, -40, w + 80, h + 80, { bump: 40, dashed: false }) +
      Wl.titleCard(130, 70, 830, 370, -2) +
      L.goldStar(980, 90, 56, 8) + L.goldStar(1045, 160, 26, -6) + L.goldStar(90, 420, 44, -8) +
      L.sparkle(1020, 420, 30, '#b9a3dc');
  }],
  m_polaroids: [M, () => {
    const [w, h] = M;
    const pid = L.id('g');
    return `<defs>${L.ginghamPattern(pid, { size: 70, line: C.ginghamLine })}</defs><rect width="${w}" height="${h}" fill="url(#${pid})"/>` +
      L.polaroid('yellow', 210, 265, 290, -6, { tapeColor: '#e6b9cf', focus: [420, 560] }) +
      L.polaroid('brown', 546, 255, 290, 3, { tapeColor: '#bcd6ec', focus: [300, 230] }) +
      L.polaroid('beanie', 880, 265, 290, -3, { tapeColor: '#c9e6d3', focus: [330, 360] }) +
      L.goldStar(1040, 70, 44, 8) + L.goldStar(60, 450, 40, -6) + L.heart(380, 60, 36);
  }],
  m_contents: [M, () => {
    const [w, h] = M;
    let cards = '';
    C.sec.forEach((s, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 40 + col * 344, y = 150 + row * 170, cw = 324, ch = 150;
      cards += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="26" fill="${s.bg}" stroke="${s.line}" stroke-width="3"/>
        ${L.outlinedText(String(i + 1).padStart(2, '0'), x + 62, y + 96, 62, { sw: 3.2 })}
        <text x="${x + 128}" y="${y + 70}" font-family="FreeMonoBold" font-size="34" fill="${C.mauveDeep}">${s.name}</text>
        <text x="${x + 128}" y="${y + 110}" font-family="IPAGothic" font-size="26" fill="#a99aa6">${s.jp}</text>`;
    });
    return dot(w, h) + L.paperCard(40, 22, 430, 104, -1.5, { seed: 2 }) +
      L.outlinedText('CONTENTS', 70, 94, 64, { anchor: 'start', sw: 3.4 }) +
      `<text x="560" y="92" font-family="IPAGothic" font-size="26" fill="${C.mauveDeep}">もくじ ★ my phone</text>` +
      cards + L.goldStar(470, 40, 36, -8) + L.goldStar(505, 80, 18, 10) +
      L.sticker(1000, 70, 58, (cx, cy, r) => L.artCircle('red', cx, cy, r));
  }],
  // large
  l_cover: [LG, () => {
    const [w, h] = LG;
    return dot(w, h) +
      Wl.purplePanel(20, 40, 460, 520, -8) +
      L.washiStripe(560, 50, 470, 40, 0) + L.goldStar(1030, 70, 40, 6) +
      L.scallopRect(110, 330, 870, 650, { bump: 48 }) +
      L.polaroid('yellow', 270, 300, 340, -7, { tapeColor: '#e6b9cf', focus: [400, 540] }) +
      L.polaroid('street', 840, 330, 330, 5, { tapeColor: '#bcd6ec', focus: [420, 430] }) +
      L.sticker(555, 250, 90, (cx, cy, r) => L.artCircle('brown', cx, cy, r)) +
      Wl.titleCard(140, 560, 810, 390, -2) +
      L.pill(546, 1020, 330, 84, 'OPEN&#160;&#160;&gt;&gt;') +
      L.sticker(960, 980, 110, (cx, cy, r) => L.artCircle('red', cx, cy, r)) +
      L.sticker(150, 1020, 90, (cx, cy, r) => L.artCircle('stars', cx, cy, r)) +
      Wl.scatter([['s', 70, 560, 56, -6], ['s', 140, 640, 28, 10], ['s', 1040, 540, 50, 8], ['k', 1040, 760, 32], ['b', 330, 1090, 22, '#f1b3cf'], ['b', 368, 1110, 26, '#f3e09c'], ['b', 408, 1088, 20, '#c9b6ea'], ['s', 720, 1100, 30, 12]]);
  }],
  l_mood: [LG, () => {
    const [w, h] = LG;
    return dot(w, h) +
      L.scallopRect(80, 120, 600, 800, { bump: 38, dashed: false }) +
      L.polaroid('pink', 380, 520, 540, -4, { caption: 'note mood', tapeOn: false, photoH: 600, focus: [400, 560] }) +
      L.heart(620, 150, 52) +
      L.scallopOval(880, 300, 150, 195, { bump: 19 }) +
      `<ellipse cx="880" cy="300" rx="136" ry="180" fill="#fff"/>` +
      `<clipPath id="ovw"><ellipse cx="880" cy="300" rx="120" ry="164"/></clipPath><g clip-path="url(#ovw)">${L.artImage('brown', 760, 136, 240, 328, { focus: [330, 230] })}</g>` +
      L.outlinedText('01', 860, 700, 190, { sw: 10 }) +
      L.outlinedText('NOTE', 80, 1060, 120, { anchor: 'start', sw: 6.5 }) +
      `<text x="440" y="1060" font-family="IPAGothic" font-size="44" fill="${C.mauveDeep}">ノート</text>` +
      Wl.scatter([['s', 100, 120, 60, -8], ['s', 170, 80, 30, 10], ['s', 650, 880, 54, 6], ['s', 1010, 130, 34, 12], ['k', 1000, 520, 34], ['s', 960, 1000, 44, -6], ['k', 640, 1040, 26]]);
  }],
};

module.exports = { widgets };
