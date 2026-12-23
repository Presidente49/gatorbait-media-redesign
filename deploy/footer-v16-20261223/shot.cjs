const { chromium } = require('playwright');
(async () => {
const b = await chromium.launch();
for (const w of [320, 390, 430, 1366]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  await p.goto('file://' + process.cwd() + '/test.html'); await p.waitForTimeout(1500);
  const m = await p.evaluate(() => { const f = document.getElementById('gbm-footer'); const bad = [...f.querySelectorAll('a')].filter(a => { const r = a.getBoundingClientRect(); return r.height < 42 || r.right > innerWidth + 1 }).map(a => a.textContent.trim() + ':' + Math.round(a.getBoundingClientRect().height)); return { ov: document.documentElement.scrollWidth - innerWidth, h: Math.round(f.getBoundingClientRect().height), bad, font: getComputedStyle(f.querySelector('.gf-map a')).fontFamily } });
  console.log(w, JSON.stringify(m));
  await (await p.$('#gbm-footer')).screenshot({ path: `foot-${w}.png` });
  await p.close();
}
await b.close(); })();
