import fs from 'node:fs'; import zlib from 'node:zlib'; import assert from 'node:assert/strict';
import { parseLivePage } from './live-now.js';
const f = (n) => zlib.gunzipSync(fs.readFileSync(new URL('../fixtures/' + n + '.gz', import.meta.url))).toString('utf8');
const on = parseLivePage(f('live-on-layoutB.html'));
assert.equal(on.live, true); assert.equal(on.videoId, '4mtQLup8NdY'); assert.match(on.title, /Who They/);
for (const n of ['upcoming-waiting-room.html', 'no-stream-channel-page.html']) { const r = parseLivePage(f(n)); assert.equal(r.live, false, n + ' ' + r.why); }
assert.equal(parseLivePage('').live, false); assert.equal(parseLivePage('x'.repeat(9000)).live, false);
console.log('parse tests ok:', JSON.stringify({ on: on.why, up: parseLivePage(f('upcoming-waiting-room.html')).why, none: parseLivePage(f('no-stream-channel-page.html')).why }));
