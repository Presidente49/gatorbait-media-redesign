const http=require('http'),fs=require('fs'),z=require('zlib');const {chromium}=require('playwright');
const D=__dirname+'/../';const feed=z.gzipSync(fs.readFileSync(D+'feed.xml'));
const q={params:{[z.constants.BROTLI_PARAM_QUALITY]:3}};
const variants=process.argv[2].split(','),N=+process.argv[3]||3,shot=process.argv[4];
const docs={};for(const v of variants)docs[v]=z.brotliCompressSync(fs.readFileSync(D+(v==='base'?'home.html':'v_'+v+'.html')),q);
let cur='base';
const srv=http.createServer((r,s)=>{const p=r.url.split('?')[0];
 if(p==='/'){setTimeout(()=>{s.writeHead(200,{'content-type':'text/html; charset=utf-8','content-encoding':'br','cache-control':'no-store'});s.end(docs[cur])},90);return}
 if(p==='/blog-feed.xml'){setTimeout(()=>{s.writeHead(200,{'content-type':'text/xml','content-encoding':'gzip','cache-control':'no-store'});s.end(feed)},300);return}
 s.writeHead(404);s.end()});
const med=a=>[...a].sort((x,y)=>x-y)[a.length>>1];
srv.listen(8791,'127.0.0.1',async()=>{
 const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'127.0.0.1,localhost'}:undefined});
 const R={};
 for(let i=0;i<N;i++)for(const v of variants){cur=v;
  const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36'});
  const p=await c.newPage();const net=[],fail=[];
  await p.route(/gatorbaitmedia\.com|google-analytics|googletagmanager|doubleclick|googlesyndication|facebook|frog\.wix|panorama|sentry|wixapis\.com/,r=>r.abort());
  await p.route(/.*/,r=>r.request().method()==='GET'?r.fallback():r.abort());
  p.on('requestfailed',r=>fail.push(r.url().slice(0,90)+' '+(r.failure()||{}).errorText));
  await p.addInitScript(()=>{window.__m={lcp:[],cls:0,sh:[]};new PerformanceObserver(l=>l.getEntries().forEach(e=>__m.lcp.push([Math.round(e.startTime),e.size,e.element?e.element.tagName+'.'+e.element.className+'#'+e.element.id+' in '+(e.element.closest('section,header,aside,div[id]')||{}).className+'|'+(e.element.closest('[id]')||{}).id:'-',e.url.slice(-120),Math.round(e.loadTime),(e.element&&e.element.textContent||'').slice(0,50)]))).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput){__m.cls+=e.value;__m.sh.push([Math.round(e.startTime),+e.value.toFixed(4),e.sources.slice(0,3).map(s=>s.node&&(s.node.id||s.node.className||s.node.nodeName))])}})).observe({type:'layout-shift',buffered:true});document.addEventListener('gbm:gazette-ready',()=>__m.mount=Math.round(performance.now()))});
  const s=await c.newCDPSession(p);await s.send('Network.enable');await s.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6e6/8,uploadThroughput:750e3/8});await s.send('Emulation.setCPUThrottlingRate',{rate:4});
  await p.goto('http://127.0.0.1:8791/',{waitUntil:'commit'});await p.waitForTimeout(17000);
  const m=await p.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0],r=performance.getEntriesByType('resource');const f=r.filter(x=>/blog-feed/.test(x.name)).map(x=>[Math.round(x.startTime),Math.round(x.responseEnd)]);return{...__m,fcp:Math.round((performance.getEntriesByName('first-contentful-paint')[0]||{}).startTime),docEnd:Math.round(n.responseEnd),dcl:Math.round(n.domContentLoadedEventStart),load:Math.round(n.loadEventStart),feeds:f,res:r.map(x=>[Math.round(x.startTime),Math.round(x.responseEnd),x.initiatorType,x.renderBlockingStatus,x.transferSize,x.name.slice(0,60)+'..'+x.name.slice(-60)])}});
  (R[v]=R[v]||[]).push(m);const L=m.lcp[m.lcp.length-1]||[];
  console.log(v,'FCP',m.fcp,'mount',m.mount,'DCL',m.dcl,'docEnd',m.docEnd,'LCP',JSON.stringify(L),'CLS',m.cls.toFixed(4),'feeds',JSON.stringify(m.feeds));
  if(i===0){fs.writeFileSync(__dirname+'/'+v+'.json',JSON.stringify({m,fail},null,1));if(shot)await p.screenshot({path:__dirname+'/'+v+'.png'})}
  await c.close()}
 for(const v of variants)console.log('MEDIAN',v,'FCP',med(R[v].map(m=>m.fcp)),'mount',med(R[v].map(m=>m.mount||99999)),'DCL',med(R[v].map(m=>m.dcl)),'LCP',med(R[v].map(m=>(m.lcp[m.lcp.length-1]||[99999])[0])));
 await b.close();srv.close()});
