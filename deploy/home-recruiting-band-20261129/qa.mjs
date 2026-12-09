// Live QA for the home recruiting band. Read-only: the embed is added to the
// fetched homepage HTML inside this browser only (route interception, like BODY_END).
// Usage (repo root): PLAYWRIGHT=/path/to/playwright node deploy/home-recruiting-band-20261129/qa.mjs [outDir] [roundTag]
// After deploy: LIVE=1 checks the deployed embed as served, with no injection.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const OUT = process.argv[2] || here;
const TAG = process.argv[3] || 'final';
const LIVE = process.env.LIVE === '1';
const ORIGIN = 'https://www.gatorbaitmedia.com';
const EMBED = readFileSync(join(here, 'embed.html'), 'utf8');
const WIDTHS = [320, 390, 430, 1366, 1920];
const EXPIRE = Date.UTC(2026, 11, 4, 4, 59, 0);
mkdirSync(OUT, { recursive: true });

// Records layout shifts and the lead headline's document position on every frame from first paint.
const PROBE = () => {
  window.__qa = { cls: 0, shifts: [], lead: [], band: null };
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) { window.__qa.cls += e.value; window.__qa.shifts.push({ v: e.value, t: Math.round(e.startTime), src: (e.sources || []).map((s) => (s.node && (s.node.className || s.node.nodeName) + '').slice(0, 40)) }); } }).observe({ type: 'layout-shift', buffered: true });
  } catch (e) {}
  const tick = () => {
    const h = document.querySelector('#gbm-live #sh-main > .bc-hero h1');
    const y = h ? Math.round((h.getBoundingClientRect().top + scrollY) * 100) / 100 : null;
    if (y !== null) window.__qa.lead.push(y);
    const b = document.getElementById('gbm-rband');
    if (b && !window.__qa.band) { const r = b.getBoundingClientRect(); window.__qa.band = { top: Math.round(r.top), vh: innerHeight, sy: scrollY, t: Math.round(performance.now()), leadBefore: window.__qa.prevLead, leadAfter: y }; }
    window.__qa.prevLead = y;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  // Exact effect of the band's own insertion on the lead: read it synchronously around the call.
  const ins = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (n, ref) {
    if (!(n && n.id === 'gbm-rband')) return ins.call(this, n, ref);
    const h = document.querySelector('#gbm-live #sh-main > .bc-hero h1');
    const y = () => (h ? h.getBoundingClientRect().top + scrollY : null);
    const before = y(); const out = ins.call(this, n, ref); const after = y();
    window.__qa.sync = { before, after, delta: after - before };
    return out;
  };
};

