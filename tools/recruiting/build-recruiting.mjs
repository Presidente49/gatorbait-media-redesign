#!/usr/bin/env node
// Builds sports-live/recruiting-tracker.js from sports-live/src/recruiting-tracker.{js,css} with validated snapshots of
// recruiting/recruits.json and recruiting/portal.json (the Transfer Portal section) inlined as the offline fallback. The live
// page re-fetches both JSON files from GitHub Pages, so a merged data change shows without touching Wix.
// Run from the repo root: node tools/recruiting/build-recruiting.mjs [--check]
import fs from 'node:fs';
import crypto from 'node:crypto';
import { validate } from './validate.mjs';
import { validatePortal, PORTAL } from './validate-portal.mjs';

export const OUT = 'sports-live/recruiting-tracker.js';
export const MAX_BUNDLE_CHARS = 150000; // the roster bundle is about 63,000; this one must stay a light page

// The portal file the page carries: valid under the desk rules and never a test fixture.
export function checkPortal(portal) {
  const errors = validatePortal(portal);
  if (portal && portal.meta && portal.meta.fixture) errors.push('meta.fixture: a test fixture is not portal data');
  if (errors.length) throw new Error(`${PORTAL} failed validation:\n- ` + errors.join('\n- '));
  return portal;
}

export function build() {
  const data = JSON.parse(fs.readFileSync('recruiting/recruits.json', 'utf8'));
  const errors = validate(data);
  if (errors.length) throw new Error('recruits.json failed validation:\n- ' + errors.join('\n- '));
  const portal = checkPortal(JSON.parse(fs.readFileSync(PORTAL, 'utf8')));
  const src = fs.readFileSync('sports-live/src/recruiting-tracker.js', 'utf8');
  const css = fs.readFileSync('sports-live/src/recruiting-tracker.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,>])\s*/g, '$1').trim();
  // The snapshots carry only what the page shows: no nulls, no stars, no working notes, no unconfirmed signing dates.
  // The page applies the same DROP pattern to live data, so the pattern is read from the page source: one list, not two.
  const drop = /var DROP = \/(.+?)\/;/.exec(src);
  if (!drop) throw new Error('DROP pattern not found in sports-live/src/recruiting-tracker.js');
  const DROP = new RegExp(drop[1]);
  const slim = (k, v) => (v === null || DROP.test(k) ? undefined : v);
  const snap = JSON.stringify(data, slim);
  const psnap = JSON.stringify(portal, slim);
  for (const marker of ['/*RECRUITS*/null/*RECRUITS-END*/', '/*PORTAL*/null/*PORTAL-END*/', "'__CSS__'", '__BUILD__']) {
    if (!src.includes(marker)) throw new Error(`${marker} not found in sports-live/src/recruiting-tracker.js`);
  }
  const build = crypto.createHash('sha256').update(src + css + snap + psnap).digest('hex').slice(0, 8);
  const out = src.replace('/*RECRUITS*/null/*RECRUITS-END*/', () => '/*RECRUITS*/' + snap + '/*RECRUITS-END*/')
    .replace('/*PORTAL*/null/*PORTAL-END*/', () => '/*PORTAL*/' + psnap + '/*PORTAL-END*/')
    .replace("'__CSS__'", () => JSON.stringify(css)).replace('__BUILD__', build);
  // ASCII-only output so the bundle renders the same whatever charset the host page declares.
  const ascii = out.replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  if (ascii.length > MAX_BUNDLE_CHARS) throw new Error(`bundle is ${ascii.length} chars, over the ${MAX_BUNDLE_CHARS} cap`);
  return { text: ascii, build, rows: data.recruits.length, portalRows: ['leaving', 'coming', 'targets'].reduce((n, g) => n + portal[g].length, 0) };
}

if (process.argv[1] && process.argv[1].endsWith('build-recruiting.mjs')) {
  const b = build();
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== b.text) { console.error(`${OUT} is stale: run node tools/recruiting/build-recruiting.mjs`); process.exit(1); }
    console.log(`${OUT} is current (${b.text.length} chars, build ${b.build})`);
  } else {
    fs.writeFileSync(OUT, b.text);
    console.log(OUT, b.text.length, 'chars; rows', b.rows, 'portal rows', b.portalRows, 'build', b.build);
  }
}
