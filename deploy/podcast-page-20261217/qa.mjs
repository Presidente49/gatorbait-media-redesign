// Functional QA of the candidate embeds on the live page (route-intercept fixture). usage: node qa.mjs [outDir]
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path';
const D = path.dirname(new URL(import.meta.url).pathname), OUT = process.argv[2] || path.join(D, 'results');
const rd = f => fs.readFileSync(path.join(D, f), 'utf8'), esc = s => JSON.stringify(s).slice(1, -1);
const SWAPS = [['live/390d4907-rev4.html', 'candidate/390d4907.html'], ['live/cc6bc2c2-rev5.html', 'candidate/cc6bc2c2.html']].map(([a, b]) => [rd(a), rd(b)]);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const out = [];
for (const w of [320, 390, 430, 1366]) {
  const c = await b.newContext(w < 821 ? { ...devices['iPhone 13'], viewport: { width: w, height: 900 } } : { viewport: { width: w, height: 900 } });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  await p.route(/the-buddy-martin-show/, async r => { if (r.request().resourceType() !== 'document') return r.continue(); const resp = await r.fetch(); let t = await resp.text(); for (const [o, n] of SWAPS) for (const [x, y] of [[o, n], [esc(o), esc(n)]]) if (t.includes(x)) t = t.split(x).join(y); r.fulfill({ response: resp, body: t }); });
  await p.goto('https://www.gatorbaitmedia.com/the-buddy-martin-show?qa=' + Date.now(), { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#gbm-podcast-sec li.ep', { timeout: 45000 });
  await p.waitForTimeout(6000);
  const r = await p.evaluate(() => {
    const q = s => document.querySelectorAll(s), links = [...q('a')].map(a => a.href);
    const ld = [...q('script[type="application/ld+json"]')].map(s => { try { return JSON.parse(s.text) } catch { return null } }).filter(Boolean);
    const ps = ld.find(x => x['@type'] === 'PodcastSeries'), bc = ld.find(x => x['@type'] === 'BreadcrumbList');
    return { showpage: q('#gbm-showpage').length, h1: q('#gbm-showpage h1').length, thumbs: q('#gbm-showpage .s-th img').length, thumbAlts: [...q('#gbm-showpage .s-th img')].map(i => i.getAttribute('alt')).filter(a => a !== '').length, thumbSrc: [...new Set([...q('#gbm-showpage .s-th img')].map(i => i.src.split('/').pop()))], sections: [...q('#gbm-showpage h2.s-h')].map(h => h.textContent), podcastSecs: q('#gbm-podcast-sec').length, eps: q('#gbm-podcast-sec li.ep').length, count: document.querySelector('#gbm-podcast-sec .pd-n')?.textContent,
      years: [...q('#gbm-podcast-sec button.yr')].map(b => b.textContent), apple: links.some(l => l.includes('podcasts.apple.com/us/podcast/id1321645302')), soundcloud: links.some(l => l.includes('soundcloud.com/the_buddy_martin_show')), ytLive: links.some(l => l.includes('@TheBuddyMartinShow/live')), ytChan: links.some(l => l.endsWith('@TheBuddyMartinShow')),
      psEpisodes: ps && ps.episode && ps.episode.length, epType: ps && ps.episode && ps.episode[0]['@type'], bcItems: bc && bc.itemListElement.length, ldCount: ld.length, title: document.title,
      iframes: [...q('iframe')].map(f => f.src.slice(0, 70)), nativeYt: [...q('iframe[data-gbm-yt]')].length, overflow: document.documentElement.scrollWidth - innerWidth,
      fonts: [...new Set([...q('#gbm-showpage h1,#gbm-showpage p,#gbm-podcast-sec h3,#gbm-podcast-sec button')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '')))],
      minTap: Math.min(...[...q('#gbm-podcast-sec button,#gbm-showpage .s-btn')].map(e => e.getBoundingClientRect()).filter(r => r.height).map(r => Math.round(r.height))) };
  });
  // search + year filter
  await p.fill('#pd-q', 'gators'); await p.waitForTimeout(300); const searched = await p.textContent('#gbm-podcast-sec .pd-n');
  await p.fill('#pd-q', ''); const yr = await p.locator('#gbm-podcast-sec button.yr').nth(1).textContent(); await p.locator('#gbm-podcast-sec button.yr').nth(1).click(); await p.waitForTimeout(300); const yFilt = await p.textContent('#gbm-podcast-sec .pd-n');
  await p.locator('#gbm-podcast-sec button.yr').nth(0).click();
  await p.locator('#gbm-podcast-sec .more').click(); const after = await p.locator('#gbm-podcast-sec li.ep').count();
  await p.evaluate(() => document.getElementById('gbm-podcast-sec').scrollIntoView()); await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, `qa-podcast-${w}.png`) });
  await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: path.join(OUT, `qa-top-${w}.png`) });
  await p.evaluate(() => document.querySelector('#gbm-showpage .s-feat').scrollIntoView()); await p.waitForTimeout(800); await p.screenshot({ path: path.join(OUT, `qa-latest-${w}.png`) });
  out.push({ w, ...r, searched, yr, yFilt, afterMore: after, errs });
  await c.close();
}
fs.writeFileSync(path.join(OUT, 'qa.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
await b.close();
