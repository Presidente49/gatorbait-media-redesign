#!/usr/bin/env node
// node tools/sections/make-loader.mjs <40-hex commit sha> [out.html]
// Writes the one Wix loader embed for every sport that has data. Needs sports-live/section-module.js and sports-live/section-data/<sport>.json
// committed at that sha: SRI (sha384) of the bundle and of each JSON file is computed from the local files, which must equal the committed bytes.
import fs from 'node:fs';
import crypto from 'node:crypto';
import { SPORTS } from './sports.mjs';
const [, , sha, out] = process.argv;
if (!/^[0-9a-f]{40}$/.test(sha || '')) { console.error('usage: make-loader.mjs <40-hex-sha> [out]'); process.exit(1); }
const sri = (f) => 'sha384-' + crypto.createHash('sha384').update(fs.readFileSync(f)).digest('base64');
const cfg = {};
for (const [k, s] of Object.entries(SPORTS)) {
  const f = `sports-live/section-data/${k}.json`; if (!fs.existsSync(f)) continue;
  cfg[k] = { route: s.page, sha, hosts: ['cdn', 'gcore', 'fastly'], dataSri: sri(f) };
}
const html = fs.readFileSync('deploy/sections-20261218/loader.template.html', 'utf8').replace('__CFG__', JSON.stringify(cfg)).replace(/__SHA__/g, sha).replace('__BSRI__', sri('sports-live/section-module.js'));
if (html.length >= 15000) throw new Error('loader over 15,000 chars: ' + html.length);
console.error(`loader chars ${html.length}, sports ${Object.keys(cfg).join(', ')}, sha occurrences ${html.split(sha).length - 1}`);
if (out) fs.writeFileSync(out, html); else process.stdout.write(html);
