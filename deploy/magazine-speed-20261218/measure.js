const { chromium, devices } = require('playwright');
const fs=require('fs');
const url = 'https://www.gatorbaitmedia.com/magazine', tag = process.argv[2], rw = process.argv[3] ? require(require('path').resolve(process.argv[3])) : null;
(async () => {
  const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  if (rw) await ctx.route(u => u.pathname === '/magazine' && u.hostname==='www.gatorbaitmedia.com', async route => {
    if (route.request().resourceType()!=='document') return route.continue();
    const resp = await route.fetch(); let html = await resp.text(); const n = rw(html); if (n===html) console.log('WARN rewrite no-op');
    await route.fulfill({ response: resp, body: n }); });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6*1024*1024/8, uploadThroughput: 750*1024/8 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const reqs = {}; const t0 = Date.now();
  cdp.on('Network.requestWillBeSent', e => { reqs[e.requestId] = { url: e.request.url, t: Date.now()-t0, type: e.type }; });
  cdp.on('Network.loadingFinished', e => { if (reqs[e.requestId]) { reqs[e.requestId].bytes = e.encodedDataLength; reqs[e.requestId].end = Date.now()-t0; } });
  let loadAt=null; page.on('load', () => loadAt = Date.now()-t0);
  page.goto(url, { waitUntil: 'commit', timeout: 120000 }).catch(e=>console.log('goto',e.message));
  let coverAt=null;
  const dl=Date.now()+110000;
  while(Date.now()<dl){ const ok=await page.evaluate(()=>{const i=document.querySelector('.bk-cover img');return !!(i&&i.complete&&i.naturalWidth>0)}).catch(()=>false); if(ok){coverAt=Date.now()-t0;break;} await new Promise(r=>setTimeout(r,100)); }
  await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(()=>{});
  const idleAt = Date.now()-t0;
  const m = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, imgs: document.images.length, cs: (document.querySelector('.bk-cover img')||{}).currentSrc }));
  const list = Object.values(reqs); const tot = list.reduce((a,r)=>a+(r.bytes||0),0);
  const img = list.filter(r=>r.type==='Image').reduce((a,r)=>a+(r.bytes||0),0);
  console.log(JSON.stringify({ tag, coverVisible: coverAt, loadAt, idleAt, requests: list.length, MB:(tot/1048576).toFixed(2), imageMB:(img/1048576).toFixed(2), height: m.h, cover:m.cs&&m.cs.slice(-60) }));
  fs.writeFileSync(`reqs-${tag}.json`, JSON.stringify(list, null, 1));
  await b.close();
})();
