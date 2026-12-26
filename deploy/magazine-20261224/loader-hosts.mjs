#!/usr/bin/env node
// Local check of the loader's backup hosts. The address is intercepted; every request that is not listed is refused, so nothing reaches the live site.
import { readFileSync } from 'node:fs'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_DIR || 'playwright');
const loader = readFileSync('tools/magazine-speed/loader.html', 'utf8'), bundle = readFileSync('sports-live/magazine-rulebook.js', 'utf8');
const html = '<!doctype html><html><head>' + loader + '</head><body><div id="SITE_CONTAINER"><div id="masterPage"><div id="PAGES_CONTAINER"><div id="SITE_PAGES">Native page</div></div></div></div></body></html>';
const b = await chromium.launch(), fails = [];
const run = async (name, ok, want) => { const p = await b.newPage({ viewport: { width: 390, height: 844 } }), tried = [];
  await p.route('**/*', (r) => { const u = r.request().url(), m = /^https:\/\/(\w+)\.jsdelivr\.net\/.*magazine-rulebook\.js$/.exec(u);
    if (u === 'https://www.gatorbaitmedia.com/magazine') return r.fulfill({ contentType: 'text/html', body: html });
    if (m) { tried.push(m[1]); return ok.includes(m[1]) ? r.fulfill({ contentType: 'application/javascript', body: bundle }) : r.fulfill({ status: 403, contentType: 'text/plain', body: 'Package size exceeded' }); } return r.abort(); });
  await p.goto('https://www.gatorbaitmedia.com/magazine'); await p.waitForTimeout(1500);
  const s = await p.evaluate(() => ({ magazine: !!document.querySelector('#gbm-magazine-page .rb'), native: getComputedStyle(document.querySelector('#SITE_PAGES')).display !== 'none' && getComputedStyle(document.querySelector('#SITE_PAGES')).visibility === 'visible', tags: document.querySelectorAll('#gbm-mag26-bundle').length }));
  console.log(name, tried.join('>'), JSON.stringify(s)); if (tried.join('>') !== want.tried || s.magazine !== want.mag || s.native === want.mag) fails.push(name); await p.close(); };
await run('first host works', ['fastly'], { tried: 'fastly', mag: true });
await run('first host refuses', ['cdn'], { tried: 'fastly>cdn', mag: true });
await run('all refuse', [], { tried: 'fastly>cdn>gcore', mag: false });
await b.close(); if (fails.length) { console.error('FAIL', fails.join('; ')); process.exit(1); } console.log('PASS loader hosts');
