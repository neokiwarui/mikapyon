// Build everything: node build.js <outDir>
const R = require('./render'); const L = require('./lib'); const I = require('./icons');
const W2 = require('./walls2'); const W3 = require('./walls3'); const { widgets } = require('./widgets2');
const X = require('./widgets3');
const OUT = process.argv[2];
const COLOR_NAMES = ['pink', 'lavender', 'blue', 'mint', 'yellow', 'peach'];
const only = process.argv[3]; // optional: icons | walls | widgets
(async () => {
  await R.open();
  if (!only || only === 'icons') {
    for (const [i, app] of I.APPS.entries()) await R.render(I.glyphIcon(app, i), 1024, 1024, `${OUT}/icons/${String(i + 1).padStart(2, '0')}_${app[0]}.png`);
    for (const [k, key] of Object.keys(L.ART).filter((a) => !X.NEW_ART.includes(a)).entries()) await R.render(I.artIcon(key, k), 1024, 1024, `${OUT}/icons_art/art_${String(k + 1).padStart(2, '0')}_${key}.png`);
    for (const [c, cname] of COLOR_NAMES.entries())
      for (const [i, app] of I.APPS.entries()) await R.render(I.glyphIcon(app, i, 512, c), 512, 512, `${OUT}/icons_by_color/${cname}/${app[0]}.png`);
  }
  if (!only || only === 'walls') {
    await R.render(W3.lockCat({ lettering: true }), W3.W, W3.H, `${OUT}/wallpapers/lock_locket_cat_mika.png`);
    await R.render(W3.lockCat({ lettering: false }), W3.W, W3.H, `${OUT}/wallpapers/lock_locket_cat.png`);
    await R.render(W3.homeCat(), W3.W, W3.H, `${OUT}/wallpapers/home_pink_stars.png`);
  }
  if (!only || only === 'widgets')
    for (const [k, [[w, h], fn]] of Object.entries({ ...widgets, ...X.widgets3 })) await R.render(L.svgDoc(w, h, fn()), w, h, `${OUT}/widgets/${k}.png`);
  if (!only || only === 'newicons')
    for (const [i, k] of X.NEW_ART.entries()) await R.render(X.starArtIcon(k, i), 1024, 1024, `${OUT}/icons_art/art_${String(10 + i).padStart(2, '0')}_${k}.png`);
  await R.close();
})().catch(e => { console.error(e); process.exit(1); });
