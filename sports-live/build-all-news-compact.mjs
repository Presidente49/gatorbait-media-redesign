#!/usr/bin/env node
// Builds sports-live/all-news-compact-widget.js (the compact All News list) from sports-live/src/all-news-compact.js, and the Wix loader embed
// deploy/all-news-compact-20261201/loader.html from loader-template.html (pinned to a commit with --pin <40-hex>).
// No dependencies: the source is plain ES2017; the build collapses the embedded stylesheet, wraps the file in an IIFE and syntax-checks it.
// Usage: node sports-live/build-all-news-compact.mjs [--check] [--pin <40-hex>] [--local <url>]
//   --check  fail if the committed bundle is stale (nothing is written)
//   --local  write the loader with this bundle URL instead of the jsDelivr pin, to the file named by --out (QA only; never the deploy loader)
// CANDIDATE ONLY: nothing here is deployed. The loader must stay under 15,000 characters (Wix custom embed limit).
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..');
const read = (p) => readFileSync(join(repo, p), 'utf8');
const arg = (k) => (process.argv.includes('--' + k) ? process.argv[process.argv.indexOf('--' + k) + 1] : '');
const check = process.argv.includes('--check');
const DEPLOY = 'deploy/all-news-compact-20261201';

const src = read('sports-live/src/all-news-compact.js').replace(/^\/\*[\s\S]*?\*\/\n/, '');
const squeezed = src.replace(/(var CSS = `)([\s\S]*?)(`;)/, (_, a, css, c) => a + css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '') + c);
const build = createHash('sha1').update(squeezed).digest('hex').slice(0, 8);
const bundle = `/* GatorBait All News compact list, build ${build}. BUILT FILE: edit sports-live/src/all-news-compact.js, then run node sports-live/build-all-news-compact.mjs */\n(function () {\n'use strict';\n${squeezed}\n})();\n`;
try { new vm.Script(bundle); } catch (e) { console.error('FAIL bundle does not parse:', e.message); process.exit(1); }
const out = join(repo, 'sports-live/all-news-compact-widget.js');
if (check) {
  const cur = existsSync(out) ? readFileSync(out, 'utf8') : '';
  if (cur !== bundle) { console.error('FAIL sports-live/all-news-compact-widget.js is stale; run node sports-live/build-all-news-compact.mjs'); process.exit(1); }
  console.log(`OK bundle current (build ${build}, ${Buffer.byteLength(bundle)} bytes)`);
} else { writeFileSync(out, bundle); console.log(`wrote sports-live/all-news-compact-widget.js build ${build} ${Buffer.byteLength(bundle)} bytes`); }

const pre = read(`${DEPLOY}/loader-template.html`);
const pinFile = join(repo, `${DEPLOY}/PIN`);
const sha = arg('pin') || (existsSync(pinFile) ? readFileSync(pinFile, 'utf8').trim() : '0'.repeat(40));
if (!/^[0-9a-f]{40}$/.test(sha)) { console.error('FAIL pin must be 40 hex'); process.exit(1); }
const bundleUrl = arg('local') || `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@${sha}/sports-live/all-news-compact-widget.js`;
const loader = pre.replace('__SHA7__', sha.slice(0, 7)).replace('__BUILD__', build).replace('__BUNDLE__', bundleUrl);
try { new vm.Script(loader.match(/<script id="gbm-np-boot">([\s\S]*?)<\/script>/)[1]); } catch (e) { console.error('FAIL loader script does not parse:', e.message); process.exit(1); }
if (loader.length > 14500) { console.error('FAIL loader is ' + loader.length + ' chars (limit 14,500 here, 15,000 at Wix)'); process.exit(1); }
// djb2 fingerprint (the same one the Broadcast rollout uses to compare an embed with what was read)
let h = 5381; for (let i = 0; i < loader.length; i++) h = ((h << 5) + h + loader.charCodeAt(i)) | 0;
const fp = (h >>> 0).toString(16);
if (!check) {
  if (arg('local')) { if (!arg('out')) { console.error('FAIL --local needs --out <file>'); process.exit(1); } mkdirSync(dirname(arg('out')), { recursive: true }); writeFileSync(arg('out'), loader); }
  else { writeFileSync(join(repo, `${DEPLOY}/loader.html`), loader); if (arg('pin')) writeFileSync(pinFile, sha + '\n'); }
}
console.log(`loader ${loader.length} chars (limit 15,000), pin ${sha.slice(0, 7)}, djb2 ${fp}`);
