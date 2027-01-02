const {chromium}=require('/opt/node22/lib/node_modules/playwright');const D='/tmp/claude-0/s/887497477134/scratchpad/cv2/';
const B='#5b7bda,#001050',O='#c9430d,#4a1200';
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const ext=c=>{const[a,b]=c.split(',').map(hx);return[...Array(26)].map((_,i)=>`${(i+1)*.75}px ${i+1}px 0 rgb(${a.map((v,j)=>Math.round(v+(b[j]-v)*i/25))})`).join()};
const blue='linear-gradient(180deg,#0b2db8 0%,#1238c8 50%,#2c4fc4 66%,#16308f 100%)';
const C={
 philo:{h:1330,x:935,y:20,bg:'bg-fsu',bgp:'center 20%',tint:1,w:[['WHO',360,195,420],['ELSE?',334,545,405]]},
 jones:{h:1125,x:10,y:0,bg:'o-jones',bgp:'75% center',tint:.9,w:[['MOVING',902,236,300],['ON',918,500,520]]},
 baugh:{h:1646,x:640,y:10,bg:'bg-van',bgp:'center 10%',tint:.95,w:[['4-8 TO',365,170,330],['8-5',338,452,640]]},
 chin:{h:1440,x:0,y:10,bg:'bg-gt',bgp:'20% 60%',tint:.9,br:2.1,w:[['ROAD',978,215,378],['TEST',954,545,402,1]]}};
(async()=>{const b=await chromium.launch();await Promise.all(Object.entries(C).map(async([k,c])=>{
const t=(cls,mx=0,my=0)=>c.w.map(([s,x,y,f,o])=>`<div class="w ${cls}${o?' o':''}" style="left:${x+mx}px;top:${y+my}px;font-size:${f}px">${s}</div>`).join('');
const im=i=>`<img id=${i} src=k-${k}.png style="height:${c.h}px;left:${c.x}px;top:${c.y}px">`;
const h=`<!doctype html><meta charset=utf-8><style>@font-face{font-family:BC;font-weight:800;src:url(file:///tmp/claude-0/s/887497477134/scratchpad/cfbwt/sports-live/gameday/fonts/BarlowCondensed-800.ttf)}
*{margin:0}#t{position:relative;width:2000px;height:1125px;overflow:hidden;background:#001}#bg{position:absolute;inset:-30px;background:url(${c.bg}.jpg) ${c.bgp}/cover;filter:blur(9px) saturate(.5) brightness(${c.br||1.02}) contrast(1.08)}
#gr{position:absolute;inset:0;background:${blue};mix-blend-mode:multiply;opacity:${c.tint}}#li{position:absolute;inset:0;background:radial-gradient(70% 60% at ${c.x<400?80:20}% 0%,#5f8bff66,#5f8bff00)}
.w{position:absolute;font:800 600px/.72 BC;line-height:.72;letter-spacing:-.035em;transform:skewX(-7deg);transform-origin:0 100%;white-space:nowrap}.sh{color:#000;opacity:.62;filter:blur(26px)}
.f{color:#fff;text-shadow:${ext(B)}}.f.o{text-shadow:${ext(O)}}.g{background:linear-gradient(176deg,#fff 45%,#eaf0ff 72%,#c6d3f6 100%);-webkit-background-clip:text;color:transparent;padding:0 40px 60px 0}.g.o{background-image:linear-gradient(176deg,#ff7a3c 20%,#FA4616 65%,#e03a0c 100%)}
img{position:absolute}#cs{filter:brightness(0) blur(20px);opacity:.58;transform:translate(${c.x<400?30:34}px,26px)}#c{filter:contrast(1.05) brightness(1.04)}#v{position:absolute;inset:0;background:linear-gradient(0deg,#00082e8c,#00082e00 26%)}</style>
<div id=t><div id=bg></div><div id=gr></div><div id=li></div><div id=v></div>${t('sh',34,44)}${t('f')}${t('g')}${im('cs')}${im('c')}</div>`;
require('fs').writeFileSync(D+k+'.html',h);const p=await b.newPage({viewport:{width:2000,height:1125}});await p.goto('file://'+D+k+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:D+k+'.jpg',type:'jpeg',quality:92})}));await b.close()})()
