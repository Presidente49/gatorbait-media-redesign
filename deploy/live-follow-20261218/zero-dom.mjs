// Proof that NOT live renders zero DOM nodes. A blank fixture page; control vs loader; many "not live" Worker answers, incl. errors.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict';
const D = path.dirname(new URL(import.meta.url).pathname);
const loader = fs.readFileSync(path.join(D, 'candidate/embed-local.html'), 'utf8');
const page = (withLoader) => `<!doctype html><html><head><meta charset=utf-8><title>t</title>${withLoader ? loader : ''}</head><body><main><h1>Blank</h1><p>x</p></main></body></html>`;
const CASES = {
  'live:false': r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"live":false}' }),
  'flag-off': r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"live":false,"src":"flag-off"}' }),
  '503 could not tell': r => r.fulfill({ status: 503, contentType: 'application/json', body: '{"live":false,"error":1}' }),
  'network failure': r => r.abort('failed'),
  'garbage json': r => r.fulfill({ status: 200, contentType: 'application/json', body: 'not json' }),
  'html 200': r => r.fulfill({ status: 200, contentType: 'text/html', body: '<h1>hi</h1>' }),
  'live:true no id': r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"live":true}' }),
  'live:true bad id': r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"live":true,"videoId":"<script>"}' }),
  'live:"true" string': r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"live":"true","videoId":"4mtQLup8NdY"}' }),
  'empty object': r => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }),
};
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const res = [];
for (const [name, h] of Object.entries(CASES)) {
  const pg = await (await b.newContext()).newPage(); let bundleReq = 0, workerReq = 0, added = [];
  await pg.route('https://example.test/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: page(!r.request().url().includes('control')) }));
  await pg.route(/live-now\.gatorbaitmedia\.workers\.dev/, r => { workerReq++; return h(r); });
  await pg.route(/jsdelivr\.net/, r => { bundleReq++; return r.abort(); });
  await pg.clock.install();
  await pg.addInitScript(() => { window.__added = []; window.addEventListener('load', () => new MutationObserver(m => m.forEach(x => x.addedNodes.forEach(n => window.__added.push(n.nodeName + '#' + (n.id || '')))))
    .observe(document, { childList: true, subtree: true, characterData: false })); });
  await pg.goto('https://example.test/control'); const base = await pg.evaluate(() => document.querySelectorAll('*').length);
  await pg.goto('https://example.test/page');
  await pg.clock.runFor(2000); await pg.clock.runFor(200000);       // idle start, then 3+ polls
  const r = await pg.evaluate(() => ({ n: document.querySelectorAll('*').length, ours: [...document.querySelectorAll('[id^=gbm-lf]')].map(e => e.id), added: window.__added, head: document.head.children.length, body: document.body.children.length }));
  // loader adds exactly one node vs control: its own <script> (inside the embed HTML)
  assert.equal(r.n, base + 1, name + ': node count ' + r.n + ' vs control ' + base);
  assert.deepEqual(r.ours, ['gbm-lf-loader'], name); assert.equal(bundleReq, 0, name + ': bundle must not load');
  assert.deepEqual(r.added, [], name + ' nodes added after load: ' + r.added.join());
  res.push({ case: name, workerCalls: workerReq, nodesVsControl: r.n - base, bundleRequests: bundleReq, ourNodes: r.ours.length });
  await pg.context().close();
}
await b.close();
fs.writeFileSync(path.join(D, 'results/zero-dom.json'), JSON.stringify(res, null, 1)); console.table(res); console.log('ZERO-DOM OK');
