// Widgets v2 — no text at all
const L = require('./lib');
const M = require('./motifs');
const W2 = require('./walls2');
const { C } = L;
const S = [510, 510], MD = [1092, 510], LG = [1092, 1146];

function dot(w, h, base, color = '#ffffff', spacing = 34, r = 4) {
  const pid = L.id('wd');
  return `<defs>${L.dotPattern(pid, { spacing, r, color })}</defs><rect width="${w}" height="${h}" fill="${base}"/><rect width="${w}" height="${h}" fill="url(#${pid})"/>`;
}

function polaroidDoodled(key, cx, cy, w, rot, focus, tapeColor) {
  const pad = w * 0.06, pw = w - pad * 2, ph = pw * 1.12, h = ph + pad + w * 0.2;
  const by = cy - h / 2 + pad + ph + w * 0.1;
  return L.polaroid(key, cx, cy, w, rot, { tapeColor, focus }) +
    `<g transform="rotate(${rot} ${cx} ${cy})">${M.doodle('heart', cx - w * 0.12, by, w * 0.08, '#d98fb6', w * 0.012)}${M.doodle('star', cx, by, w * 0.08, '#e2c56a', w * 0.012)}${M.doodle('heart', cx + w * 0.12, by, w * 0.08, '#d98fb6', w * 0.012)}</g>`;
}

function purikuraSheet(x, y, w, h, items, rot) {
  // horizontal or grid photo sheet; items: {key, focus, doodles}
  const cols = items.length > 3 ? 2 : items.length, rows = Math.ceil(items.length / cols);
  const pad = Math.min(w, h) * 0.06, gap = pad * 0.7;
  const pw = (w - pad * 2 - gap * (cols - 1)) / cols, ph = (h - pad * 2 - gap * (rows - 1)) / rows;
  const pid = L.id('ps');
  let s = `<rect x="${x + 10}" y="${y + 14}" width="${w}" height="${h}" rx="16" fill="#7a6170" opacity=".15"/>
    <defs><pattern id="${pid}" width="64" height="64" patternUnits="userSpaceOnUse"><circle cx="16" cy="16" r="7" fill="#fff"/><circle cx="48" cy="48" r="7" fill="#fff"/></pattern></defs>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#ece3f5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="url(#${pid})"/>`;
  items.forEach(({ key, focus, doodles = [] }, i) => {
    const px = x + pad + (i % cols) * (pw + gap), py = y + pad + Math.floor(i / cols) * (ph + gap);
    s += `<rect x="${px - 7}" y="${py - 7}" width="${pw + 14}" height="${ph + 14}" rx="18" fill="#fff"/>` + L.artImage(key, px, py, pw, ph, { focus, rx: 13 });
    s += doodles.map(([t, dx, dy, sz, col]) => M.doodle(t, px + dx * pw, py + dy * ph, sz, col)).join('');
  });
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">${s}</g>`;
}

