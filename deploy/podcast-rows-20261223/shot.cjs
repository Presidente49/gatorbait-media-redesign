const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs');
const srv = http.createServer((q, r) => { if (q.url.startsWith('/show-podcast.js')) { r.setHeader('content-type', 'text/javascript'); r.end(fs.readFileSync('show-podcast.js')) } else { r.setHeader('content-type', 'text/html'); r.end(fs.readFileSync('test.html')) } }).listen(8765);
(async () => {
const b = await chromium.launch();
for (const w of [320, 390, 430, 1366]) {
  const p = await b.newPage({ viewport: { width: w, height: 1400 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.route('**/episodes.json', rt => rt.fulfill({ contentType: 'application/json', body: fs.readFileSync('/tmp/claude-0/eps.json') }));
  await p.route('**/*.mp3', rt => rt.abort());
  await p.goto('http://localhost:8765/the-buddy-martin-show'); await p.waitForSelector('#gbm-podcast-sec li.ep'); await p.waitForTimeout(900);
  const m = await p.evaluate(() => ({ ov: document.documentElement.scrollWidth - innerWidth, rows: document.querySelectorAll('#gbm-podcast-sec li.ep').length, btn: [...document.querySelectorAll('#gbm-podcast-sec button.pl')].slice(0, 3).map(x => x.textContent + ':' + Math.round(x.getBoundingClientRect().width) + 'x' + Math.round(x.getBoundingClientRect().height)), fonts: [...new Set([...document.querySelectorAll('#gbm-podcast-sec *')].map(e => getComputedStyle(e).fontFamily.split(',')[0]))], title: document.title, desc: document.querySelector('meta[name=description]')?.content.length }));
  await p.screenshot({ path: `pod-${w}.png`, clip: { x: 0, y: 0, width: w, height: 1400 } });
  await p.click('#gbm-podcast-sec li.ep:nth-child(2) button.pl'); await p.waitForTimeout(300);
  const on = await p.evaluate(() => ({ on: document.querySelectorAll('li.ep.on').length, audio: document.querySelectorAll('li.ep audio').length, label: document.querySelector('li.ep.on button.pl b').textContent }));
  await p.click('#gbm-podcast-sec li.ep:nth-child(3) h3.t'); await p.waitForTimeout(200);
  const on2 = await p.evaluate(() => ({ on: document.querySelectorAll('li.ep.on').length, audio: document.querySelectorAll('li.ep audio').length, second: document.querySelector('li.ep:nth-child(2) button.pl b').textContent }));
  if (w === 390) await p.screenshot({ path: 'pod-390-playing.png', clip: { x: 0, y: 500, width: 390, height: 800 } });
  await p.fill('#pd-q', 'georgia'); await p.waitForTimeout(200);
  const srch = await p.evaluate(() => ({ n: document.querySelector('.pd-n').textContent, newCards: document.querySelectorAll('li.ep.new').length }));
  await p.click('.more').catch(() => {});
  console.log(w, JSON.stringify({ m, on, on2, srch, errs })); await p.close();
}
await b.close(); srv.close(); })();
