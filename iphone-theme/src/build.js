// Build everything: node build.js <outDir>
const R = require('./render'); const L = require('./lib'); const I = require('./icons');
const W2 = require('./walls2'); const { widgets } = require('./widgets2');
const OUT = process.argv[2];
const COLOR_NAMES = ['pink', 'lavender', 'blue', 'mint', 'yellow', 'peach'];
const only = process.argv[3]; // optional: icons | walls | widgets
(async () => {
  await R.open();
  if (!only || only === 'icons') {
    for (const [i, app] of I.APPS.entries()) await R.render(I.glyphIcon(app, i), 1024, 1024, `${OUT}/icons/${String(i + 1).padStart(2, '0')}_${app[0]}.png`);
    for (const [k, key] of Object.keys(L.ART).entries()) await R.render(I.artIcon(key, k), 1024, 1024, `${OUT}/icons_art/art_${String(k + 1).padStart(2, '0')}_${key}.png`);
    for (const [c, cname] of COLOR_NAMES.entries())
      for (const [i, app] of I.APPS.entries()) await R.render(I.glyphIcon(app, i, 512, c), 512, 512, `${OUT}/icons_by_color/${cname}/${app[0]}.png`);
  }
  if (!only || only === 'walls') {
    const walls = { lock_01_sky: 'lockSky', home_01_sky: 'homeSky', lock_02_purikura: 'lockPurikura', home_02_purikura: 'homePurikura', lock_03_locket: 'lockLocket', home_03_locket: 'homeLocket' };
    for (const [f, fn] of Object.entries(walls)) await R.render(W2[fn](), W2.W, W2.H, `${OUT}/wallpapers/${f}.png`);
  }
  if (!only || only === 'widgets')
    for (const [k, [[w, h], fn]] of Object.entries(widgets)) await R.render(L.svgDoc(w, h, fn()), w, h, `${OUT}/widgets/${k}.png`);
  await R.close();
})().catch(e => { console.error(e); process.exit(1); });
