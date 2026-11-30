#!/usr/bin/env node
// Usage: node render.js game.json [outDir]
// Renders final-score-1600x900.png and final-score-1080x1350.png from the JSON fields.
// Set "sample": true in the JSON to stamp a SAMPLE corner tag on the render (the template never contains it).
const fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(require('child_process').execSync('npm root -g').toString().trim(),'playwright'))}
const jf=process.argv[2];if(!jf){console.error('Usage: node render.js game.json [outDir]');process.exit(1)}
const data=JSON.parse(fs.readFileSync(jf,'utf8'));
const out=path.resolve(process.argv[3]||__dirname);
const url='file://'+path.join(__dirname,'final-score-template.html');
(async()=>{const b=await pw.chromium.launch();
for(const [w,h] of [[1600,900],[1080,1350]]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.goto(url+'?data='+encodeURIComponent(JSON.stringify(data)));
 await p.waitForSelector('body[data-ready="1"]');
 if(data.sample)await p.evaluate(()=>{const s=document.createElement('div');s.textContent='SAMPLE';
  s.style.cssText='position:absolute;right:0;top:0;z-index:99;background:#FAF7F0;color:#FA4616;font:800 24px/1 BC,sans-serif;letter-spacing:.3em;padding:12px 14px 12px 22px;';document.body.appendChild(s);});
 await p.waitForTimeout(200);
 const f=path.join(out,`final-score-${w}x${h}.png`);await p.screenshot({path:f});console.log(f);}
await b.close()})();
