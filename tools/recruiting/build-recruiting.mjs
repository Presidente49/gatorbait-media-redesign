#!/usr/bin/env node
// Builds two bundles from recruiting/recruits.json (and recruiting/portal.json for the tracker):
//  - sports-live/recruiting-tracker.js from sports-live/src/recruiting-tracker.{js,css}, with validated snapshots of recruits.json and portal.json
//    inlined as the offline fallback (the Transfer Portal section and the lists). The live page re-fetches both JSON files from GitHub Pages.
//  - sports-live/recruiting-board.js (the Signee Board, Dec. 2) from sports-live/src/recruiting-board.{js,css}, with a snapshot of the 27 Signed rows
//    (portrait, class bio, ESPN rank) inlined the same way. The loader starts it beside the tracker; the tracker draws it at the top of its page.
// Run from the repo root: node tools/recruiting/build-recruiting.mjs [--check]
import fs from 'node:fs';
import crypto from 'node:crypto';
import { validate } from './validate.mjs';
import { validatePortal, PORTAL } from './validate-portal.mjs';

export const OUT = 'sports-live/recruiting-tracker.js';
export const OUT_BOARD = 'sports-live/recruiting-board.js';
export const MAX_BUNDLE_CHARS = 150000; // the roster bundle is about 63,000; this one must stay a light page
export const MAX_BOARD_CHARS = 120000; // the board adds 27 portraits' worth of facts, so it is its own bundle rather than a bigger tracker

// The portal file the page carries: valid under the desk rules and never a test fixture.
export function checkPortal(portal) {
  const errors = validatePortal(portal);
  if (portal && portal.meta && portal.meta.fixture) errors.push('meta.fixture: a test fixture is not portal data');
  if (errors.length) throw new Error(`${PORTAL} failed validation:\n- ` + errors.join('\n- '));
  return portal;
}

// Same minifier for both stylesheets: comments out, newlines and the space around { } ; , > out.
const minCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,>])\s*/g, '$1').trim();
// ASCII-only output so a bundle renders the same whatever charset the host page declares.
const ascii = (out) => out.replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
const slimNulls = (k, v) => (v === null ? undefined : v);

// What the Signee Board needs from recruits.json: the Signed 2027 rows with their portrait and bio (and the ESPN national rank, which orders the
// cards), plus the 2027 class ranks for its header chips. Nothing else travels.
export function boardSnapshot(data) {
  const rows = data.recruits.filter((r) => r.classYear === 2027 && r.status === 'Signed').map((r) => {
    const o = {};
    for (const k of ['name', 'display', 'classYear', 'status', 'signedDate', 'photo', 'bio']) if (r[k] != null) o[k] = r[k];
    o.ratings = (r.ratings || []).filter((x) => x.service === 'ESPN' && x.nationalRank != null).map((x) => ({ service: x.service, nationalRank: x.nationalRank }));
    return o;
  });
  const ranks = ((data.meta || {}).classRanks || []).filter((x) => x.classYear === 2027 && x.rank != null).map((x) => ({ service: x.service, rank: x.rank, readDate: x.readDate, classYear: x.classYear, secondhand: x.secondhand }));
  return { meta: { asOf: data.meta.asOf, classRanks: ranks }, recruits: rows };
}

export function buildBoard(data) {
  const src = fs.readFileSync('sports-live/src/recruiting-board.js', 'utf8');
  const css = minCss(fs.readFileSync('sports-live/src/recruiting-board.css', 'utf8'));
  for (const marker of ['/*BOARD*/null/*BOARD-END*/', "'__CSS__'", '__BUILD__']) {
    if (!src.includes(marker)) throw new Error(`${marker} not found in sports-live/src/recruiting-board.js`);
  }
  const snap = JSON.stringify(boardSnapshot(data), slimNulls);
  const build = crypto.createHash('sha256').update(src + css + snap).digest('hex').slice(0, 8);
  const out = src.replace('/*BOARD*/null/*BOARD-END*/', () => '/*BOARD*/' + snap + '/*BOARD-END*/').replace("'__CSS__'", () => JSON.stringify(css)).replace('__BUILD__', build);
  const text = ascii(out);
  if (text.length > MAX_BOARD_CHARS) throw new Error(`board bundle is ${text.length} chars, over the ${MAX_BOARD_CHARS} cap`);
  return { text, build, rows: JSON.parse(snap).recruits.length };
}

export function build() {
  const data = JSON.parse(fs.readFileSync('recruiting/recruits.json', 'utf8'));
  const errors = validate(data);
  if (errors.length) throw new Error('recruits.json failed validation:\n- ' + errors.join('\n- '));
  const portal = checkPortal(JSON.parse(fs.readFileSync(PORTAL, 'utf8')));
  const src = fs.readFileSync('sports-live/src/recruiting-tracker.js', 'utf8');
  const css = minCss(fs.readFileSync('sports-live/src/recruiting-tracker.css', 'utf8'));
  // The snapshots carry only what the page shows: no nulls, no working notes, no unconfirmed signing dates, and none of the Signee Board's
  // portraits and bios (its own bundle carries them). The page applies the same DROP pattern to live data, so the pattern is read from the page source: one list, not two.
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
  const text = ascii(out);
  if (text.length > MAX_BUNDLE_CHARS) throw new Error(`bundle is ${text.length} chars, over the ${MAX_BUNDLE_CHARS} cap`);
  return { text, build, rows: data.recruits.length, portalRows: ['leaving', 'coming', 'targets'].reduce((n, g) => n + portal[g].length, 0), board: buildBoard(data) };
}

if (process.argv[1] && process.argv[1].endsWith('build-recruiting.mjs')) {
  const b = build();
  const sha = (t) => crypto.createHash('sha256').update(t).digest('hex');
  if (process.argv.includes('--check')) {
    for (const [file, text, tag] of [[OUT, b.text, b.build], [OUT_BOARD, b.board.text, b.board.build]]) {
      if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) { console.error(`${file} is stale: run node tools/recruiting/build-recruiting.mjs`); process.exit(1); }
      console.log(`${file} is current (${text.length} chars, build ${tag})`);
    }
  } else {
    fs.writeFileSync(OUT, b.text);
    fs.writeFileSync(OUT_BOARD, b.board.text);
    console.log(OUT, b.text.length, 'chars; rows', b.rows, 'portal rows', b.portalRows, 'build', b.build, 'sha256', sha(b.text));
    console.log(OUT_BOARD, b.board.text.length, 'chars; signee rows', b.board.rows, 'build', b.board.build, 'sha256', sha(b.board.text));
  }
}
