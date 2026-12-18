#!/usr/bin/env node
// Builds sports-live/section-module.js from sports-live/src/section-module.js (ASCII only, build id = sha256 of the source, first 8 hex).
//   node tools/sections/build-section.mjs [--check]     --check fails when the committed bundle is stale
import fs from 'node:fs';
import crypto from 'node:crypto';
const SRC = 'sports-live/src/section-module.js', OUT = 'sports-live/section-module.js';
const src = fs.readFileSync(SRC, 'utf8');
const build = crypto.createHash('sha256').update(src).digest('hex').slice(0, 8);
const ascii = src.replace('__BUILD__', build).replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (cur !== ascii) { console.error('section-module.js is stale: run node tools/sections/build-section.mjs'); process.exit(1); }
  console.log('section-module.js is current, build', build); process.exit(0);
}
fs.writeFileSync(OUT, ascii);
console.log(OUT, ascii.length, 'chars, build', build);
