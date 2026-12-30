/* GatorBait Night: one layer, one switch. HEAD, runs before first paint. */
(function(){
var d=document,h=d.documentElement,W=window,D=W.GBN_DEMO||null;
if(W.__gbn)return;W.__gbn=1;
try{var q=/[?&]gbn=(on|off)/.exec(location.search);if(q)sessionStorage.gbn=q[1];if(sessionStorage.gbn==='off')return}catch(e){}
var P=location.pathname.replace(/\/+$/,'')||'/',C=W.GBN_CFG||{};var X=/^\/(checkout|cart-page|thank-you|pricing-plans\/(thank-you|payment|checkout)|account|profile|_)/,gone=0;if(!D&&X.test(P))return;if(!D&&C.only&&!new RegExp(C.only).test(P))return;
var type=D?'front':P==='/'?'front':/^\/post\//.test(P)?'story':'page';
W.__GBM_VT__=1; /* takes over from the body fade in embed e795bd67 */
/* older embeds declare layers too; first in the page wins, so claim first place whatever the embed order */
/* Wix opens checkout inside the same page: take the look off the moment that happens */
if(!D)setInterval(function(){if(gone||!X.test(location.pathname))return;gone=1;['data-gbn','data-gbn-wait','data-gbn-foot','data-gbn-old'].forEach(function(a){h.removeAttribute(a)});
[].forEach.call(d.querySelectorAll('.gbn'),function(e){e.remove()});[].forEach.call(d.querySelectorAll('link[href*="night-look-live"],#gbn-css'),function(e){e.disabled=true;if(e.sheet)e.sheet.disabled=true})},120);
if(d.head){var fl=d.createElement('style');fl.textContent='@layer gbn;';d.head.insertBefore(fl,d.head.firstChild)}
function mark(){if(!gone&&h.getAttribute('data-gbn')!==type)h.setAttribute('data-gbn',type)}mark();
if(!D)new MutationObserver(mark).observe(h,{attributes:true,attributeFilter:['data-gbn']});
/* Wix serves some pages at a 320 px viewport, which zooms them 22 percent: one scale for every page */
var VP='width=device-width, initial-scale=1, viewport-fit=cover';
if(!D){var vn=0,vf=function(){var m=d.querySelector('meta[name=viewport]');/* another script may set 320 again: stop after 4 tries, never fight it */if(vn<4&&m&&m.content.indexOf('width=320')===0){vn++;m.content=VP}};new MutationObserver(vf).observe(h,{childList:true,subtree:true,attributes:true,attributeFilter:['content']})}
/* editor-set focal points; anything not listed uses the default */
var F={'16b519_3497992b88af4435a97c38c9ae9a8eee':'63% 40%','d3cfa5_40dfeae6843a483ea5ff8bb829df5a92':'36% 30%','16b519_137d59b9ec03483f801ab9d51d8c8378':'55% 40%','d3cfa5_7166c7bc30b94340ae2fc7e3a16fa464':'52% 30%','ae876a_1a3bb5af331944afb9066c9c346063d6':'48% 40%','16b519_14d1736b8d734011bd0ecf603fc37a09':'52% 40%','16b519_a28b697c950f41acabc690ac8a36b7e8':'60% 50%','16b519_94b847cc920241059c516073dfd4e2b1':'56% 40%'};
function mid(u){var m=/([0-9a-z]{6}_[0-9a-f]{32})(~mv2(?:_d_[\d_]+s?_\d+(?:_\d+)?)?\.\w+)/i.exec(u||'');return m?{k:m[1],f:m[1]+m[2]}:null}
function src(f,w){return D?D.img(f,w):'https://static.wixstatic.com/media/'+f+'/v1/fit/w_'+w+',h_'+w+',q_84,enc_auto/photo.jpg'}
function pos(k){return F[k]||'50% 32%'}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pic(p,w,eager){return '<span class="ph"><img alt="'+esc(p.alt)+'" src="'+src(p.f,w)+'" data-k="'+p.k+'" style="object-position:'+pos(p.k)+'" decoding="'+(eager?'sync" fetchpriority="high':'async" loading="lazy')+'"></span>'}
var AR='<span class="go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
/* game facts: ESPN, checked Dec. 29, 2026. Update through GBN_CFG.game in the embed; the card hides itself 4.5 hours after kickoff. */
var G={last:{fla:26,opp:10,name:'Florida State',q:[[7,3,7,9],[0,3,7,0]],when:'Nov. 27'},lead:[['Aaron Philo','9 of 12, 127 yards'],['Jadan Baugh','77 yards rushing, 1 TD'],['Eric Singleton Jr.','4 catches, 71 yards']],
next:{t:Date.UTC(2026,11,31,17,0),rank:'No. 19 ',opp:'Nebraska',home:1,when:'Dec. 31, noon ET, ESPN'}};
if(C.game){if(C.game.last)G.last=C.game.last;if(C.game.next)G.next=C.game.next;if(C.game.lead)G.lead=C.game.lead}
function pad(n){return(n<10?'0':'')+n}
function parts(){var s=Math.max(0,Math.floor((G.next.t-Date.now())/1000)),H=Math.floor(s/3600);
return H>99?[['days',pad(Math.floor(H/24))],['hrs',pad(H%24)],['min',pad(Math.floor(s/60)%60)]]:[['hrs',pad(H)],['min',pad(Math.floor(s/60)%60)],['sec',pad(s%60)]]}
function game(){var L=G.last,N=G.next,live=Date.now()>=N.t;if(Date.now()>N.t+162e5)return'';
return '<a class="box glass" href="/florida-football-schedule"><span class="lab">Final, '+L.when+'</span><div><div class="tm w">Florida Gators<b>'+L.fla+'</b></div><div class="tm">'+L.name+'<b>'+L.opp+'</b></div></div><table><thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>T</th></tr></thead><tbody><tr><td>Florida</td>'+L.q[0].map(function(x){return'<td>'+x+'</td>'}).join('')+'<td>'+L.fla+'</td></tr><tr><td>'+L.name+'</td>'+L.q[1].map(function(x){return'<td>'+x+'</td>'}).join('')+'<td>'+L.opp+'</td></tr></tbody></table><dl>'+G.lead.map(function(x){return'<dt>'+x[0]+'</dt><dd>'+x[1]+'</dd>'}).join('')+'</dl></a>'+
'<a class="game glass" href="/florida-football-schedule"><div class="last"><span class="lab">Final</span><span>Florida<b>'+L.fla+'</b></span><span class="l">'+L.name+'<b>'+L.opp+'</b></span></div><div class="next"><div><h2>Florida Gators <br>'+(N.home?'vs. ':'at ')+N.opp+'</h2><p>'+(live?'On now, ESPN':'<time datetime="'+new Date(N.t).toISOString()+'">'+N.when+'</time>')+'</p></div>'+
(live?AR:'<div class="cd" role="timer" aria-label="Time to kickoff">'+parts().map(function(p){return'<span><span class="n"><i>'+p[1][0]+'</i><i>'+p[1][1]+'</i></span><small>'+p[0]+'</small></span>'}).join('')+'</div>')+'</div></a>'}
var still=W.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function tick(){var b=d.querySelectorAll('#gbn-front .cd .n');if(!b.length||d.hidden)return;parts().forEach(function(p,i){[0,1].forEach(function(j){var e=b[i].children[j];if(e.textContent!==p[1][j]){e.textContent=p[1][j];if(j&&!still&&b[i].animate)b[i].animate([{opacity:i===2?.55:1},{opacity:0}],{duration:800,easing:'ease-out',pseudoElement:'::after'});if(!still&&e.animate)e.animate([{transform:'translateY(-70%)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.9,.3,1)'})}})})}
setInterval(tick,1000);
/* stories: the site's own Wix blog feed */
function feed(x){var t=new DOMParser().parseFromString(x,'text/xml'),o=[];[].forEach.call(t.querySelectorAll('item'),function(i){function g(n){var e=i.getElementsByTagName(n)[0];return e?e.textContent:''}var en=i.getElementsByTagName('enclosure')[0],m=mid(en&&en.getAttribute('url'));if(!m)return;var by=g('dc:creator');
o.push({t:g('title').trim(),u:new URL(g('link')).pathname,k:m.k,f:m.f,by:by,d:g('pubDate')})});return o.slice(0,16)}
function day(x){return new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'short',day:'numeric'}).format(new Date(x)).replace(/^(Jan|Feb|Aug|Sep|Oct|Nov|Dec)/,function(m){return m==='Sep'?'Sept.':m+'.'})}
function paint(ps){var r=d.getElementById('gbn-front');if(!r||!ps||!ps.length)return;var sig=ps.map(function(p){return p.u}).join();if(r.dataset.s===sig)return;r.dataset.s=sig;
if(C.lead&&!(C.leadUntil&&Date.now()>Date.parse(C.leadUntil))){var li=ps.findIndex(function(p){return p.u===C.lead});if(li>0){ps=ps.slice();ps.unshift(ps.splice(li,1)[0])}}
ps.forEach(function(p){p.alt=p.alt||'Photo for: '+p.t});var L=ps[0];
r.innerHTML='<a class="lead" href="'+L.u+'">'+pic(L,W.innerWidth<700?800:1200,1)+'<div class="cap"><h1>'+esc(L.t)+'</h1>'+AR+'</div></a>'+game()+
'<section class="news"><div class="sec"><h2>Latest Florida Gators news</h2></div><ul class="rows">'+ps.slice(1,7).map(function(p){return'<li><a href="'+p.u+'">'+pic(p,480)+'<div><h3>'+esc(p.t)+'</h3><span class="by">'+esc(p.by)+', '+day(p.d)+'</span></div></a></li>'}).join('')+'</ul></section>'+
'<section class="shots"><div class="sec"><h2>More Gators stories</h2></div><div class="gal">'+ps.slice(7,13).map(function(p){return'<a href="'+p.u+'">'+pic(p,760)+'<h3>'+esc(p.t)+'</h3></a>'}).join('')+'</div></section>'+
(Date.now()>Date.UTC(2027,0,1,5)?'':'<a class="offer glass" href="/pricing-plans?utm_source=site&utm_medium=night_offer&utm_campaign=holiday_sale_2026"><b>$49</b><span><strong>All Access for a year</strong><small>MEMBER49, through Dec. 31</small></span><u>Join</u></a>');
/* speed: Wix has already fetched a soft copy of the lead photo; show it under ours until the sharp one lands */
var ph=r.querySelector('.lead .ph'),sn=d.querySelector('img[data-hook*="gallery-item-image-img"][src*="'+L.k+'"]');if(ph&&sn&&(sn.currentSrc||sn.src))ph.style.background='url("'+(sn.currentSrc||sn.src)+'") '+pos(L.k)+'/cover no-repeat'}
function el(id,tag,html){var e=d.createElement(tag);e.id=id;e.className='gbn';e.innerHTML=html||'';return e}
var IC={Home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',Recruiting:'<circle cx="9" cy="8" r="3.4"/><path d="M3 20c0-4 2.6-6 6-6s6 2 6 6M18 7v6M15 10h6"/>',Portal:'<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',Show:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 9.2v5.6l4.6-2.8z"/>',Magazine:'<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>'};
var NAV=[['Home','/'],['Recruiting','/gatorbait-media-blogs/categories/gator-recruiting'],['Portal','/gatorbait-media-blogs/categories/gator-recruiting?portal='],['Show','/the-buddy-martin-show'],['Magazine','/magazine']];
function dock(){var n=el('gbn-dock','nav',NAV.map(function(x){var pt=/[?&]portal/.test(location.search),on=x[0]==='Portal'?pt:x[1]===P&&!pt;return'<a href="'+x[1]+'"'+(on?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+IC[x[0]]+'</svg>'+x[0]+'</a>'}).join(''));n.setAttribute('aria-label','Quick links');var s=d.createElement('span');s.className='pill';n.appendChild(s);glide(n);return n}
/* the blue pill slides from the last tab to this one, across page loads */
function glide(n){var i=[].findIndex.call(n.querySelectorAll('a'),function(a){return a.hasAttribute('aria-current')}),o=-1,s=n.lastChild;try{o=+(sessionStorage.gbni||-1);sessionStorage.gbni=i}catch(e){}n.setAttribute('data-i',i);s.style.setProperty('--i',i);if(i>=0&&!still&&s.animate&&o!==i)s.animate(o<0?[{opacity:0},{opacity:1}]:[{transform:'translateX('+o*100+'%)'},{transform:'translateX('+i*100+'%)'}],{duration:460,easing:'cubic-bezier(.3,.9,.25,1)'})}
/* press: hold the blue long enough to be seen on a quick tap */
addEventListener('pointerdown',function(e){var a=e.target.closest&&e.target.closest('a,button');if(!a||!h.hasAttribute('data-gbn'))return;a.setAttribute('data-gbn-press','');setTimeout(function(){a.removeAttribute('data-gbn-press')},480)},{passive:true});
function hero(){var s={},m;try{s=JSON.parse(sessionStorage.gbnp||'{}')}catch(e){}
if(s.u===P&&s.f)m={k:s.k,f:s.f};else{var o=d.querySelector('meta[property="og:image"]');m=mid(o&&o.content)}
if(!m)return null;var t=(d.querySelector('meta[property="og:title"]')||{}).content||s.t||'';
return el('gbn-hero','figure',pic({k:m.k,f:m.f,alt:'Photo for: '+t},1200,1)+'<figcaption></figcaption>')}
W.GBN={glide:glide,paint:paint,hero:hero,dock:dock,pic:pic,esc:esc,src:src,pos:pos,day:day,AR:AR,G:G};
function boot(){var b=d.body;if(!b||b.__gbn)return;b.__gbn=1;
if(type==='front'){b.insertBefore(el('gbn-front','div'),b.firstChild);if(D)paint(D.posts);else{try{paint(JSON.parse(Date.now()-(+localStorage.gbnt||0)<2592e5&&localStorage.gbnf||sessionStorage.gbnf||'null'))}catch(e){}
(function get(n){(n===2&&W.GBN_FEED||fetch('/blog-feed.xml').then(function(r){if(!r.ok)throw 0;return r.text()})).then(function(x){var p=feed(x);if(!p.length)throw 0;h.removeAttribute('data-gbn-old');paint(p);try{sessionStorage.gbnf=JSON.stringify(p);localStorage.gbnf=sessionStorage.gbnf;localStorage.gbnt=Date.now()}catch(e){}}).catch(function(){if(n)setTimeout(get,800,n-1);else if(!d.querySelector('#gbn-front .lead'))h.setAttribute('data-gbn-old','')})})(2)}}
if(type==='story'){var x=hero();if(x)b.insertBefore(x,b.firstChild)}
b.insertBefore(dock(),b.firstChild);if(!D){keep();new MutationObserver(keep).observe(b,{childList:true,subtree:type==='page'})}}
/* Wix and older embeds add parts late: keep our order and restyle the frosted section pages before they paint */
var SEC=':host{background:none!important;color:#f3f5fa!important}.hero{background:#060a18!important;min-height:0!important;height:440px}.hero::before{display:none!important}.hero .w{width:calc(100% - 24px)!important;margin:auto 12px 12px!important;padding:14px!important;border-radius:16px;background:#070c1dbd;border:1px solid #ffffff2e;-webkit-backdrop-filter:blur(20px) saturate(1.7);backdrop-filter:blur(20px) saturate(1.7)}h1{font:800 40px/1 "Barlow Condensed",Barlow,sans-serif!important;text-transform:none!important;color:#fff!important;background:none!important;filter:none!important;padding:0!important;max-width:none!important}.fr{margin-top:4px!important;text-shadow:none!important}.fr .nw{display:none}.fr small{color:#c3cbdc!important;text-align:left!important}.tray{margin-top:12px!important;padding:0!important;background:none!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.key,.find{background:#0021a5!important;color:#fff!important;box-shadow:inset 0 0 0 1px #3d6bff!important}.chip{background:#ffffff12!important;color:#f3f5fa!important;box-shadow:inset 0 0 0 1px #ffffff2e!important}.chip[aria-pressed=true]{background:#0021a5!important;color:#fff!important;box-shadow:inset 0 0 0 1px #8fb0ff!important}.im{background:#101a38!important;box-shadow:none!important}.im::after,.tl a::after{display:none!important}.m,.m b,.d{color:#c3cbdc!important}.L.ph .t,.F .g .t,.tl span{background:#070c1dcc!important;box-shadow:inset 0 0 0 1px #ffffff2e!important}.s h2,.s h3{color:#fff!important}.v,.e a{color:#8fb0ff!important}.more,.sub{background:#fa4616!important;color:#fff!important;box-shadow:none!important}.nx{background:none!important;margin-top:24px!important;padding-top:20px!important;border-top:1px solid #ffffff1a}.nx h2{text-transform:none!important;font-size:30px!important}.T{border-color:#ffffff24!important}.sk i{background:#101a38!important}@media(min-width:821px){.hero{height:540px}.hero .w{max-width:720px!important;margin-left:28px!important}}';
function keep(){if(gone)return;var b=d.body,f=d.getElementById('gbn-front'),l=d.getElementById('gbm-live'),s=d.getElementById('gbm-sec'),x=d.getElementById('gbm-plan-holiday');
if(f){var z=['gbm-live','gbm-free-email-row','gbm-footer','SITE_CONTAINER'].map(function(i){return d.getElementById(i)}).filter(function(e){return e&&e.parentNode===b&&(e.compareDocumentPosition(f)&4)});if(z.length){z.sort(function(m,n){return m.compareDocumentPosition(n)&4?-1:1});b.insertBefore(f,z[0])}}
if(s&&s.shadowRoot&&!s.shadowRoot.__g){s.shadowRoot.__g=1;var t=d.createElement('style');t.textContent=SEC;s.shadowRoot.appendChild(t)}
[].forEach.call(d.querySelectorAll('.gbm-renew-btn[style]'),function(e){e.removeAttribute('style')});if(x&&x.style.background){x.removeAttribute('style');[].forEach.call(x.querySelectorAll('[style]'),function(e){e.removeAttribute('style')})}}
/* the plans page script writes dark letters inline on Join now */
function cta(){[].forEach.call(d.querySelectorAll('[data-hook=plan-cta]'),function(e){[e].concat([].slice.call(e.querySelectorAll('*'))).forEach(function(k){if(getComputedStyle(k).color!=='rgb(255, 255, 255)'){k.style.setProperty('color','#fff','important');k.style.setProperty('-webkit-text-fill-color','#fff','important')}})})}
if(!D&&P==='/pricing-plans'){var cn=0,ci=setInterval(function(){cta();if(++cn>60)clearInterval(ci)},500)}
if(d.body)boot();else{var mo=new MutationObserver(function(){if(d.body){mo.disconnect();boot()}});mo.observe(h,{childList:true})}
if(D)return;
/* credit line comes from the story itself, never guessed */
if(type==='story'){var n=0,iv=setInterval(function(){var c=d.querySelector('#gbn-hero figcaption'),t=d.querySelector('[data-hook=post-description]');var g=d.querySelector('#gbm-hero img'),pi=d.querySelector('#gbn-hero img');if(g&&g.alt&&pi)pi.alt=g.alt;if(c&&t&&!c.textContent){var m=/(Photo (?:by|courtesy of) .{3,80}?)\.?$/.exec(g&&g.alt||'')||/(Photo(?:s)?(?: by|:| courtesy of)[^.\n]{3,60})/.exec(t.innerText.slice(0,400));if(m)c.textContent=m[1].replace(/\s*\([^)]*$/,'').replace(/[,;\s]+$/,'')}var qd=t&&t.querySelector('blockquote'),q1=t&&t.querySelector('p');[qd,q1].forEach(function(z){if(z&&c&&c.textContent&&/^Photo(s)?( by|:| courtesy)/.test(z.textContent.trim())&&z.textContent.length<90)z.style.setProperty('display','none','important')});if(++n>20)clearInterval(iv)},400)}
if(type==='page'){h.setAttribute('data-gbn-wait','');var t0=Date.now(),lh=-1,ls=t0;(function w(){var t=Date.now(),b=d.body,m=b&&d.querySelector('#gbm-sec,main[id^=gbm-],#PAGES_CONTAINER'),r=m&&m.getBoundingClientRect(),k=r?Math.round(r.top)+'/'+Math.round(b.scrollHeight/40):-1,need=/categories\/gator-/.test(P)?!!(d.getElementById('gbm-sec')||{}).shadowRoot:!!m;if(k!==lh){lh=k;ls=t}if((need&&t-ls>260)||t-t0>2400){h.removeAttribute('data-gbn-wait');return}setTimeout(w,50)})()}
if(!D)addEventListener('scroll',function(){var f=d.getElementById('gbm-footer');if(f)h.toggleAttribute('data-gbn-foot',f.getBoundingClientRect().bottom<innerHeight+420)},{passive:true});
/* photo travel: name only the tapped photo, only for that one trip */
var tap=null;function imgOf(a){var e=a,i=0,m;while(e&&i++<5){m=e.querySelector&&e.querySelectorAll('img');if(m&&m.length){if(m.length>2)return null;return mid(m[0].currentSrc||m[0].src)?m[0]:null}e=e.parentElement}return null}
d.addEventListener('click',function(e){var o=e.composedPath?e.composedPath()[0]:e.target,a=o&&o.closest&&o.closest('a[href*="/post/"]');tap=null;if(!a)return;var i=imgOf(a),m=i&&mid(i.currentSrc||i.src),u=new URL(a.href,location.href).pathname.replace(/\/+$/,'');if(!m)return;tap={i:i,u:u};try{sessionStorage.gbnp=JSON.stringify({u:u,k:m.k,f:m.f,t:a.textContent.trim().slice(0,120)})}catch(x){}
new Image().src=src(m.f,1200)},true);
function seen(e){var r=e.getBoundingClientRect();return r.width>40&&r.bottom>70&&r.top<innerHeight}
W.addEventListener('pageswap',function(e){if(!e.viewTransition)return;var to=e.activation&&e.activation.entry&&new URL(e.activation.entry.url).pathname.replace(/\/+$/,''),x=d.querySelector('#gbn-hero .ph');
if(x&&!seen(x))x.style.viewTransitionName='none';
if(tap&&tap.u===to&&seen(tap.i)){var b=tap.i.closest('.ph')||tap.i;b.style.viewTransitionName='gbn-photo';e.viewTransition.finished.then(function(){b.style.viewTransitionName=''},function(){b.style.viewTransitionName=''})}});
W.addEventListener('pagereveal',function(e){W.__gbnvt=!!e.viewTransition;if(!e.viewTransition)return;var a=W.navigation&&navigation.activation,fr=a&&a.from&&new URL(a.from.url).pathname;if(type==='story'||!fr||!/^\/post\//.test(fr))return;
var l=[].filter.call(d.querySelectorAll('a[href*="'+fr+'"]'),function(x){return imgOf(x)&&seen(imgOf(x))})[0];if(!l)return;var i=imgOf(l),b=i.closest('.ph')||i;b.style.viewTransitionName='gbn-photo';e.viewTransition.finished.then(function(){b.style.viewTransitionName=''})});
})();
