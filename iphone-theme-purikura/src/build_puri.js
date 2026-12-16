// Build the purikura version of the rainy theme: node build_puri.js <outDir> [icons|walls|widgets]
const R = require('./render'); const L = require('./lib'); const I = require('./icons');
const HS = require('./heisei'); const PU = require('./puri');
const OUT = process.argv[2];
const only = process.argv[3];
(async () => {
  await R.open();
  if (!only || only === 'icons') {
    const name = (i, app) => `${String(i + 1).padStart(2, '0')}_${app[0]}.png`;
    for (const [i, app] of I.APPS.entries()) await R.render(PU.puffyGlyphIcon(app, i), 1024, 1024, `${OUT}/icons/${name(i, app)}`);
    for (const [c, col] of PU.PURI.entries())
      for (const [i, app] of I.APPS.entries()) await R.render(PU.puffyGlyphIcon(app, i, 512, { colorIdx: c }), 512, 512, `${OUT}/icons_by_color/${col.name}/${name(i, app)}`);
    for (const [k, key] of PU.PURI_ART.entries()) await R.render(PU.puriArtIcon(key, k), 1024, 1024, `${OUT}/icons_art/art_${String(k + 1).padStart(2, '0')}_${key}.png`);
  }
  if (!only || only === 'walls') {
    await R.render(HS.purikura(), HS.W, HS.H, `${OUT}/wallpapers/lock_purikura.png`);
    await R.render(PU.homePuri(), HS.W, HS.H, `${OUT}/wallpapers/home_purikura.png`);
  }
  if (!only || only === 'widgets')
    for (const [k, [[w, h], fn]] of Object.entries(PU.widgetsPuri)) await R.render(L.svgDoc(w, h, fn(), HS.shadowFilter()), w, h, `${OUT}/widgets/${k}.png`);
  await R.close();
})().catch(e => { console.error(e); process.exit(1); });
