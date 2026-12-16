// Build the rainy-day theme: node build_rain.js <outDir> [icons|walls|widgets]
const R = require('./render'); const L = require('./lib'); const I = require('./icons'); const I3 = require('./icons3');
const W4 = require('./walls4'); const X = require('./widgets4'); const R3 = require('./motifs3');
const OUT = process.argv[2];
const only = process.argv[3];
(async () => {
  await R.open();
  if (!only || only === 'icons') {
    const name = (i, app) => `${String(i + 1).padStart(2, '0')}_${app[0]}.png`;
    for (const [i, app] of I.APPS.entries()) await R.render(I3.rainGlyphIcon(app, i), 1024, 1024, `${OUT}/icons/${name(i, app)}`);
    for (const [c, col] of I3.RAIN_GLYPH.entries())
      for (const [i, app] of I.APPS.entries()) await R.render(I3.rainGlyphIcon(app, i, 512, { colorIdx: c }), 512, 512, `${OUT}/icons_by_color/${col.name}/${name(i, app)}`);
    for (const [k, key] of X.RAIN_ART.entries()) await R.render(X.rainArtIcon(key, k), 1024, 1024, `${OUT}/icons_art/art_${String(k + 1).padStart(2, '0')}_${key}.png`);
  }
  if (!only || only === 'walls') {
    await R.render(W4.lockRain(), W4.W, W4.H, `${OUT}/wallpapers/lock_rain_print.png`);
    await R.render(W4.lockRainFull(), W4.W, W4.H, `${OUT}/wallpapers/lock_rain_full.png`);
    await R.render(W4.homeRain(), W4.W, W4.H, `${OUT}/wallpapers/home_rain.png`);
  }
  if (!only || only === 'widgets')
    for (const [k, [[w, h], fn]] of Object.entries(X.widgets4)) await R.render(L.svgDoc(w, h, fn(), R3.SOFT_SHADOW), w, h, `${OUT}/widgets/${k}.png`);
  await R.close();
})().catch(e => { console.error(e); process.exit(1); });
