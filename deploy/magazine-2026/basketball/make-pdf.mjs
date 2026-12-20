#!/usr/bin/env node
// Writes the issue's own phone-friendly PDF: the built page (sports-live/magazine-basketball-frame.html + bundle) printed at 390 px wide, 390 x 1100 px pages, cover first, screen colors kept,
// cards kept whole across page breaks, interactive bits (jump list, sign-up form, print and PDF buttons, fixture stubs) hidden. Links stay live.
// Usage: node deploy/magazine-2026/basketball/make-pdf.mjs [out.pdf]   (HTTPS_PROXY is used for Chromium if set; photos and fonts come from the real network)
import { readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(process.env.PLAYWRIGHT_DIR || '/opt/node-tools/node_modules/playwright')); }
const out = process.argv[2] || 'deploy/magazine-2026/basketball/gatorbait-basketball-20261217.pdf';
const bundle = readFileSync('sports-live/magazine-basketball.js', 'utf8'), frame = readFileSync('sports-live/magazine-basketball-frame.html', 'utf8');
const browser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.route('**/*', (r) => { const u = r.request().url(); if (u === 'https://qa.local/magazine') return r.fulfill({ contentType: 'text/html', body: frame }); if (/cdn\.jsdelivr\.net\/gh\/.*sports-live\/magazine/.test(u)) return r.fulfill({ contentType: 'application/javascript', body: bundle }); return r.continue(); });
await page.goto('https://qa.local/magazine', { waitUntil: 'load' });
await page.waitForSelector('#gbm-magazine-page.pg');
await page.evaluate(async () => { const imgs = [...document.querySelectorAll('#gbm-magazine-page img')]; imgs.forEach((i) => { i.loading = 'eager'; }); await Promise.all(imgs.map((i) => i.complete ? 0 : new Promise((r) => { i.addEventListener('load', r); i.addEventListener('error', r); setTimeout(r, 15000); }))); await document.fonts.ready; });
await page.emulateMedia({ media: 'screen' });
await page.addStyleTag({ content: `
@page{size:390px 1100px;margin:0}
#SITE_HEADER,#SITE_FOOTER,#SITE_CONTAINER>#masterPage>header,#gbm-footer,#gbm-mobile-shell-host,#gbm-mobile-drawer-root,#qa-native,.pg-jump,.pg-print,.pg-pdf,#bk-signup,.bk-strip,.gbc,.pg-top{display:none!important}
html,body{background:#050a1f!important;height:auto!important}
#gbm-magazine-page,#gbm-magazine-page *{contain:none!important;content-visibility:visible!important}
#gbm-magazine-page .bk-sec{margin-top:26px!important;break-inside:auto}
#gbm-magazine-page .pg-sh,#gbm-magazine-page .bk-gh{break-after:avoid;page-break-after:avoid}
#gbm-magazine-page .bk-cd,#gbm-magazine-page .bk-lc,#gbm-magazine-page .bk-nx,#gbm-magazine-page .bk-r,#gbm-magazine-page .bk-al li,#gbm-magazine-page .bk-rc>li,#gbm-magazine-page .bk-pt,#gbm-magazine-page .bk-offer,#gbm-magazine-page .bk-st li,#gbm-magazine-page .bk-jc li,#gbm-magazine-page .bk-wm,#gbm-magazine-page .bk-board>div,#gbm-magazine-page .bk-tiles li,#gbm-magazine-page .bk-gl li,#gbm-magazine-page .bk-then li,#gbm-magazine-page .pg-team tr,#gbm-magazine-page .bk-ml li,#gbm-magazine-page .bk-lm2 li{break-inside:avoid;page-break-inside:avoid}
#gbm-magazine-page .bk-cover{break-inside:avoid}
` });
await page.pdf({ path: out, width: '390px', height: '1100px', printBackground: true, margin: { top: '0', right: '0', bottom: '0', left: '0' }, preferCSSPageSize: true });
await browser.close();
console.log(out, statSync(out).size, 'bytes');
