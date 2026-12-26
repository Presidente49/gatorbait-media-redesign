#!/usr/bin/env node
// Makes GatorBait thumbnails from one small JSON file. See skills/gatorbait-thumbnails/SKILL.md.
// Usage: node tools/thumbnails/make.mjs <spec.json> [output folder]
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath,pathToFileURL} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
// Optional "cover": true makes centered story covers: 16:9 that survives the site's 1:1 and 4:5 center crops,
// 4:5 portrait and 9:16 vertical. Specs without it render as before.
export const SAFE={wide:[544,40,1376,1040],portrait:[48,48,1032,1302],tall:[64,269,1016,1536]}; // left, top, right, bottom
export const outsideSafe=(kind,boxes)=>{const [l,t,r,b]=SAFE[kind];return Object.entries(boxes).filter(([,q])=>q.left<l||q.top<t||q.right>r||q.bottom>b).map(([k])=>k)};
export const sizes=s=>[['wide',1920,1080],...(s.cover?[['portrait',1080,1350]]:[]),['tall',1080,1920]];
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
  if(s.cover){
    if(s.layout==='board')bad.push('cover needs a photo layout');
    if(!Array.isArray(s.faces)||!s.faces.length||s.faces.some(f=>!Array.isArray(f)||f.length!==4))bad.push('cover needs faces: a list of [left, top, right, bottom] for each prominent face');
    for(const [k] of sizes(s))if(!['top','bottom'].includes((s[k]||{}).place||'top'))bad.push(`${k} place must be top or bottom`);
  }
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
  for(const [kind,w,h] of sizes(s)){
    const p=await b.newPage({viewport:{width:w,height:h}});await p.goto(pathToFileURL(path.join(here,'thumb.html')).href);
    const r=await p.evaluate(async({s,kind,w,h,photo,cut})=>{let face=null,faces=[];
      const $=i=>document.getElementById(i),t=$('t'),v={...s,...(s[kind]||{})};t.className=kind+' '+s.layout+(s.cover?' cover '+(v.place||'top'):'');t.style.cssText=`--w:${w}px;--h:${h}px;--col:${v.column||(s.layout==='scene'?1560:1000)}px`;
      const put=(el,src)=>{if(!src)return;el.style.backgroundImage=`url("${src}")`;el.style.backgroundSize=`${(v.zoom||1)*100}% auto`;el.style.backgroundPosition=`${v.x??50}% ${v.y??50}%`};
      put($('photo'),photo);put($('cut'),cut);if(photo)await Promise.all([photo,cut].filter(Boolean).map(u=>{const i=new Image();i.src=u;return i.decode()}));
      if(photo&&s.face){const i=new Image();i.src=photo;await i.decode();const pw=w*(v.zoom||1),ph=pw*i.naturalHeight/i.naturalWidth,ox=(w-pw)*(v.x??50)/100,oy=(h-ph)*(v.y??50)/100,[a,b2,c,d]=s.face;face={l:ox+a*pw,t:oy+b2*ph,r:ox+c*pw,b:oy+d*ph,filled:ox<=1&&oy<=1&&ox+pw>=w-1&&oy+ph>=h-1}}
      if(s.cover){const i=new Image();i.src=photo;await i.decode();const pw=w*(v.zoom||1),ph=pw*i.naturalHeight/i.naturalWidth,ox=(w-pw)*(v.x??50)/100,oy=(h-ph)*(v.y??50)/100;
        // The photo may stop short on the side where the words sit; the dark fade covers that edge.
        t.style.setProperty('--edge',(v.place==='bottom'?Math.max(0,h-oy-ph):Math.max(0,oy))+'px');
        faces=s.faces.map(([a,b,c,d])=>({l:ox+a*pw,t:oy+b*ph,r:ox+c*pw,b:oy+d*ph}));
        faces.filled=ox<=1&&ox+pw>=w-1&&(v.place==='bottom'?oy<=1:oy+ph>=h-1)}
      if(!photo)$('shade').style.display='none';
      await Promise.all(['800 20px "Barlow Condensed"','700 20px "Barlow Condensed"'].map(f=>document.fonts.load(f)));
      const W=$('words'),max=kind==='wide'?(v.maxSize||300):(v.maxSize||330);
      for(const l of s.lines){const e=document.createElement('span');e.className='ln'+(l.hot?' hot':'');e.textContent=l.text||l;W.append(e);let z=max;e.style.fontSize=z+'px';const room=W.clientWidth-(s.cover?36:20);if(e.offsetWidth>room){z=Math.floor(z*room/e.offsetWidth);e.style.fontSize=z+'px'}}
      if(s.plate){const e=document.createElement('div');e.id='plate';e.textContent=s.plate;W.append(e)}
      $('credit').textContent=s.credit||'';
      const box=W.getBoundingClientRect(),B=$('brand').getBoundingClientRect();
      const sizes=[...document.querySelectorAll('.ln')].map(e=>parseFloat(e.style.fontSize)),R=[...W.children].map(e=>e.getBoundingClientRect());
      if(s.cover){const q=e=>{const {left,top,right,bottom}=e.getBoundingClientRect();return{left,top,right,bottom}},boxes={brand:q($('brand')),credit:q($('credit'))};
        [...W.children].forEach((e,i)=>boxes[e.id||'line'+(i+1)]=q(e));
        const hit=faces.flatMap((f,i)=>Object.entries(boxes).filter(([,b])=>b.left<f.r+12&&b.right>f.l-12&&b.top<f.b+12&&b.bottom>f.t-12).map(([k])=>k+' on face '+(i+1)));
        return{sizes,boxes,faceHits:hit,faceClear:!hit.length,faceInFrame:true,photoFills:faces.filled,inside:true,clear:R.every(q=>q.left>B.right+4||q.right<B.left-4||q.top>B.bottom+4||q.bottom<B.top-4)}}
      const over=face&&R.some(q=>q.left<face.r+12&&q.right>face.l-12&&q.top<face.b+12&&q.bottom>face.t-12);
      return{sizes,faceClear:!over,faceInFrame:!face||(face.l>=0&&face.t>=0&&face.r<=w&&face.b<=h),photoFills:!face||face.filled,inside:R.every(q=>q.left>=20&&q.right<=w-20&&q.top>=20&&q.bottom<=h-20),clear:Math.min(...R.map(q=>q.top))>B.bottom+10};
    },{s,kind,w,h,photo:url(s.photo),cut:url((s[kind]||{}).cutout||s.cutout)});
    const small=Math.min(...r.sizes)*168/1920*(kind!=='wide'?1920/1080*.55:1);
    if(s.cover){r.outsideSafe=outsideSafe(kind,r.boxes);r.inside=!r.outsideSafe.length;for(const b of Object.values(r.boxes))for(const k in b)b[k]=Math.round(b[k])}
    const ok=r.inside&&r.clear&&r.faceClear&&r.faceInFrame&&r.photoFills&&small>=11;if(!ok)fail=1;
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
