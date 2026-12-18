#!/usr/bin/env node
// Builds sports-live/news-front-widget.js (the GatorBait News newspaper front page, one category page only) from sports-live/src/news-front.js.
// Prints the sha384 SRI value the loader uses. No dependencies. Usage: node sports-live/build-news-front.mjs [--check]
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(repo, 'sports-live/src/news-front.js'), 'utf8').replace(/^\/\*[\s\S]*?\*\/\n/, '');
const squeezed = src.replace(/(var CSS = `)([\s\S]*?)(`;)/, (_, a, css, c) => a + css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '') + c);
const build = createHash('sha1').update(squeezed).digest('hex').slice(0, 8);
const bundle = `/* GatorBait News front page, build ${build}. BUILT FILE: edit sports-live/src/news-front.js, then run node sports-live/build-news-front.mjs */\n(function () {\n'use strict';\n${squeezed}\n})();\n`;
try { new vm.Script(bundle); } catch (e) { console.error('FAIL bundle does not parse:', e.message); process.exit(1); }
const out = join(repo, 'sports-live/news-front-widget.js');
if (process.argv.includes('--check')) {
  if ((existsSync(out) ? readFileSync(out, 'utf8') : '') !== bundle) { console.error('FAIL bundle is stale'); process.exit(1); }
} else writeFileSync(out, bundle);
const sri = 'sha384-' + createHash('sha384').update(bundle).digest('base64');
console.log(`build ${build} ${Buffer.byteLength(bundle)} bytes ${sri}`);
