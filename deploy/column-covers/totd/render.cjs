// Render the cover card to a 1920x1080 PNG and print where each piece landed.
// Usage: node render.cjs build/card.html build/cover.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const src = path.resolve(process.argv[2] || 'build/card.html');
  const out = path.resolve(process.argv[3] || 'build/cover.png');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.2 });
  await page.goto('file://' + src);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  const m = await page.evaluate(() => {
    const r = (s) => { const b = document.querySelector(s).getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
    const t = document.getElementById('title'); const range = document.createRange(); range.selectNodeContents(t); const tb = range.getBoundingClientRect();
    const fs = parseFloat(getComputedStyle(t).fontSize);
    const c = document.getElementById('credit'); const cr = document.createRange(); cr.selectNodeContents(c); const cb = cr.getBoundingClientRect();
    return { fontsLoaded: [...document.fonts].filter((f) => f.status === 'loaded').length, titleText: [Math.round(tb.left), Math.round(tb.top), Math.round(tb.right), Math.round(tb.bottom)], titleBaseline: Math.round(tb.top + fs), row1: r('.row1'), row3: r('#row3'), tile: r('.tile'), logo: r('.logo'), site: r('.site'), creditText: [Math.round(cb.left), Math.round(cb.top), Math.round(cb.right), Math.round(cb.bottom)], photo: r('.photo') };
  });
  // the rules the layout has to keep (canvas pixels, 1600x900)
  m.checks = {
    fonts: m.fontsLoaded === 5,
    titleClearOfTile: m.titleText[2] < m.tile[0] - 16,
    titleInsideStrip: m.titleBaseline <= 742,
    dateInsideDesktopLead: m.row3[3] <= 790,
    dateBelowStripLine: m.row3[1] >= 750,
    logoInsideDesktopLead: m.logo[1] >= 70,
    creditInsideTileColumn: m.creditText[0] >= m.tile[0] && m.creditText[2] <= m.tile[2],
    photoCoversHeight: m.photo[1] <= 0 && m.photo[3] >= 900,
  };
  m.allChecks = Object.values(m.checks).every(Boolean);
  console.log(JSON.stringify(m));
  await page.locator('#card').screenshot({ path: out });
  await browser.close();
  if (!m.allChecks) process.exit(2);
})();
