#!/usr/bin/env node
// Browser check of the built tracker in deploy/recruiting-20261129/harness.html at 390 and 1366 px.
// Usage (repo root): PLAYWRIGHT=/path/to/playwright node tools/recruiting/qa-recruiting.mjs [screenshotDir]
// Height budgets come from the live Recruiting section page measured Nov. 29, 2026: the site header ends at 94 px (phone)
// and 124 px (desktop), and the section's lead story starts 336 px and 350 px below where the tracker ends.
// So a tracker no taller than 1,170 px (phone) and 626 px (desktop) keeps the first story within 1,600 and 1,100 px.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const BUDGET = { 390: 1170, 1366: 626 };
const shots = process.argv[2];
if (shots) fs.mkdirSync(shots, { recursive: true });
const harness = pathToFileURL(path.resolve('deploy/recruiting-20261129/harness.html')).href;
const fails = [];
const check = (w, ok, msg) => { if (!ok) fails.push(`${w}: ${msg}`); };
const rects = (p) => p.evaluate(() => [...document.querySelectorAll('#gbm-recruit summary, #gbm-recruit .rt-top, #gbm-recruit .rt-lh, #SITE_PAGES')].map((e) => { const r = e.getBoundingClientRect(); return { k: e.tagName === 'SUMMARY' ? e.parentElement.id : (e.id || e.className), x: Math.round(r.left), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; }));

const browser = await chromium.launch();
for (const w of [390, 1366]) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(harness); await p.waitForSelector('#gbm-recruit h1'); await p.waitForTimeout(1200);
  const m = await p.evaluate(() => {
    const de = document.documentElement, r = document.getElementById('gbm-recruit'), t = r.innerText;
    return { height: r.offsetHeight, storyTop: Math.round(document.getElementById('SITE_PAGES').getBoundingClientRect().top + scrollY), details: r.querySelectorAll('details').length, open: r.querySelectorAll('details[open]').length,
      scrollW: de.scrollWidth, clientW: de.clientWidth, fonts: [...new Set([...r.querySelectorAll('*')].map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '').trim()))],
      media: r.querySelectorAll('img,svg,video,table').length, bad: /\b(null|undefined|NaN)\b|★|☆/.test(r.textContent), dec: /Dec\.\s*\d/.test(r.textContent),
      names: [...r.querySelectorAll('summary')].map((s) => s.textContent.replace(/\s+/g, ' ').trim()), title: document.title, mode: r.className, t: t.length };
  });
  check(w, m.height <= BUDGET[w], `tracker is ${m.height}px tall, budget ${BUDGET[w]}`);
  check(w, m.details >= 6 && m.open === 0, `every disclosure starts closed (${m.open} of ${m.details} open)`);
  check(w, m.scrollW === m.clientW, `horizontal overflow ${m.scrollW} > ${m.clientW}`);
  check(w, m.fonts.every((f) => f === 'Barlow' || f === 'Barlow Condensed'), `fonts ${m.fonts}`);
  check(w, m.media === 0 && !m.bad && !m.dec, 'no images, tables, nulls, stars or unconfirmed December dates');
  check(w, m.names.every((n) => /\d+ (players?|stor(y|ies))$/.test(n) || n === 'Sources and method'), `summary names carry their counts: ${m.names.join(' | ')}`);
  check(w, m.mode === 'rt-keep' && m.title === 'Recruiting tracker harness', 'keep mode leaves the page title alone');
  check(w, errs.length === 0, `console errors: ${errs.join(' | ')}`);
  if (shots) { await p.screenshot({ path: path.join(shots, `tracker-${w}-top.png`) }); await p.screenshot({ path: path.join(shots, `tracker-${w}-full.png`), fullPage: true }); }

  // Opening a group may move only what is under it in its own stack, straight down, by the height of its own list.
  const ids = await p.evaluate(() => [...document.querySelectorAll('#gbm-recruit details')].map((d) => d.id));
  for (const id of ids) {
    const before = await rects(p);
    await p.focus(`#${id} > summary`); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
    const st = await p.evaluate((i) => { const d = document.getElementById(i), s = d.querySelector('summary'); return { open: d.open, panel: Math.round(d.querySelector('.rt-pn').getBoundingClientRect().height), ring: getComputedStyle(s).outlineStyle !== 'none' && parseFloat(getComputedStyle(s).outlineWidth) >= 2, sw: document.documentElement.scrollWidth }; }, id);
    const after = await rects(p);
    check(w, st.open && st.panel > 40, `${id} opens with Enter`);
    check(w, st.ring, `${id} shows a focus ring`);
    check(w, st.sw === m.clientW, `${id} open causes overflow`);
    const moved = after.map((a, i) => ({ k: a.k, dx: a.x - before[i].x, dy: a.y - before[i].y, dw: a.w - before[i].w, dh: a.h - before[i].h })).filter((d) => d.dx || d.dy || d.dw || d.dh);
    check(w, moved.every((d) => !d.dx && !d.dw && !d.dh && d.dy > 0 && d.dy <= st.panel), `${id} shifted something other than straight down: ${JSON.stringify(moved.slice(0, 3))}`);
    check(w, !moved.some((d) => d.k === id || d.k === 'rt-top' || d.k === 'rt-lh'), `${id} moved itself or the summary block`);
    if (shots && id === 'rt-g-wide-receiver') await p.screenshot({ path: path.join(shots, `tracker-${w}-open.png`), fullPage: true });
    await p.keyboard.press('Space'); await p.waitForTimeout(60);
    const back = await rects(p);
    check(w, JSON.stringify(back) === JSON.stringify(before) && !(await p.evaluate((i) => document.getElementById(i).open, id)), `${id} closes with Space and everything returns`);
  }
  await p.click('#gbm-recruit .rt-all'); await p.waitForTimeout(100);
  const all = await p.evaluate(() => ({ open: document.querySelectorAll('#gbm-recruit .rt-cols details[open]').length, n: document.querySelectorAll('#gbm-recruit .rt-cols details').length, label: document.querySelector('#gbm-recruit .rt-all').textContent, cards: document.querySelectorAll('#gbm-recruit .rt-cols .rt-card').length, sw: document.documentElement.scrollWidth }));
  check(w, all.open === all.n && /^Close all/.test(all.label) && all.sw === m.clientW, `Open all opens ${all.open} of ${all.n}, label "${all.label}"`);
  console.log(w, JSON.stringify({ height: m.height, budget: BUDGET[w], storyTopInHarness: m.storyTop, disclosures: m.details, positionCards: all.cards, fonts: m.fonts }));
  await p.close();
}
await browser.close();
if (fails.length) { console.error('FAIL\n- ' + fails.join('\n- ')); process.exit(1); }
console.log('recruiting tracker QA: ok');
