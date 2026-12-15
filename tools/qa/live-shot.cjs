#!/usr/bin/env node
// Free live-page screenshot for QC: the pre-installed Playwright Chromium, sent through the session's own proxy.
// It replaces paid scrapers for "what does the reader see" checks (docs/START-HERE.md, "No paid scraping").
// Read-only: it loads a public URL and saves a PNG. It never signs in and never writes to the site.
//
//   node tools/qa/live-shot.cjs <url> <width> <out.png> [fullPage=1] [waitMs=6000]
//
// Widths under 700 use a phone profile (touch, mobile user agent). It prints one JSON line: HTTP status, title,
// page height, hosts whose requests failed, and hosts that answered 400 or higher.
// Reading the capture:
// - A full-page capture paints fixed elements (cookie banner, sticky bars) once, mid-strip. Judge those from a
//   viewport-only capture (fullPage 0).
// - YouTube and Google Tag Manager are blocked from the cloud container, so video frames stay empty there.
// - Add a cache-busting query (?qc=...) when checking a change that was just made.
const { chromium } = require('playwright');

(async () => {
  const [url, width, out, full = '1', waitMs = '6000'] = process.argv.slice(2);
  if (!url || !width || !out) {
    console.log('usage: node tools/qa/live-shot.cjs <url> <width> <out.png> [fullPage=1] [waitMs=6000]');
    process.exit(2);
  }
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(proxy ? { proxy: { server: proxy } } : {});
  const w = parseInt(width, 10);
  const phone = w < 700;
  const ctx = await browser.newContext({
    viewport: { width: w, height: phone ? 844 : 900 },
    deviceScaleFactor: 1,
    isMobile: phone,
    hasTouch: phone,
    userAgent: phone
      ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
      : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  });
  const page = await ctx.newPage();
  const failed = {};
  const bad = {};
  const host = (u) => { try { return new URL(u).host; } catch (e) { return 'unknown'; } };
  page.on('requestfailed', (r) => { const h = host(r.url()); failed[h] = (failed[h] || 0) + 1; });
  page.on('response', (r) => { if (r.status() >= 400) { const k = host(r.url()) + ' ' + r.status(); bad[k] = (bad[k] || 0) + 1; } });
  let status = null;
  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    status = resp && resp.status();
  } catch (e) {
    console.log('GOTO_ERROR ' + String(e).slice(0, 300));
  }
  await page.waitForTimeout(parseInt(waitMs, 10));
  // Scroll through once so lazy sections draw, then return to the top.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(250);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  await page.screenshot({ path: out, fullPage: full === '1' });
  console.log(JSON.stringify({
    status,
    title: await page.title(),
    height: await page.evaluate(() => document.documentElement.scrollHeight),
    failed,
    bad,
  }));
  await browser.close();
})().catch((e) => { console.log('FATAL ' + String(e).slice(0, 400)); process.exit(1); });