async function open(browser, w, { inject = true, path = '/', now = null } = {}) {
  const phone = w <= 430;
  const ctx = await browser.newContext({ viewport: { width: w, height: phone ? 844 : w >= 1900 ? 1080 : 900 }, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1 });
  await ctx.addInitScript(PROBE);
  if (now !== null) await ctx.addInitScript((n) => { window.__GBM_RBAND_NOW = n; }, now);
  const page = await ctx.newPage();
  if (inject && !LIVE) {
    await page.route((u) => u.origin === ORIGIN && u.pathname === new URL(path, ORIGIN).pathname, async (route) => {
      if (route.request().resourceType() !== 'document') return route.continue();
      const res = await route.fetch();
      const html = (await res.text()).replace(/<\/body>/i, EMBED + '</body>');
      await route.fulfill({ response: res, body: html, headers: { ...res.headers(), 'content-length': undefined } });
    });
  }
  await page.goto(ORIGIN + path, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(9000);
  return { ctx, page };
}

const results = { tag: TAG, at: new Date().toISOString(), widths: {}, routes: {}, links: {}, spa: {}, expiry: {} };
const fail = [];
const check = (ok, msg) => { if (!ok) fail.push(msg); return ok; };

const browser = await chromium.launch();
try {
  for (const w of WIDTHS) {
    const base = await open(browser, w, { inject: false });
    const b = await base.page.evaluate(() => ({ cls: window.__qa.cls, lead: window.__qa.lead }));
    await base.ctx.close();

    const { ctx, page } = await open(browser, w);
    const r = await page.evaluate(() => {
      const de = document.documentElement;
      const bands = document.querySelectorAll('#gbm-rband');
      const band = bands[0];
      const fams = new Set();
      let outRight = 0;
      if (band) for (const n of [band, ...band.querySelectorAll('*')]) {
        fams.add(getComputedStyle(n).fontFamily);
        const rr = n.getBoundingClientRect();
        outRight = Math.max(outRight, rr.right - de.clientWidth, -rr.left);
      }
      const box = band && band.getBoundingClientRect();
      const links = band ? [...band.querySelectorAll('a')].map((a) => { const q = a.getBoundingClientRect(); return { href: a.getAttribute('href'), text: a.textContent, h: Math.round(q.height), w: Math.round(q.width), clip: a.scrollWidth - a.clientWidth }; }) : [];
      return {
        count: bands.length, overflow: de.scrollWidth - de.clientWidth, outRight: Math.round(outRight),
        families: [...fams], sync: window.__qa.sync, cls: window.__qa.cls, shifts: window.__qa.shifts, lead: window.__qa.lead, insert: window.__qa.band,
        box: box && { top: Math.round(box.top + scrollY), h: Math.round(box.height), w: Math.round(box.width) },
        prev: band && band.previousElementSibling && band.previousElementSibling.className,
        next: band && band.nextElementSibling && band.nextElementSibling.className,
        links, text: band && band.innerText, mode: band && band.dataset.mode,
      };
    });
    // Rendered (platform) fonts for the band's text, from the browser engine.
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '#gbm-rband .rb-tag, #gbm-rband .rb-h, #gbm-rband .rb-sub, #gbm-rband a' });
    const platform = new Set();
    for (const id of nodeIds) { const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: id }); fonts.forEach((f) => platform.add(f.familyName)); }
    r.platformFonts = [...platform];

    const leadMove = (arr) => (arr.length ? Math.round((Math.max(...arr) - Math.min(...arr)) * 100) / 100 : null);
    r.leadMove = leadMove(r.lead); r.baseLeadMove = leadMove(b.lead); r.baseCls = b.cls;
    r.leadFrames = r.lead.length; delete r.lead;
    results.widths[w] = r;
    check(r.count === 1, `${w}: band count ${r.count}`);
    check(r.overflow === 0, `${w}: horizontal overflow ${r.overflow}`);
    check(r.outRight <= 0, `${w}: band content past edge ${r.outRight}`);
    check(r.families.every((f) => /^Barlow\b/.test(f)) && r.platformFonts.length > 0 && r.platformFonts.every((f) => /^Barlow/.test(f)), `${w}: fonts ${r.families} / ${r.platformFonts}`);
    // The band's own effect on the lead: same position in the frame before and the frame after insertion.
    // leadMove/baseLeadMove are recorded, not gated: the live page's own startup and sale band move the lead
    // with or without the band, and by different amounts run to run.
    r.leadAtInsert = r.sync && r.sync.delta;
    check(r.leadAtInsert === 0, `${w}: lead moved ${r.leadAtInsert}px when the band mounted`);
    check(r.insert && r.insert.top >= r.insert.vh, `${w}: inserted on screen ${JSON.stringify(r.insert)}`);
    // CLS counts only on-screen movement. Inserted below the screen, the band adds none; the site's own
    // startup shifts vary run to run, so both numbers are recorded and any shift sourced from the band fails.
    check(!r.shifts.some((x) => x.src.some((n) => /rb-|gbm-rband/.test(n))), `${w}: a layout shift came from the band`);
    check(r.links.length === 3 && r.links.every((l) => l.h >= 44 && l.clip <= 0), `${w}: link under 44px or label clipped ${JSON.stringify(r.links)}`);

    // Screenshots: band in page context, and the band alone.
    const band = page.locator('#gbm-rband');
    await page.evaluate(() => { const b = document.getElementById('gbm-rband'); scrollTo(0, Math.max(0, b.getBoundingClientRect().top + scrollY - 260)); });
    await page.waitForTimeout(600);
    await page.screenshot({ path: join(OUT, `band-${TAG}-${w}-context.png`) });
    await band.screenshot({ path: join(OUT, `band-${TAG}-${w}.png`) });

    if (w === 390 || w === 1366) {
      // SPA: route events on home never double-insert; leaving / removes it; coming back re-mounts once.
      await page.evaluate(() => { scrollTo(0, 0); });
      await page.waitForTimeout(300);
      // The site's own runtime turns a route change away from / into a full navigation,
      // so "away" and "back" are real navigations, like a reader's.
      const c = () => page.evaluate(() => document.querySelectorAll('#gbm-rband').length);
      const spa = {};
      await page.evaluate(async () => {
        for (let i = 0; i < 3; i++) { window.dispatchEvent(new Event('gbmroutechange')); window.dispatchEvent(new PopStateEvent('popstate')); }
        await new Promise((r) => setTimeout(r, 800));
      });
      spa.homeEvents = await c();
      await page.goto(ORIGIN + '/magazine', { waitUntil: 'load', timeout: 90000 });
      await page.waitForTimeout(5000);
      spa.away = await c();
      await page.goBack({ waitUntil: 'load', timeout: 90000 });
      await page.waitForTimeout(9000);
      spa.back = await c();
      await page.evaluate(() => window.dispatchEvent(new Event('gbmroutechange')));
      await page.waitForTimeout(800);
      spa.backAgain = await c();
      results.spa[w] = spa;
      check(spa.homeEvents === 1 && spa.away === 0 && spa.back === 1 && spa.backAgain === 1, `${w}: SPA ${JSON.stringify(spa)}`);
    }
    await ctx.close();
  }

  // Links resolve (200 after redirects).
  const req = await (await browser.newContext()).request;
  for (const href of ['/recruiting?src=home-band', '/transfer-portal?src=home-band']) {
    const res = await req.get(ORIGIN + href, { maxRedirects: 5 });
    results.links[href] = { status: res.status(), url: res.url() };
    check(res.status() === 200, `link ${href} -> ${res.status()}`);
  }

  // Nothing renders off the homepage.
  const home = await (await browser.newContext()).newPage();
  await home.goto(ORIGIN + '/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await home.waitForTimeout(6000);
  const post = await home.evaluate(() => { const a = [...document.querySelectorAll('a[href*="/post/"]')][0]; return a && new URL(a.href).pathname; });
  for (const path of [post, '/magazine'].filter(Boolean)) {
    for (const w of [390, 1366]) {
      const { ctx, page } = await open(browser, w, { path });
      const n = await page.evaluate(() => ({ count: document.querySelectorAll('#gbm-rband').length, loaded: !!window.__GBM_RBAND__ }));
      results.routes[`${path} @${w}`] = n;
      check(n.loaded && n.count === 0, `${path} @${w}: ${JSON.stringify(n)}`);
      await ctx.close();
    }
  }

  // Copy switch by date constant.
  for (const [label, t] of [['before', EXPIRE - 60000], ['after', EXPIRE + 60000]]) {
    const { ctx, page } = await open(browser, 390, { now: t });
    const e = await page.evaluate(() => { const b = document.getElementById('gbm-rband'); return b && { mode: b.dataset.mode, text: b.innerText }; });
    results.expiry[label] = e;
    check(e && e.mode === (label === 'before' ? 'signing-day' : 'evergreen'), `expiry ${label}: ${JSON.stringify(e)}`);
    if (label === 'after') {
      check(/Track every Gators commitment and portal move, and talk about it on the GatorBait Board\./.test(e.text) && !/Signing Day/.test(e.text), 'evergreen copy');
      await page.locator('#gbm-rband').screenshot({ path: join(OUT, `band-${TAG}-390-evergreen.png`) });
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
results.embedChars = EMBED.length;
check(EMBED.length < 15000, `embed ${EMBED.length} chars`);
results.fail = fail;
writeFileSync(join(OUT, `qa-${TAG}.json`), JSON.stringify(results, null, 1));
console.log(JSON.stringify(results, null, 1));
console.log(fail.length ? `FAIL ${fail.length}\n- ${fail.join('\n- ')}` : 'PASS');
process.exit(fail.length ? 1 : 0);
