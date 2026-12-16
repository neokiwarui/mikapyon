// Build everything: node build.js <outDir>
const R = require('./render'); const L = require('./lib'); const I = require('./icons'); const I2 = require('./icons2');
const W3 = require('./walls3'); const { widgets } = require('./widgets2');
const X = require('./widgets3');
const OUT = process.argv[2];
const only = process.argv[3]; // optional: icons | walls | widgets
(async () => {
  await R.open();
  if (!only || only === 'icons') {
    const name = (i, app) => `${String(i + 1).padStart(2, '0')}_${app[0]}.png`;
    for (const [i, app] of I.APPS.entries()) await R.render(I2.starGlyphIcon(app, i), 1024, 1024, `${OUT}/icons/${name(i, app)}`);
    for (const [c, col] of I2.GLYPH.entries())
      for (const [i, app] of I.APPS.entries()) await R.render(I2.starGlyphIcon(app, i, 512, { colorIdx: c }), 512, 512, `${OUT}/icons_by_color/${col.name}/${name(i, app)}`);
    for (const [k, key] of Object.keys(L.ART).filter((a) => !a.startsWith('rain')).entries()) await R.render(X.starArtIcon(key, k), 1024, 1024, `${OUT}/icons_art/art_${String(k + 1).padStart(2, '0')}_${key}.png`);
  }
  if (!only || only === 'walls') {
    await R.render(W3.lockCat(), W3.W, W3.H, `${OUT}/wallpapers/lock_locket_cat.png`);
    await R.render(W3.homeCat(), W3.W, W3.H, `${OUT}/wallpapers/home_pink_stars.png`);
  }
  if (!only || only === 'widgets')
    for (const [k, [[w, h], fn]] of Object.entries({ ...widgets, ...X.widgets3 })) await R.render(L.svgDoc(w, h, fn()), w, h, `${OUT}/widgets/${k}.png`);
  await R.close();
})().catch(e => { console.error(e); process.exit(1); });
