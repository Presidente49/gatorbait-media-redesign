#!/usr/bin/env node
// Makes GatorBait thumbnails from one small JSON file. See skills/gatorbait-thumbnails/SKILL.md.
// Usage: node tools/thumbnails/make.mjs <spec.json> [output folder]
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath,pathToFileURL} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
export function check(s){
  const bad=[],words=(s.lines||[]).map(l=>l.text||l).join(' ').trim().split(/\s+/).filter(Boolean);
  if(!['person','scene','board'].includes(s.layout))bad.push('layout must be person, scene or board');
  if(!words.length||words.length>5)bad.push(`headline has ${words.length} words; use 1 to 5`);
  if((s.lines||[]).length>2)bad.push('use one or two headline lines');
  if((s.lines||[]).filter(l=>l.hot).length>1)bad.push('only one line may be orange');
  if((s.plate||'').split(/\s+/).filter(Boolean).length>4)bad.push('plate is longer than 4 words');
  if(s.layout!=='board'){
    if(!s.photo)bad.push('person and scene layouts need a real photo');
    if(!s.credit)bad.push('photo has no credit');
    if(s.layout==='person'&&!(Array.isArray(s.face)&&s.face.length===4))bad.push('person layout needs face: [left, top, right, bottom] as fractions of the photo');
    if(!s.photoDate||!s.photoEvent)bad.push('record photoDate and photoEvent');
  }
  if(s.photoDate==='2026-09-26'||/ole miss/i.test(s.photoEvent||''))bad.push('Ole Miss game photos are not allowed (Nov. 8, 2026)');
  if(/["“”]/.test(words.join(' '))&&!s.quoteSource)bad.push('a quote needs quoteSource');
  return bad;
}
async function main(){
  const file=path.resolve(process.argv[2]||''),s=JSON.parse(fs.readFileSync(file,'utf8')),bad=check(s);
  if(bad.length){console.error('FAIL\n- '+bad.join('\n- '));process.exit(1)}
  const out=path.resolve(process.argv[3]||path.dirname(file));fs.mkdirSync(out,{recursive:true});
  const {chromium}=createRequire(import.meta.url)('playwright');
  const b=await chromium.launch(),name=path.basename(file,'.json');let fail=0;
  const url=p=>p&&pathToFileURL(path.resolve(path.dirname(file),p)).href;
  for(const [kind,w,h] of [['wide',1920,1080],['tall',1080,1920]]){
    const p=await b.newPage({viewport:{width:w,height:h}});await p.goto(pathToFileURL(path.join(here,'thumb.html')).href);
    const r=await p.evaluate(async({s,kind,w,h,photo,cut})=>{let face=null;
      const $=i=>document.getElementById(i),t=$('t'),v={...s,...(s[kind]||{})};t.className=kind+' '+s.layout;t.style.cssText=`--w:${w}px;--h:${h}px;--col:${v.column||(s.layout==='scene'?1560:1000)}px`;
      const put=(el,src)=>{if(!src)return;el.style.backgroundImage=`url("${src}")`;el.style.backgroundSize=`${(v.zoom||1)*100}% auto`;el.style.backgroundPosition=`${v.x??50}% ${v.y??50}%`};
      put($('photo'),photo);put($('cut'),cut);if(photo)await Promise.all([photo,cut].filter(Boolean).map(u=>{const i=new Image();i.src=u;return i.decode()}));
      if(photo&&s.face){const i=new Image();i.src=photo;await i.decode();const pw=w*(v.zoom||1),ph=pw*i.naturalHeight/i.naturalWidth,ox=(w-pw)*(v.x??50)/100,oy=(h-ph)*(v.y??50)/100,[a,b2,c,d]=s.face;face={l:ox+a*pw,t:oy+b2*ph,r:ox+c*pw,b:oy+d*ph,filled:ox<=1&&oy<=1&&ox+pw>=w-1&&oy+ph>=h-1}}
      if(!photo)$('shade').style.display='none';
      await Promise.all(['800 20px "Barlow Condensed"','700 20px "Barlow Condensed"'].map(f=>document.fonts.load(f)));
      const W=$('words'),max=kind==='wide'?(v.maxSize||300):(v.maxSize||330);
      for(const l of s.lines){const e=document.createElement('span');e.className='ln'+(l.hot?' hot':'');e.textContent=l.text||l;W.append(e);let z=max;e.style.fontSize=z+'px';const room=W.clientWidth-20;if(e.offsetWidth>room){z=Math.floor(z*room/e.offsetWidth);e.style.fontSize=z+'px'}}
      if(s.plate){const e=document.createElement('div');e.id='plate';e.textContent=s.plate;W.append(e)}
      $('credit').textContent=s.credit||'';
      const box=W.getBoundingClientRect(),B=$('brand').getBoundingClientRect();
      const sizes=[...document.querySelectorAll('.ln')].map(e=>parseFloat(e.style.fontSize)),R=[...W.children].map(e=>e.getBoundingClientRect());
      const over=face&&R.some(q=>q.left<face.r+12&&q.right>face.l-12&&q.top<face.b+12&&q.bottom>face.t-12);
      // YouTube stamps the video length in the bottom right corner and draws a progress bar along the bottom.
      const C=$('credit').getBoundingClientRect(),covered=kind==='wide'&&[...R,...(s.credit?[C]:[])].some(q=>q.right>w-240&&q.bottom>h-120);
      return{sizes,badgeClear:!covered,faceClear:!over,faceInFrame:!face||(face.l>=0&&face.t>=0&&face.r<=w&&face.b<=h),photoFills:!face||face.filled,inside:R.every(q=>q.left>=20&&q.right<=w-20&&q.top>=20&&q.bottom<=h-20),clear:Math.min(...R.map(q=>q.top))>B.bottom+10};
    },{s,kind,w,h,photo:url(s.photo),cut:url((s[kind]||{}).cutout||s.cutout)});
    const small=Math.min(...r.sizes)*168/1920*(kind==='tall'?1920/1080*.55:1);
    const ok=r.inside&&r.badgeClear&&r.clear&&r.faceClear&&r.faceInFrame&&r.photoFills&&small>=11;if(!ok)fail=1;
    console.log(kind,ok?'PASS':'FAIL',JSON.stringify({...r,smallestLetterAt168px:+small.toFixed(1)}));
    await p.screenshot({path:path.join(out,`${name}-${kind}.jpg`),type:'jpeg',quality:90});
    await p.close();
  }
  // The real test: how it looks at the size people see it.
  const q=await b.newPage({viewport:{width:900,height:360},deviceScaleFactor:2}),d=k=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(out,`${name}-${k}.jpg`)).toString('base64');
  await q.setContent(`<body style="margin:20px;background:#fff;display:flex;gap:24px;align-items:flex-start"><img src="${d('wide')}" width=390><img src="${d('wide')}" width=168><img src="${d('wide')}" width=120><img src="${d('tall')}" width=110>`);
  await q.screenshot({path:path.join(out,`${name}-small.png`)});await b.close();process.exit(fail);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
