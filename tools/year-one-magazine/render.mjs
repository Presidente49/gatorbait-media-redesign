#!/usr/bin/env node
// Render .build/year-one.html to the print PDF and run the DOM preflight. Usage: node render.mjs [outDir] [--pngs]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { HERE, CACHE } from './lib.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PKG || 'playwright');
const OUT = path.resolve(process.argv[2] || path.join(HERE, 'out'));
const html = path.join(HERE, '.build', 'year-one.html');
const proxy = process.env.HTTPS_PROXY || '';
const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
const errs = []; page.on('requestfailed', r => errs.push(r.url())); page.on('pageerror', e => errs.push(String(e)));
await page.goto('file://' + html, { waitUntil: 'load', timeout: 180000 });
const sizes = JSON.parse(fs.readFileSync(path.join(CACHE, 'web-sizes.json'), 'utf8'));
const cutSizes = {};
for (const f of fs.readdirSync(path.join(CACHE, 'cut')).filter(f => f.endsWith('.json'))) { const j = JSON.parse(fs.readFileSync(path.join(CACHE, 'cut', f), 'utf8')); cutSizes[f.replace('.json', '')] = [j.w, j.h]; }
const report = await page.evaluate(async ({ sizes, cutSizes }) => {
  await document.fonts.ready;
  const imgs = [...document.images];
  await Promise.all(imgs.map(async i => { try { if (!i.complete) await new Promise((a, b) => { i.onload = a; i.onerror = b; }); await i.decode(); } catch (e) {} }));
  const PX = 96, safe = .25 * PX;
  const out = { pages: 0, broken: [], overflow: [], unsafe: [], dpi: [], fonts: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight + ' ' + f.style))] };
  for (const i of imgs) if (!i.naturalWidth) out.broken.push(i.src);
  const secs = [...document.querySelectorAll('.page')]; out.pages = secs.length;
  for (const s of secs) {
    const p = +s.dataset.p; const pr = s.getBoundingClientRect(); const tr = s.querySelector('.trim').getBoundingClientRect();
    // overflow: fixed containers
    for (const el of s.querySelectorAll('[data-fit]')) {
      const kids = [...el.children]; const last = kids[kids.length - 1];
      const er = el.getBoundingClientRect();
      let lowest = Math.max(...kids.map(k => k.getBoundingClientRect().bottom));
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let tn, tlow = 0;
      while ((tn = tw.nextNode())) { if (!tn.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(tn); for (const r of rg.getClientRects()) if (r.height > 1) tlow = Math.max(tlow, r.bottom); }
      lowest = Math.max(lowest, tlow);
      if (lowest > er.bottom + 1.5) out.overflow.push({ p, what: 'container/text', by: +((lowest - er.bottom) / PX).toFixed(2) + 'in' });
    }
    for (const el of s.querySelectorAll('.cols')) {
      const cr = el.getBoundingClientRect();
      if (el.scrollWidth > el.clientWidth + 2) out.overflow.push({ p, what: 'columns overflow right', by: +((el.scrollWidth - el.clientWidth) / PX).toFixed(2) + 'in' });
      // every block inside must sit inside container
      for (const b of el.querySelectorAll('p')) { const r = b.getBoundingClientRect(); if (r.right > cr.right + 3) { out.overflow.push({ p, what: 'column text beyond container', txt: b.textContent.slice(0, 30) }); break; } }
    }
    // text outside the safe zone (0.25 in inside trim)
    const walker = document.createTreeWalker(s.querySelector('.trim'), NodeFilter.SHOW_TEXT);
    let n; const seen = new Set();
    while ((n = walker.nextNode())) {
      if (!n.textContent.trim()) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) {
        if (r.width < 1 || r.height < 1) continue;
        if (r.left < tr.left + safe - 1 || r.right > tr.right - safe + 1 || r.top < tr.top + safe - 1 || r.bottom > tr.bottom - safe + 1) {
          const k = p + n.textContent.slice(0, 20); if (!seen.has(k)) { seen.add(k); out.unsafe.push({ p, txt: n.textContent.trim().slice(0, 40), l: +((r.left - tr.left) / PX).toFixed(2), r: +((tr.right - r.right) / PX).toFixed(2), t: +((r.top - tr.top) / PX).toFixed(2), b: +((tr.bottom - r.bottom) / PX).toFixed(2) }); }
        }
      }
    }
    // effective dpi per placed image (source pixels / printed inches of the rendered image box)
    for (const im of s.querySelectorAll('img[data-key]')) {
      const key = im.dataset.key; const isCut = im.src.includes('/cut/'); const src = isCut ? cutSizes[key] : sizes[key]; if (!src) continue;
      const r = im.getBoundingClientRect(); const cs = getComputedStyle(im);
      let scale; // css px per source px
      if (cs.objectFit === 'cover') scale = Math.max(r.width / src[0], r.height / src[1]); else scale = r.width / src[0];
      // visible fraction of the image box inside the page (bleed-clipped parts excluded)
      const dpi = 96 / scale;
      out.dpi.push({ p, key: isCut ? key + ' (cutout)' : key, src: src.join('x'), dpi: Math.round(dpi), wIn: +(r.width / PX).toFixed(2), hIn: +(r.height / PX).toFixed(2) });
    }
  }
  return out;
}, { sizes, cutSizes });
await page.emulateMedia({ media: 'print' });
const pdf = path.join(OUT, 'gatorbait-year-one-print.pdf');
await page.pdf({ path: pdf, width: '8.5in', height: '11in', printBackground: true, preferCSSPageSize: true });
await browser.close();
report.requestErrors = errs;
fs.writeFileSync(path.join(OUT, 'preflight-dom.json'), JSON.stringify(report, null, 1));
console.log(JSON.stringify({ pdf, bytes: fs.statSync(pdf).size, pages: report.pages, broken: report.broken.length, overflow: report.overflow, unsafe: report.unsafe.length, lowDpi: report.dpi.filter(d => d.dpi < 300).length, requestErrors: errs.length }, null, 1));
