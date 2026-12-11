import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const [W, path] = process.argv.slice(2);
const b = await chromium.launch(); const ctx = await b.newContext(+W < 500 ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 900 } });
await ctx.addInitScript(() => {
  const out = window.__bg = []; const T0 = performance.now(); let last = '';
  const r = e => { if (!e) return null; const b = e.getBoundingClientRect(), s = getComputedStyle(e); return [Math.round(b.top), Math.round(b.height), s.position, s.display, s.visibility].join('/') };
  setInterval(() => { const o = { t: Math.round(performance.now() - T0), bg: r(document.querySelector('[id^=bgLayers_pageBackground]')), bgl: r(document.getElementById('BACKGROUND_GROUP')||document.querySelector('[id^=bgLayers]')), sp: r(document.getElementById('SITE_PAGES')), pc: r(document.getElementById('PAGES_CONTAINER')), sc: r(document.getElementById('SITE_CONTAINER')), rp: r(document.getElementById('gbm-rosterpage')), doch: document.documentElement.scrollHeight, y: Math.round(scrollY), rpre: document.documentElement.classList.contains('gbm-rpre') }; const k = JSON.stringify({ ...o, t: 0 }); if (k !== last) { last = k; out.push(o) } }, 40);
});
const p = await ctx.newPage();
await p.goto('https://www.gatorbaitmedia.com' + path, { waitUntil: 'commit' }); await p.waitForTimeout(8000);
for (const o of await p.evaluate(() => window.__bg)) if (o.t > 1500 && o.t < 6000) console.log(JSON.stringify(o));
await b.close();