const widgets = {
  small_moon: [S, () => {
    const [w, h] = S;
    return M.skyGradient(w, h, W2.SKY) + M.twinkles(3, 26, 0, 0, w, h * 0.8, { rmin: 3, rmax: 8 }) +
      M.hangingStar(80, 120, 30, -8) + M.hangingStar(440, 80, 22, 8) +
      M.moonWithOrbit('stars', 255, 250, 150, { tilt: -11, zoom: 0.9, focus: [400, 520], starAt: 0.86 }) +
      M.cloud(80, 430, 200) + M.cloud(430, 450, 230, { flip: true });
  }],
  small_polaroid_pink: [S, () => {
    const [w, h] = S;
    return dot(w, h, C.sec[0].bg) + polaroidDoodled('pink', w / 2, h / 2 + 8, 300, -5, [400, 560], '#cdbfe6') +
      L.goldStar(400, 88, 46, -8) + L.goldStar(450, 140, 22, 10) + L.heart(108, 420, 40);
  }],
  small_polaroid_skull: [S, () => {
    const [w, h] = S;
    return dot(w, h, C.sec[1].bg) + polaroidDoodled('skull', w / 2, h / 2 + 8, 300, 4, [380, 470], '#e6b9cf') +
      L.goldStar(100, 96, 44, 6) + L.sparkle(430, 400, 28, '#b9a3dc');
  }],
  small_sticker_stars: [S, () => {
    const [w, h] = S;
    return L.scallopRect(-40, -40, w + 80, h + 80, { bump: 34, dashed: false }) +
      L.sticker(w / 2, h / 2 + 6, 185, (cx, cy, r) => L.artCircle('stars', cx, cy, r)) +
      L.goldStar(410, 92, 50, -8) + L.goldStar(460, 150, 24, 12);
  }],
  medium_sky: [MD, () => {
    const [w, h] = MD;
    return M.skyGradient(w, h, W2.SKY) + M.twinkles(8, 50, 0, 0, w, h * 0.8, { rmin: 4, rmax: 11 }) +
      M.hangingStar(110, 150, 40, -8) + M.hangingStar(240, 90, 24, 10) + M.hangingStar(960, 130, 36, 8) +
      M.cloud(330, 230, 260) + M.cloud(1010, 300, 230, { flip: true }) +
      M.moonWithOrbit('stars', 640, 250, 170, { tilt: -11, zoom: 0.9, focus: [400, 520], starAt: 0.86 }) +
      M.cloud(120, 470, 300) + M.cloud(470, 500, 340, { flip: true }) + M.cloud(820, 480, 300) + M.cloud(1080, 470, 280, { flip: true }) +
      L.heart(840, 110, 34);
  }],
  medium_purikura: [MD, () => {
    const [w, h] = MD;
    return W2.gingham(w, h, 80) +
      purikuraSheet(110, 55, 870, 380, [
        { key: 'brown', focus: [300, 230], doodles: [['heart', 0.82, 0.22, 40, '#fff'], ['plus', 0.15, 0.82, 20, '#fff']] },
        { key: 'yellow', focus: [420, 560], doodles: [['star', 0.82, 0.8, 44, '#e27fb3'], ['dots', 0.15, 0.15, 26, '#e27fb3']] },
        { key: 'pink', focus: [370, 500], doodles: [['spark', 0.82, 0.2, 44, '#fff'], ['heart', 0.2, 0.82, 36, '#fff']] },
      ], -2) +
      L.washiStripe(80, 40, 260, 44, -18) + L.goldStar(1020, 80, 46, 8) + L.goldStar(1062, 140, 22, -6) + L.heart(70, 440, 38) + L.sparkle(1030, 430, 28, '#b9a3dc');
  }],
  medium_polaroids: [MD, () => {
    const [w, h] = MD;
    const pid = L.id('g');
    return `<defs>${L.ginghamPattern(pid, { size: 70, line: C.ginghamLine })}</defs><rect width="${w}" height="${h}" fill="url(#${pid})"/>` +
      L.polaroid('yellow', 210, 265, 290, -6, { tapeColor: '#e6b9cf', focus: [420, 560] }) +
      L.polaroid('brown', 546, 255, 290, 3, { tapeColor: '#bcd6ec', focus: [300, 230] }) +
      L.polaroid('beanie', 880, 265, 290, -3, { tapeColor: '#c9e6d3', focus: [330, 360] }) +
      L.goldStar(1040, 70, 44, 8) + L.goldStar(60, 450, 40, -6) + L.heart(380, 60, 36);
  }],
  large_locket: [LG, () => {
    const [w, h] = LG;
    return W2.lavDots(w, h) + M.glow(546, 600, 620, '#ffffff', 0.55) +
      M.twinkles(5, 24, 0, 0, w, h, { rmin: 5, rmax: 12, dots: false }) +
      M.locket('beanie', 546, 640, 330, 440, { focus: [380, 560] }) +
      M.bow(546, 165, 300, { tail: 0.42 }) +
      L.heart(150, 560, 56) + L.heart(950, 820, 46) + L.sparkle(960, 420, 34, '#bfaee2') +
      L.goldStar(250, 170, 34, -8) + L.goldStar(850, 170, 34, 8) + L.goldStar(150, 900, 40, 6) +
      W2.pearlGarland(-30, w + 30, 1050, 70, 14);
  }],
  large_purikura: [LG, () => {
    const [w, h] = LG;
    return W2.gingham(w, h, 90) +
      purikuraSheet(110, 120, 870, 900, [
        { key: 'brown', focus: [300, 230], doodles: [['heart', 0.82, 0.2, 54, '#fff'], ['plus', 0.15, 0.85, 26, '#fff']] },
        { key: 'yellow', focus: [420, 560], doodles: [['star', 0.82, 0.82, 56, '#e27fb3'], ['dots', 0.14, 0.14, 32, '#e27fb3']] },
        { key: 'pink', focus: [370, 500], doodles: [['spark', 0.84, 0.2, 56, '#fff'], ['heart', 0.18, 0.84, 46, '#fff']] },
        { key: 'skull', focus: [380, 480], doodles: [['heart', 0.84, 0.82, 50, '#e27fb3'], ['spark', 0.16, 0.18, 46, '#fff']] },
      ], -2) +
      L.washiStripe(60, 90, 360, 56, -16) + L.tape(960, 1030, 220, 58, 24, '#cdbfe6', true) +
      L.goldStar(1000, 110, 56, 8) + L.goldStar(1050, 180, 26, -6) + L.heart(80, 1060, 46) + L.sparkle(1040, 620, 30, '#b9a3dc');
  }],
};

module.exports = { widgets };
