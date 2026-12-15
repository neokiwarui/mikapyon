const R = require('./render'); const L = require('./lib'); const I = require('./icons');
const Wl = require('./walls'); const { widgets } = require('./widgets');
const OUT = process.argv[2];
const COLOR_NAMES = ['pink', 'lavender', 'blue', 'mint', 'yellow', 'peach'];
(async () => {
  await R.open();
  // main glyph icons (mixed colors)
  for (const [i, app] of I.APPS.entries()) await R.render(I.glyphIcon(app, i), 1024, 1024, `${OUT}/icons/${String(i + 1).padStart(2, '0')}_${app[0]}.png`);
  // tab text icons
  const tabs = ['NOTE', 'DIARY', 'CHARGE', 'TO DO', 'STUDY', 'MONEY'];
  for (const [k, t] of tabs.entries()) await R.render(I.textIcon(t, String(k + 1).padStart(2, '0'), k), 1024, 1024, `${OUT}/icons_tab/${String(k + 1).padStart(2, '0')}_${t.toLowerCase().replace(' ', '')}.png`);
  // art sticker icons
  for (const [k, key] of Object.keys(L.ART).entries()) await R.render(I.artIcon(key, k), 1024, 1024, `${OUT}/icons_art/art_${String(k + 1).padStart(2, '0')}_${key}.png`);
  // color variants (512px)
  for (const [c, cname] of COLOR_NAMES.entries())
    for (const [i, app] of I.APPS.entries()) await R.render(I.glyphIcon(app, i, 512, c), 512, 512, `${OUT}/icons_by_color/${cname}/${app[0]}.png`);
  // wallpapers
  const walls = { lock_01_cover: 'lockCover', lock_02_notemood: 'lockMood', home_01_notebook: 'homeNotebook', home_02_gingham: 'homeGingham', home_03_polka: 'homePolka' };
  for (const [f, fn] of Object.entries(walls)) await R.render(Wl[fn](), Wl.W, Wl.H, `${OUT}/wallpapers/${f}.png`);
  // widgets
  for (const [k, [[w, h], fn]] of Object.entries(widgets)) await R.render(L.svgDoc(w, h, fn()), w, h, `${OUT}/widgets/${k.replace(/^s_/, 'small_').replace(/^m_/, 'medium_').replace(/^l_/, 'large_')}.png`);
  await R.close();
})().catch(e => { console.error(e); process.exit(1); });
