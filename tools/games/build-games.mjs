#!/usr/bin/env node
// Builds sports-live/game-widget.js from sports-live/src/game.{js,css}, and the Wix loader embed from
// deploy/game-pages-20261218/loader.template.html.
//   node tools/games/build-games.mjs                 build the widget bundle
//   node tools/games/build-games.mjs --check         fail if the bundle is stale or does not parse
//   node tools/games/build-games.mjs --pin <40-hex>  also write deploy/game-pages-20261218/loader.html pinned to that commit,
//                                                    with SHA-384 SRI for the bundle and for sports-live/game-data/index.json
//                                                    (index.json carries the SRI of every game file, so the chain is covered end to end)
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (p) => readFileSync(join(repo, p), 'utf8');
const args = process.argv.slice(2), check = args.includes('--check'), pin = args.includes('--pin') ? args[args.indexOf('--pin') + 1] : '';
const css = read('sports-live/src/game.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '').trim();
const src = read('sports-live/src/game.js').replace(/^\/\*[\s\S]*?\*\/\n/, '');
const build = createHash('sha1').update(css + src).digest('hex').slice(0, 8);
const ascii = (s) => s.replace(/[\u0080-\uffff]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
export const bundle = ascii(`/* GatorBait Florida game page module v1, build ${build}. BUILT FILE: edit sports-live/src/game.{js,css}, then run node tools/games/build-games.mjs */\n` + src.replace("'__CSS__'", () => JSON.stringify(css)));
try { new vm.Script(bundle); } catch (e) { console.error('FAIL bundle does not parse:', e.message); process.exit(1); }
const out = join(repo, 'sports-live/game-widget.js');
if (check) {
  if (!existsSync(out) || readFileSync(out, 'utf8') !== bundle) { console.error('FAIL sports-live/game-widget.js is stale; run node tools/games/build-games.mjs'); process.exit(1); }
  console.log(`OK bundle current (build ${build}, ${Buffer.byteLength(bundle)} bytes)`);
} else { writeFileSync(out, bundle); console.log(`wrote sports-live/game-widget.js build ${build} ${Buffer.byteLength(bundle)} bytes`); }

export const sri = (buf) => 'sha384-' + createHash('sha384').update(buf).digest('base64');
if (pin) {
  if (!/^[0-9a-f]{40}$/.test(pin)) { console.error('FAIL --pin needs a full 40-hex commit'); process.exit(1); }
  const tpl = read('deploy/game-pages-20261218/loader.template.html');
  const loader = tpl.replace(/__SHA__/g, pin).replace('__BUNDLE_INT__', sri(readFileSync(out))).replace('__INDEX_INT__', sri(readFileSync(join(repo, 'sports-live/game-data/index.json'))));
  if (loader.length > 14500) { console.error('FAIL loader is ' + loader.length + ' chars (cap 15,000)'); process.exit(1); }
  writeFileSync(join(repo, 'deploy/game-pages-20261218/loader.html'), loader); console.log(`wrote deploy/game-pages-20261218/loader.html (${loader.length} chars) pinned to ${pin.slice(0, 8)}`);
}
