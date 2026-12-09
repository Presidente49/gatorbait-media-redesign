#!/usr/bin/env node
// Before any PATCH: prove jsDelivr serves exactly the committed bundle at the pinned commit, and print the loader's length and djb2 fingerprint.
// Usage: node verify-pin.mjs [<40-hex sha>]   (defaults to deploy/all-news-compact-20261201/PIN)
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const repo = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const dir = join(repo, 'deploy/all-news-compact-20261201');
const sha = process.argv[2] || readFileSync(join(dir, 'PIN'), 'utf8').trim();
if (!/^[0-9a-f]{40}$/.test(sha)) { console.error('FAIL pin must be 40 hex'); process.exit(1); }
const url = `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@${sha}/sports-live/all-news-compact-widget.js`;
const remote = execFileSync('curl', ['-sS', '-m', '60', '-L', '--fail', url], { maxBuffer: 8 * 1024 * 1024 });
const local = readFileSync(join(repo, 'sports-live/all-news-compact-widget.js'));
const h = (b) => createHash('sha1').update(b).digest('hex');
console.log('jsDelivr', remote.length, 'bytes sha1', h(remote), '\nlocal   ', local.length, 'bytes sha1', h(local));
if (h(remote) !== h(local)) { console.error('FAIL jsDelivr does not serve the committed bundle at ' + sha); process.exit(1); }
const loader = readFileSync(join(dir, 'loader.html'), 'utf8');
if (!loader.includes('@' + sha + '/sports-live/all-news-compact-widget.js')) { console.error('FAIL loader.html is not pinned to ' + sha + '; run: node sports-live/build-all-news-compact.mjs --pin ' + sha); process.exit(1); }
let x = 5381; for (let i = 0; i < loader.length; i++) x = ((x << 5) + x + loader.charCodeAt(i)) | 0;
console.log(`OK pin ${sha.slice(0, 7)} serves the bundle; loader.html ${loader.length} chars, djb2 ${(x >>> 0).toString(16)} (limit 15,000)`);
