const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const TMP = path.resolve(__dirname, 'tmp');
fs.mkdirSync(TMP, { recursive: true });

let browser, page;
async function open() {
  browser = await chromium.launch();
  page = await browser.newPage({ deviceScaleFactor: 1 });
}
async function render(html, w, h, out) {
  const f = path.join(TMP, 'page.html');
  fs.writeFileSync(f, html);
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + f, { waitUntil: 'load' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = [...document.querySelectorAll('image')];
    await Promise.all(imgs.map((im) => new Promise((r) => {
      const i = new Image(); i.onload = r; i.onerror = r; i.src = im.getAttribute('href');
    })));
  });
  await page.waitForTimeout(60);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h }, omitBackground: true });
}
async function close() { await browser.close(); }
module.exports = { open, render, close };
