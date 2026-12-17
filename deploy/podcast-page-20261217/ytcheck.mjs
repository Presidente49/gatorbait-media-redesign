// Unthrottled: every youtube.com / googlevideo request (all frames) in the first 12 s, before vs after.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path';
const D = path.dirname(new URL(import.meta.url).pathname), rd = f => fs.readFileSync(path.join(D, f), 'utf8'), esc = s => JSON.stringify(s).slice(1, -1);
const SW = [['live/390d4907-rev4.html', 'candidate/390d4907.html'], ['live/cc6bc2c2-rev5.html', 'candidate/cc6bc2c2.html']].map(([a, b]) => [rd(a), rd(b)]);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const out = {};
for (const mode of ['before', 'after']) { const c = await b.newContext({ viewport: { width: 1366, height: 900 } }), p = await c.newPage(); let n = 0, kb = 0;
  if (mode === 'after') await p.route(/the-buddy-martin-show/, async r => { if (r.request().resourceType() !== 'document') return r.continue(); const resp = await r.fetch(); let t = await resp.text(); for (const [o, nw] of SW) for (const [x, y] of [[o, nw], [esc(o), esc(nw)]]) t = t.split(x).join(y); r.fulfill({ response: resp, body: t }); });
  p.on('response', async r => { if (/youtube\.com|googlevideo/.test(r.url())) { n++; try { kb += (await r.body()).length } catch {} } });
  await p.goto('https://www.gatorbaitmedia.com/the-buddy-martin-show?yt=' + Date.now(), { waitUntil: 'commit' }); await p.waitForTimeout(12000); out[mode] = { requests: n, kb: Math.round(kb / 1024) }; await c.close(); }
console.log(JSON.stringify(out)); fs.writeFileSync(path.join(D, 'results/youtube.json'), JSON.stringify(out)); await b.close();
