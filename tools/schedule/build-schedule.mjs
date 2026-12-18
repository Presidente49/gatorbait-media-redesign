#!/usr/bin/env node
// Builds sports-live/schedule-widget.js from sports-live/src/schedule.{js,css}, and the Wix loader embed from
// deploy/schedules-20261218/loader.template.html.
//   node tools/schedule/build-schedule.mjs                 build the widget bundle
//   node tools/schedule/build-schedule.mjs --check         fail if the bundle is stale or does not parse
//   node tools/schedule/build-schedule.mjs --pin <40-hex>  also write deploy/schedules-20261218/loader.html pinned to that commit,
//                                                          with SHA-384 SRI for the bundle and every schedule-data file
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (p) => readFileSync(join(repo, p), 'utf8');
const args = process.argv.slice(2), check = args.includes('--check'), pin = args.includes('--pin') ? args[args.indexOf('--pin') + 1] : '';
const css = read('sports-live/src/schedule.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '').trim();
const src = read('sports-live/src/schedule.js').replace(/^\/\*[\s\S]*?\*\/\n/, '');
const build = createHash('sha1').update(css + src).digest('hex').slice(0, 8);
const ascii = (s) => s.replace(/[\u0080-\uffff]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
const bundle = ascii(`/* GatorBait schedule and results module v1, build ${build}. BUILT FILE: edit sports-live/src/schedule.{js,css}, then run node tools/schedule/build-schedule.mjs */\n` + src.replace("'__CSS__'", () => JSON.stringify(css)));
try { new vm.Script(bundle); } catch (e) { console.error('FAIL bundle does not parse:', e.message); process.exit(1); }
const out = join(repo, 'sports-live/schedule-widget.js');
if (check) {
  if (!existsSync(out) || readFileSync(out, 'utf8') !== bundle) { console.error('FAIL sports-live/schedule-widget.js is stale; run node tools/schedule/build-schedule.mjs'); process.exit(1); }
  console.log(`OK bundle current (build ${build}, ${Buffer.byteLength(bundle)} bytes)`);
} else { writeFileSync(out, bundle); console.log(`wrote sports-live/schedule-widget.js build ${build} ${Buffer.byteLength(bundle)} bytes`); }

export const sri = (buf) => 'sha384-' + createHash('sha384').update(buf).digest('base64');
if (pin) {
  if (!/^[0-9a-f]{40}$/.test(pin)) { console.error('FAIL --pin needs a full 40-hex commit'); process.exit(1); }
  const dataInt = {}; for (const f of readdirSync(join(repo, 'sports-live/schedule-data')).filter((n) => n.endsWith('.json') && n !== 'index.json')) dataInt[f.replace(/\.json$/, '')] = sri(readFileSync(join(repo, 'sports-live/schedule-data', f)));
  const tpl = read('deploy/schedules-20261218/loader.template.html');
  const loader = tpl.replace(/__SHA__/g, pin).replace('__BUNDLE_INT__', sri(readFileSync(out))).replace('__DATA_INT__', JSON.stringify(dataInt));
  if (loader.length > 14500) { console.error('FAIL loader is ' + loader.length + ' chars (cap 15,000)'); process.exit(1); }
  writeFileSync(join(repo, 'deploy/schedules-20261218/loader.html'), loader); console.log(`wrote deploy/schedules-20261218/loader.html (${loader.length} chars) pinned to ${pin.slice(0, 8)}`);
}
