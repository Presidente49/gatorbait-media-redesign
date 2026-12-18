// Render the cover card to a 1920x1080 PNG, print where each piece landed, and fail if a layout rule is broken.
// Usage: node render.cjs /tmp/totd/card.html /tmp/totd/cover.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const src = path.resolve(process.argv[2] || 'build/card.html');
  const out = path.resolve(process.argv[3] || 'build/cover.png');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.2 });
  await page.goto('file://' + src);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map((im) => im.decode().catch(() => {}))));
  await page.waitForTimeout(900);
  const m = await page.evaluate(() => {
    const r = (s) => { const b = document.querySelector(s).getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
    const textBox = (el) => { const g = document.createRange(); g.selectNodeContents(el); const b = g.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
    const t = document.getElementById('title');
    const fs = parseFloat(getComputedStyle(t).fontSize);
    const tb = textBox(t);
    const bgUrl = getComputedStyle(document.querySelector('.bg')).backgroundImage;
    return { fontsLoaded: [...document.fonts].filter((f) => f.status === 'loaded').length, titleText: tb, titleBaseline: Math.round(tb[1] + fs), row1: r('.row1'), row3: r('#row3'), panel: r('.panel'), mark: r('.mark'), site: r('.site'), creditText: textBox(document.getElementById('credit')), photo: r('.photo'), images: [...document.images].map((i) => i.naturalWidth + 'x' + i.naturalHeight), hasBackground: bgUrl.indexOf('gator-scales') > -1 };
  });
  // the rules the layout has to keep (canvas pixels, 1600x900); see ../README.md for where they come from
  m.checks = {
    fonts: m.fontsLoaded === 4,
    imagesLoaded: m.images.length === 2 && m.images.every((s) => s !== '0x0'),
    brandBackground: m.hasBackground,
    titleClearOfPanel: m.titleText[2] < m.panel[0] - 16,
    titleInsideStrip: m.titleBaseline <= 742,
    dateInsideDesktopLead: m.row3[3] <= 790,
    dateBelowStripLine: m.row3[1] >= 750,
    markInsideDesktopLead: m.mark[1] >= 70,
    siteBelowDesktopLead: m.site[1] >= 800,
    creditInsidePanelColumn: m.creditText[0] >= m.panel[0] && m.creditText[2] <= m.panel[2],
    photoCoversHeight: m.photo[1] <= 0 && m.photo[3] >= 900,
  };
  m.allChecks = Object.values(m.checks).every(Boolean);
  console.log(JSON.stringify(m));
  await page.locator('#card').screenshot({ path: out });
  await browser.close();
  if (!m.allChecks) process.exit(2);
})();
