#!/usr/bin/env node
// Browser check of the widget in mock mode (deploy/ask-recruiting-desk-20261129/harness.html, tracker above it).
// Usage (from apps/ask-recruiting-desk): PLAYWRIGHT=/path/to/playwright node test/qa-widget.mjs [screenshotDir]
// Fails on: horizontal overflow at 320/390/430/1366, any font but Barlow, a height change between states,
// the story list moving after first paint, a clipped disclaimer, a non-https source link, an embed over 15,000
// characters, or console errors.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const shots = process.argv[2] ? path.resolve(process.argv[2]) : null;
if (shots) fs.mkdirSync(shots, { recursive: true });
const harness = pathToFileURL(path.join(repo, 'deploy/ask-recruiting-desk-20261129/harness.html')).href;
const embed = fs.readFileSync(path.join(repo, 'deploy/ask-recruiting-desk-20261129/embed.template.html'), 'utf8');
const fails = [];
const report = [];
const check = (w, ok, msg) => { if (!ok) fails.push(`${w}: ${msg}`); };
check('embed', embed.length < 15000, `embed is ${embed.length} characters`);

const measure = (p) => p.evaluate(() => {
  const r = document.getElementById('gbm-askrd');
  const a = r.querySelector('.ard-a'), d = r.querySelector('.ard-d');
  const de = document.documentElement;
  return {
    h: r.getBoundingClientRect().height,
    top: Math.round(r.getBoundingClientRect().top + scrollY),
    pagesTop: Math.round(document.getElementById('SITE_PAGES').getBoundingClientRect().top + scrollY),
    afterTracker: r.previousElementSibling && r.previousElementSibling.id === 'gbm-recruit',
    scrollW: de.scrollWidth, clientW: de.clientWidth,
    innerOverflow: [...r.querySelectorAll('.ard-in > *')].some((e) => e.getBoundingClientRect().right > r.getBoundingClientRect().right + 0.5 || e.getBoundingClientRect().bottom > r.getBoundingClientRect().bottom + 0.5),
    fonts: [...new Set([r, ...r.querySelectorAll('*')].map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()))],
    disclaimer: d.textContent, disclaimerClipped: d.scrollHeight > d.clientHeight + 1,
    answer: a.textContent, links: [...a.querySelectorAll('a')].map((x) => x.href),
    bg: getComputedStyle(r).backgroundColor, border: getComputedStyle(r).borderTopColor,
  };
});

const browser = await chromium.launch();
for (const w of [320, 390, 430, 1366]) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(String(e)));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.googleapis|ERR_|net::/.test(m.text())) errs.push(m.text()); });
  await p.goto(harness);
  await p.waitForSelector('#gbm-askrd .ard-c');
  await p.waitForTimeout(800);
  const idle = await measure(p);
  check(w, idle.afterTracker, 'widget sits directly under the tracker');
  check(w, idle.scrollW === idle.clientW, `horizontal overflow ${idle.scrollW} > ${idle.clientW}`);
  check(w, !idle.innerOverflow, 'content overflows the widget box');
  check(w, idle.fonts.every((f) => f === 'Barlow'), `fonts ${idle.fonts}`);
  check(w, idle.disclaimer === 'Answers come from the GatorBait Recruiting Desk tracker and stories. Verify before you quote.' && !idle.disclaimerClipped, 'disclaimer present and not clipped');
  check(w, idle.bg === 'rgb(8, 20, 58)' && idle.border === 'rgb(250, 70, 22)', `colors ${idle.bg} / ${idle.border}`);
  const states = [];
  const chips = await p.$$('#gbm-askrd .ard-c');
  check(w, chips.length === 3, `${chips.length} suggested questions`);
  for (let i = 0; i < chips.length; i++) {
    await chips[i].click();
    const loading = await measure(p);
    await p.waitForFunction(() => !/Checking the tracker/.test(document.querySelector('#gbm-askrd .ard-a').innerText));
    const done = await measure(p);
    states.push(loading, done);
    check(w, done.links.length > 0 && done.links.every((u) => u.startsWith('https://')), `suggestion ${i + 1}: https source links`);
    check(w, /Sample answer \(mock mode\)/.test(done.answer), `suggestion ${i + 1}: mock label`);
    if (w === 390 && i === 0 && shots) await p.locator('#gbm-askrd').screenshot({ path: path.join(shots, 'ask-desk-390-answer.png') });
    if (w === 1366 && i === 1 && shots) await p.locator('#gbm-askrd').screenshot({ path: path.join(shots, 'ask-desk-1366-answer.png') });
  }
  for (const q of ['Where will Maxwell Hiller sign?', 'Who has Florida landed from the transfer portal?']) {
    await p.fill('#ard-q', q);
    await p.press('#ard-q', 'Enter');
    await p.waitForFunction(() => !/Checking the tracker/.test(document.querySelector('#gbm-askrd .ard-a').innerText));
    states.push(await measure(p));
  }
  const last = states.at(-1);
  check(w, /\/recruiting/.test(last.answer), 'not-covered answer points to /recruiting');
  check(w, /doesn't predict/.test(states.at(-2).answer), 'speculation is refused');
  const heights = new Set([idle, ...states].map((s) => s.h));
  const tops = new Set([idle, ...states].map((s) => s.pagesTop));
  check(w, heights.size === 1, `widget height changes between states: ${[...heights]}`);
  check(w, tops.size === 1, `story list moves: ${[...tops]}`);
  check(w, states.every((s) => s.scrollW === s.clientW && !s.innerOverflow), 'overflow after answering');
  check(w, errs.length === 0, `console errors: ${errs.join(' | ')}`);
  if (shots && (w === 390 || w === 1366)) {
    await p.locator('#gbm-askrd').scrollIntoViewIfNeeded();
    await p.screenshot({ path: path.join(shots, `ask-desk-${w}-page.png`), fullPage: true });
  }
  report.push({ width: w, widgetHeight: idle.h, widgetTop: idle.top, storyListTop: idle.pagesTop, states: states.length + 1 });
  await p.close();
}
await browser.close();
console.log(JSON.stringify({ embedChars: embed.length, report }, null, 1));
if (fails.length) { console.error('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log('PASS: 320/390/430/1366, no overflow, Barlow only, fixed height in every state, story list never moves');
