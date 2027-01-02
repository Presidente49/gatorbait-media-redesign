/* GatorBait section pages v1. Draws the photo header, page keys, filters and story layout on seven category routes.
   Stories come from the page's own Wix data (#wix-warmup-data) plus /blog-feed.xml. Any failure leaves the current page as it is. */
(function(){'use strict';
var W=window,D=document,H=D.documentElement,B='/gatorbait-media-blogs/categories/';if(W.__GBM_SEC__)return;
var P='Photo by Chris Spears',X='https://static.wixstatic.com/media/',
C={fb:'a4577921-a2e9-41bb-8a5d-4a9c56f2eb5b',bb:'e5f927a8-5d6a-412b-a144-f48c84003ab3',rec:'52b068b4-b238-4c80-96f9-75ed52db5a2e',wb:'c4a75a11-a60e-480f-9a15-d88c894d7ac6',tp:'de8a255a-46ea-45e7-af26-bf541b21b770',show:'d69a6669-e9f4-4a61-9cd9-afe6c39f8e08'},
/* Every story has one topic, so the only filters are the writers: [byline, slug]. A writer with nothing on the page has no chip. */
Q=[['Franz Beard','franz-beard-blog'],['Buddy Martin','buddy-s-blog'],['Loren Meadows','loren-meadows-blogs'],['Eddie Gilley','eddie-gilley-blog'],['Carlton Reese','carlton-reese']],
/* n name, r RSS category, i photo, f focal x,y desktop, m focal phone, a alt, c credit, h hub id, j page keys [label, link, anchor on this page], x next sections */
S={
'gator-football':{nb:1,n:'Football',r:'Gator Football',i:'16b519_d600f2d12282447eb6ceb6bfb0d988f3~mv2.jpg',f:'0.50_0.34',m:'0.56_0.34',a:'Florida players run onto the field at Ben Hill Griffin Stadium',c:P,h:'gbm-sh-football',
 j:[['Schedule','/florida-football-schedule'],['Roster','/florida-football-roster'],['Stats','/florida-football-stats'],['Next game','','gbm-sh-football-card'],['Portal','/transfer-portal']],x:['gator-recruiting','gator-basketball','the-buddy-martin-show']},
'gator-basketball':{nb:1,n:'Basketball',r:'Gator Basketball',i:'16b519_71280387583b4fa3b2173e4d948e4166~mv2.jpg',f:'0.50_0.12',m:'0.50_0.22',a:'Florida center Alex Condon holds the ball at the Kia Center in Orlando on Dec. 12, 2026',c:P,h:'gbm-bb',
 j:[['Schedule','','gbm-bb-sched'],['Roster','','gbm-bb-roster'],['Polls','','gbm-bb-pollbox'],['SEC','','gbm-bb-sec'],["Women's",B+'gator-womens-basketball']],x:['gator-womens-basketball','gator-football','gator-recruiting']},
'gator-recruiting':{nb:1,n:'Recruiting',r:'Gator Recruiting',i:'16b519_da635d82dc744581bfb4482e1c373683~mv2.jpg',f:'0.60_0.42',m:'0.48_0.40',a:'Florida tight end Evan Chieca signals touchdown as Tramell Jones Jr. scores at Florida State on Nov. 27, 2026',c:P,h:'gbm-recruit',
 j:[['2027 class','','signing-class'],['2028 class','','rt-g-2028'],['Targets','','rt-g-targets'],['Portal','/transfer-portal'],['Football',B+'gator-football']],x:['gator-football','gator-womens-basketball','gator-basketball']},
'transfer-portal':{nb:1,n:'Transfer Portal',r:'Transfer Portal',i:'16b519_137d59b9ec03483f801ab9d51d8c8378~mv2.jpg',f:'0.55_0.30',m:'0.55_0.40',a:'Florida coach Jon Sumrall walks the field at Florida State on Nov. 27, 2026, in Tallahassee',c:P,h:'gbm-recruit',
 j:[['Leaving','','rt-p-leaving'],["Who's back",'','rt-p-back'],['Coming in','','rt-p-coming'],['Roster','/florida-football-roster'],['Recruiting',B+'gator-recruiting']],x:['gator-recruiting','gator-football','gator-basketball']},
'gator-womens-basketball':{n:"Women's Basketball",l:1,s:"Women's hoops",r:"Gator Women's Basketball",i:'d3cfa5_c3a60184eac642bab07bd0e9f251f586~mv2.jpg',f:'0.50_0.22',m:'0.52_0.22',a:'Florida guard Moriah Murray (3) dribbles past a defender',c:'Photo: Florida Athletics',h:'gbm-sh-womens-basketball',
 j:[['Schedule','','gbm-sh-womens-basketball-sched'],['Roster','','gbm-sh-womens-basketball-roster'],['Stats','','gbm-sh-womens-basketball-stats'],['Next game','','gbm-sh-womens-basketball-card'],["Men's",B+'gator-basketball']],x:['gator-basketball','gator-recruiting','gator-football']},
'gatorbait-magazine':{n:'Magazine',r:'Gatorbait Magazine',i:'16b519_cf457578f2f644d8ad819a988cd40684~mv2.jpg',f:'0.50_0.40',m:'0.40_0.46',a:'Florida players huddle under the lights at Auburn on Sept. 19, 2026',c:P,k:['d3cfa5_384cb0ff6b7643ebad63e7ad44b867ba~mv2.jpg','d3cfa5_86cc2583fffa4c42a1dad26c213a0cfd~mv2.jpg'],
 j:[['Open the magazine','/magazine']],x:['gator-football','the-buddy-martin-show','gator-basketball']},
'the-buddy-martin-show':{n:'The Buddy Martin Show',l:1,s:'The Buddy Martin Show',v:1,r:'The Buddy Martin Show',i:'16b519_192456d5187c45cda338d6352314b280~mv2.jpg',o:'crop/x_0,y_70,w_2080,h_949/',f:'0.42_0.24',m:'0.47_0.24',a:'Buddy Martin speaks at the Gainesville Quarterback Club in November 2023',c:P,
 j:[['Watch the show','/the-buddy-martin-show'],['Podcasts','/the-buddy-martin-show#podcasts']],x:['gator-football','gatorbait-magazine','gator-basketball']}},
M=['Jan.','Feb.','March','April','May','June','July','Aug.','Sept.','Oct.','Nov.','Dec.'],
LENS='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function slug(){return(location.pathname.match(/^\/gatorbait-media-blogs\/categories\/([^\/]+)\/?$/)||[])[1]||''}
function pic(id,w,h,f,o){return X+id+'/v1/'+(o||'')+'fill/w_'+w+',h_'+h+','+(f?'fp_'+f:'al_c')+',q_82,enc_auto/p.jpg'}
function img(x,w,sz,eager){var h=Math.round(w*.5625);return x.i?'<img src="'+pic(x.i,w,h)+'" srcset="'+[.5,1,2].map(function(k){return pic(x.i,Math.round(w*k),Math.round(h*k))+' '+Math.round(w*k)+'w'}).join(', ')+'" sizes="'+sz+'" width="'+w+'" height="'+h+'" alt="'+e(x.alt)+'" '+(eager?'fetchpriority="high"':'loading="lazy"')+' decoding="async">':''}
function et(t){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit',hour12:true}).formatToParts(t).forEach(function(z){p[z.type]=z.value});return p}
function day(t){var p=et(t),n=et(Date.now());return M[p.month-1]+' '+p.day+(p.year!==n.year?', '+p.year:'')}
function clock(t){var p=et(t);return(p.hour==='12'&&p.minute==='00'?(p.dayPeriod==='AM'?'midnight':'noon'):p.hour+(p.minute==='00'?'':':'+p.minute)+(p.dayPeriod==='AM'?' a.m.':' p.m.'))+' ET'}
/* ---------- stories ---------- */
function fromPage(html){var m=/id="wix-warmup-data"[^>]*>([\s\S]*?)<\/script>/.exec(html);if(!m)return null;return posts(m[1])}
function posts(json){var a=JSON.parse(json).appsWarmupData||{},k,z,f,out=null;for(k in a)for(z in a[k])if(/^feed-page/.test(z)){f=a[k][z];f=typeof f==='string'?JSON.parse(f):f;f=f.feedResponse&&f.feedResponse.postFeedPage;out=f&&f.posts&&f.posts.posts}
return out&&out.map(function(p){var g=p.media&&p.media.wixMedia&&p.media.wixMedia.image||{},s=(p.seoData&&p.seoData.tags||[]).filter(function(t){return t.props&&t.props.name==='description'})[0],al=g.altText||'';
return{u:'/post/'+p.slug,t:p.title.trim(),d:lead(s?s.props.content:p.excerpt),i:g.id||'',alt:al,w:g.width||0,by:p.owner&&p.owner.name||'',ts:Date.parse(p.firstPublishedDate),c:p.categoryIds||[],mn:p.minutesToRead,ph:clean(g.id,al+' '+(g.filename||''),g.width)}})}
function lead(s){return(s||'').replace(/^(Franz Beard|Buddy Martin|Loren Meadows|Eddie Gilley|Carlton Reese): /,'')}
/* a real photograph with no lettering on it: only these carry type over the picture */
function clean(id,s,w){return w<1400||/cover|fourth-and-one|graphic|card|logo|illustrat|thumbnail|podium|conference|postgame|poster|magazine|tbms|portrait of/i.test(s)?0:/spears|csp/i.test(s)||/^16b519_/.test(id)?2:/uaa|florida.athletics/i.test(s)?1:0}
function fromFeed(xml,name){var o=[];[].forEach.call(new DOMParser().parseFromString(xml,'text/xml').getElementsByTagName('item'),function(n){function g(k){var q=n.getElementsByTagName(k)[0];return q?q.textContent.trim():''}
var cs=[].map.call(n.getElementsByTagName('category'),function(q){return q.textContent.trim()}),en=n.getElementsByTagName('enclosure')[0],i=en&&(en.getAttribute('url').match(/media\/([^\/]+)/)||[])[1]||'';if(cs.indexOf(name)<0)return;
o.push({u:new URL(g('link')).pathname,t:g('title'),d:lead(g('description')),i:i,alt:'',w:0,by:g('dc:creator'),ts:Date.parse(g('pubDate')),c:Object.keys(S).filter(function(k){return cs.indexOf(S[k].r)>-1}).map(function(k){return ID[k]}),mn:0,ph:/^16b519_/.test(i)?2:0})});return o}
var ID={'gator-football':C.fb,'gator-basketball':C.bb,'gator-recruiting':C.rec,'gator-womens-basketball':C.wb,'transfer-portal':C.tp,'the-buddy-martin-show':C.show},
host,R,K,cfg,list=[],page=1,end=false,busy=false,filt=-1,show=9,timer;
function merge(a){var by={};list.forEach(function(x){by[x.u]=x});a.forEach(function(x){var y=by[x.u];if(!y){list.push(x);by[x.u]=x}else if(!y.w&&x.w)for(var k in x)y[k]=x[k]});list.sort(function(p,q){return q.ts-p.ts})}
function hit(x){return filt<0||x.by===Q[filt][0]}
/* Show a writer's chip only when it narrows the list; no writer chips, no filter bar. */
function chips(){var any=0;[].forEach.call(R.querySelectorAll('.chip'),function(c){var i=+c.dataset.i,n;if(i<0)return;n=list.filter(function(x){return x.by===Q[i][0]}).length;c.hidden=i!==filt&&(!n||n===list.length);any|=!c.hidden});$('.bar').hidden=!any}
/* ---------- drawing ---------- */
function meta(x){return'<p class="m">'+(x.by?'<b>'+e(x.by)+'</b>':'')+'<time datetime="'+new Date(x.ts).toISOString()+'">'+day(x.ts)+'</time>'+(x.c.indexOf(C.show)>-1?'<span class="v">Watch</span>':x.mn?'<span class="mn">'+x.mn+' min read</span>':'')+'</p>'}
function text(x,h,d,top){return'<div class="t">'+(top?meta(x):'')+'<'+h+'><a href="'+e(x.u)+'">'+e(x.t)+'</a></'+h+'>'+(d&&x.d?'<p class="d">'+e(x.d)+'</p>':'')+(top?'':meta(x))+'</div>'}
function box(x,w,sz,g){return'<span class="im">'+img(x,w,sz,g)+'</span>'}
function side(x){return'<article class="s">'+box(x,512,'(max-width:820px) 124px, 512px')+text(x,'h3')+'</article>'}
function row(x){return'<article class="s">'+box(x,420,'(max-width:820px) 124px, 210px')+text(x,'h3')+'</article>'}
function layout(a){var x=a[0],h='',i=1,k=0,since=0,flip=0,flips=0,cyc=cfg.v?['P','R']:['R','T','P'],n,b;if(!x)return'';
h='<article class="s L'+(x.ph?' ph':'')+'">'+box(x,900,'(max-width:820px) 100vw, 800px',1)+text(x,'h2',1)+'</article>';
while(i<a.length){b=a.length-i;if(b>2&&a[i].ph>flips&&since!==1){h+='<div class="F'+(flip?' z':'')+'"><article class="s g">'+box(a[i],1400,'(max-width:820px) 100vw, 1400px')+text(a[i],'h3')+'</article><div class="o">'+a.slice(i+1,i+3).map(side).join('')+'</div></div>';flip=!flip;flips=1;i+=3;since=1;continue}
n=cyc[k++%cyc.length];if(b<3)n='R';since=0;x=a.slice(i,i+=n==='R'?2:3);
h+='<div class="'+n+'">'+x.map(n==='R'?row:function(y){return'<article class="s">'+(n==='P'?box(y,480,'(max-width:820px) 92vw, 400px'):'')+text(y,'h3',n==='T',n==='T')+'</article>'}).join('')+'</div>'}return h}
function $(s){return R.querySelector(s)}
function say(s){$('.st').textContent=s}
/* ---------- new look (Football first, Jan. 2, 2027) ---------- */
/* Clean photos for stories whose cover has lettering: [media id, alt, focal x_y]. A story without one shows its whole cover. */
var PH={'franz-beard-one-missed-block-fourth-and-dumber':['d3cfa5_a839cbeab4d1448d83cffa08bf425cd9~mv2.jpg','Florida coach Jon Sumrall stands on the field'],
'five-things-to-watch-when-the-gators-play-nebraska':['d3cfa5_8bd11482b8be4e69ab7314687fec9a9d~mv2.jpg','Florida running back Duke Clark scores against Auburn','0.50_0.15'],
'florida-nebraska-reliaquest-bowl-preview-2026':['d3cfa5_bf6fd7674f414338b217f2ef5b0d64b4~mv2.jpg','Florida running back Jadan Baugh celebrates in The Swamp','0.50_0.25'],
'jeramiah-mccloud-transfer-portal-florida-defensive-line':['d3cfa5_7207938c37b9428fa8a563b4486ffd46~mv2.jpg','Florida defensive lineman Jeramiah McCloud with teammates','0.50_0.25'],
'tramell-jones-jr-transfer-portal-florida-quarterback':['d3cfa5_9b565fc77d994efea7534dabe49e81ee~mv2.jpg','Florida quarterback Tramell Jones Jr. on the sideline','0.50_0.20'],
'florida-nebraska-halftime-reliaquest-bowl':['d3cfa5_aae762658c5e43a49590625d865d0424~mv2.jpg','Duke Clark celebrates with teammates in Tampa'],
'aaron-philo-florida-2027-quarterback':['d3cfa5_adcf4af19c084bb3a3930a05c14fc8a5~mv2.jpg','Florida quarterback Aaron Philo throws downfield against Florida State','0.50_0.34'],
'franz-beard-florida-at-texas-sec-opener':['d3cfa5_cce61fa143fc44bc87ead192bfac803c~mv2.jpg','Florida forward Thomas Haugh dunks against Georgia Tech in Orlando','0.50_0.29'],
'florida-texas-basketball-preview-paint-foul-line':['d3cfa5_59726cc67c5346a68845e2a5334c95af~mv2.jpg','Florida center Rueben Chinyelu looks across the court','0.42_0.27']};
/* Every story uses its own cover unless PH names a clean photo for it: [media id, alt text, focal point]. */
var SC={u:'/post/florida-nebraska-reliaquest-bowl-recap',end:1800421200000,n:[['22','Nebraska',1],['18','Florida',0]],i:'d3cfa5_c3e86eccd0f44937844e54a189df4ad7~mv2.jpg',alt:'Florida linemen huddle on the sideline'},
FC={'Buddy Martin':'d3cfa5_717c5dfc188b40acb2583fc3c02a39ac~mv2.jpg','Franz Beard':'d3cfa5_a17916282eab45f6b74fc60375370f76~mv2.jpg','Eddie Gilley':'d3cfa5_4c5abea6bb0846e1a0ef6f7792d5826d~mv2.jpg'},
HUB=/playoff-bracket|year-one-florida/;
function im(i,w,h,sz,alt,now,f){return'<img src="'+pic(i,w,h,f)+'" srcset="'+[.5,1,1.7].map(function(k){return pic(i,Math.round(w*k),Math.round(h*k),f)+' '+Math.round(w*k)+'w'}).join(', ')+'" sizes="'+sz+'" width="'+w+'" height="'+h+'" alt="'+e(alt)+'" '+(now?'fetchpriority="high"':'loading="lazy"')+' decoding="async">'}
function shot(x,w,sz,now){var p=PH[x.u.slice(6)],c=!p&&!x.ph,h=Math.round(w*(now&&!c?.6667:.5625));return'<div class="p'+(c?' cv':'')+'">'+(p?im(p[0],w,h,sz,p[1],now,p[2]):x.i?im(x.i,w,h,sz,x.alt,now):'')+'</div>'}
function ago(t){var m=Math.round((Date.now()-t)/6e4);return m<60?Math.max(1,m)+' min ago':m<1440?Math.round(m/60)+(m<90?' hour ago':' hours ago'):day(t)}
function tm(x){return'<time datetime="'+new Date(x.ts).toISOString()+'"'+(Date.now()-x.ts<216e5?' class="nw"':'')+'>'+ago(x.ts)+'</time>'}
function by(x){return'<p class="by">'+(x.by?'<b>'+e(x.by)+'</b>, ':'')+tm(x)+'</p>'}
function lk(x){return'<a href="'+e(x.u)+'">'+e(x.t)+'</a>'}
function card(x,w,sz){return'<article class="k">'+shot(x,w,sz)+'<div><h3>'+lk(x)+'</h3>'+by(x)+'</div></article>'}
/* ---------- free email and All Access ---------- */
var API='https://www.wixapis.com',TK='gbm-capture-token',AR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M10.5 4.5L16 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
SALE=Date.UTC(2027,0,4,4,59,59),PL='/pricing-plans?utm_source=site&utm_medium=section&utm_campaign=section_';
function gt(a,k){try{return W[a].getItem(k)}catch(x){return null}}
function pt(a,k,v){try{W[a].setItem(k,v)}catch(x){}}
function log(o){try{W.gtag&&W.gtag('event','section_ask',{outcome:o,section:K})}catch(x){}}
function known(){return gt('localStorage','gbm-capture-joined')||gt('localStorage','gbm-capture-pending')}
function token(){try{var t=JSON.parse(gt('sessionStorage',TK)||'null');if(t&&t.t&&t.x>Date.now()+6e4)return Promise.resolve(t.t)}catch(x){}return fetch(API+'/oauth2/token',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:'1565816d-bbbc-45c1-b82a-31f10d3e2c71',grantType:'anonymous'})}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j.access_token)throw 0;pt('sessionStorage',TK,JSON.stringify({t:j.access_token,x:Date.now()+(+j.expires_in||14400)*1e3}));return j.access_token})}
function send(m){return token().then(function(t){return fetch(API+'/form-submission-service/v4/submissions',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json',Authorization:t},body:JSON.stringify({submission:{formId:'6babfee8-147f-428a-9e14-6b72f6225835',submissions:{email_gatorbait:m,subscribe_gatorbait:true}}})})}).then(function(r){if(r.status===401)pt('sessionStorage',TK,'');if(!r.ok)throw 0})}
function ask(sent){return sent?'<h2>You\u2019re on the list</h2><p role="status">Watch your inbox for GatorBait.</p>':known()?'<h2>Read every story</h2><p>Every column, recruiting and portal story, and the Magazine.</p><a class="bt" href="'+PL+'rail">See All Access '+AR+'</a>':
'<h2>'+e(cfg.n==='Magazine'?'GatorBait':cfg.n)+' news in your inbox</h2><p>Free GatorBait stories and columns by email.</p><form novalidate><input type="email" name="email" aria-label="Your email address" placeholder="Your email address" autocomplete="email" inputmode="email" autocapitalize="off" maxlength="254"><span class="hp" aria-hidden="true"><input type="text" name="company" tabindex="-1" autocomplete="off"></span><button class="bt" type="submit"><span>Sign up free</span>'+AR+'</button></form><p class="er" role="alert"></p><p class="s">By signing up, you agree to get GatorBait emails. Unsubscribe anytime. <a href="/policies">Privacy policy</a></p>'}
function join(f){var b=f.querySelector('button'),x=f.elements.email,er=f.parentNode.querySelector('.er'),m=x.value.trim();if(b.disabled)return;if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)){er.textContent='Please check your email address.';x.setAttribute('aria-invalid','true');return x.focus()}
x.removeAttribute('aria-invalid');er.textContent='';b.disabled=true;b.firstChild.textContent='Signing you up';(f.elements.company.value?Promise.resolve():send(m)).then(function(){pt('localStorage','gbm-capture-joined',String(Date.now()));log('submitted');$('.em').innerHTML=ask(1)},function(){b.disabled=false;b.firstChild.textContent='Sign up free';er.textContent='That didn\u2019t go through. Please try again in a minute.';log('failed')})}
function offer(){var on=Date.now()<=SALE;return'<section class="sb"><div class="p">'+im('d3cfa5_c34519c9c35d478fbf0a9d0b3ab6aebf~mv2.jpg',640,360,'(max-width:760px) 92vw, 300px','Cover of the GatorBait Magazine bowl issue')+'</div><div><h2>'+(on?'Your first year is $69':'Read everything with All Access')+'</h2><p>Every story and column, the recruiting and portal trackers, and every issue of the Magazine.'+(on?' Use code <code>PORTAL69</code> at checkout through Sunday, Jan.\u00a03.':'')+'</p><p class="s">'+(on?'Regular price $99. Renews at $99 a year until canceled. All sales final.':'$9.99 a month or $99 a year.')+'</p></div><a class="bt" href="'+PL+'pages">'+(on?'Get All Access':'See plans')+' '+AR+'</a></section>'}
function drawNB(){var m=$('.more'),a=list.slice(),L,md=[],s,co=[],al,h='',g,T=Date.now();function take(f){for(var i=0;i<a.length;i++)if(f(a[i]))return a.splice(i,1)[0]}function real(q){return!HUB.test(q.u)}
L=take(real)||a.shift();if(!L)return;if(T<SC.end)s=take(function(q){return q.u===SC.u});
[0,1,2].forEach(function(){var q=take(real);q&&md.push(q)});
Q.forEach(function(q){if(FC[q[0]]&&co.length<3){var c=take(function(z){return z.by===q[0]});c&&co.push([c,q[1]])}});al=a.splice(0,Math.min(3,a.length));
h='<div class="fr"><article class="k ld">'+shot(L,840,'(max-width:760px) 100vw, 660px',1)+'<h2>'+lk(L)+'</h2>'+(L.d?'<p class="d">'+e(L.d)+'</p>':'')+by(L)+'</article><div class="md">'+md.map(function(q,i){return card(q,420,'(max-width:760px) 128px, 300px').replace('"k"','"k'+(i>1?' tx':'')+'"')}).join('')+'</div><div class="rr">'+(al.length?'<div><h2 class="t2"><i></i>Latest</h2><ul class="rl">'+al.map(function(q){return'<li>'+tm(q)+'<h3>'+lk(q)+'</h3></li>'}).join('')+'</ul></div>':'')+'<div class="emh"></div></div></div>';
if(s)h+='<section class="sc"><div class="p">'+im(SC.i,480,300,'(max-width:760px) 92vw, 230px',SC.alt)+'</div><dl><small>Final, ReliaQuest Bowl</small>'+SC.n.map(function(q){return'<dt'+(q[2]?'':' class="o"')+'>'+q[1]+'</dt><dd'+(q[2]?'':' class="o"')+'>'+q[0]+'</dd>'}).join('')+'</dl><div><h3>'+lk({u:s.u,t:s.t.replace(/^[^:]*\d+: /,'')})+'</h3>'+(s.d?'<p class="d">'+e(s.d)+'</p>':'')+'</div></section>';
if(co.length)h+='<h2 class="hd">Columns</h2><div class="co n'+co.length+'">'+co.map(function(q){var c=q[0];return'<article><img src="'+pic(FC[c.by],176,176)+'" width="72" height="72" alt="" loading="lazy"><div><a href="'+B+q[1]+'"><b>'+e(c.by)+'</b></a><h3>'+lk(c)+'</h3>'+(c.d?'<p class="d">'+e(c.d)+'</p>':'')+'</div></article>'}).join('')+'</div>';
h+=offer();g=a.slice(0,Math.max(0,show-5));if(g.length)h+='<h2 class="hd">More '+e(cfg.n.toLowerCase())+'</h2><div class="gr n'+Math.min(4,g.length)+'">'+g.map(function(q){return card(q,420,'(max-width:760px) 128px, 300px')}).join('')+'</div>';
var old=$('.em');$('.ls').innerHTML=h;if(!old){old=D.createElement('section');old.className='em';old.innerHTML=ask()}$('.emh').replaceWith(old);
m.hidden=end&&a.length<=g.length;if(!busy){m.removeAttribute('aria-busy');m.lastChild.textContent='Show more stories'}say(list.length-a.length+g.length+' stories shown');ld(list.slice(0,show))}
function buildNB(){var c=cfg;R.innerHTML='<style>'+CSSN+'</style><div class="w"><div class="hh"><h1>'+e(c.n)+'</h1><nav class="tl" aria-label="'+e(c.n)+' pages">'+c.j.map(function(j){return'<a class="key" href="'+(j[1]||'#'+j[2])+'"'+(j[2]?' data-a="'+j[2]+'"':'')+'>'+e(j[0])+'</a>'}).join('')+'<a data-find href="/search">'+LENS+'Find a story</a></nav></div>'+
'<p class="st" role="status"></p><div class="ls"></div><button class="more" hidden><span>Show more stories</span></button><nav class="nb3" aria-label="More sections"><span>More Gators</span>'+c.x.map(function(k){return'<a class="key" href="'+B+k+'">'+e(S[k].s||S[k].n)+'</a>'}).join('')+'</nav></div>';
R.addEventListener('submit',function(v){v.preventDefault();join(v.target)});wire()}
function draw(){if(cfg.nb)return drawNB();var a=list.filter(hit),q=Q[filt],m=$('.more'),n=Math.min(show,a.length);chips();
$('.ls').innerHTML=layout(a.slice(0,show))+(!a.length&&!busy?'<p class="e">Nothing from '+e(q?q[0]:cfg.n)+' in the newest stories here.'+(q?' <a href="'+B+q[1]+'">See all '+e(q[0])+' stories</a>':'')+'</p>':'');
if(!a.length&&busy)$('.ls').innerHTML=sk();
m.hidden=end&&a.length<=show;if(!busy){m.removeAttribute('aria-busy');m.lastChild.textContent='Show more stories'}
if(list[0])$('.nw').textContent='Newest story '+day(list[0].ts)+', '+clock(list[0].ts);
say(n+' stories shown');ld(a.slice(0,show))}
function sk(){return'<div class="sk L"><span class="im"></span><div class="t"><i></i><i></i><i style="width:60%"></i></div></div>'}
function ld(a){var u='https://www.gatorbaitmedia.com',s=D.getElementById('gbm-sec-ld')||D.head.appendChild(D.createElement('script'));s.id='gbm-sec-ld';s.type='application/ld+json';
s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',url:u+B+K,name:'Florida Gators '+cfg.n,mainEntity:{'@type':'ItemList',itemListElement:a.map(function(x,i){return{'@type':'ListItem',position:i+1,url:u+x.u,name:x.t}})}}).replace(/</g,'\\u003c')}
/* Next page of this category. cb(ok) */
function next(cb){if(end)return cb(true);busy=true;page++;fetch(B+K+'/page/'+page,{credentials:'same-origin'}).then(function(r){if(r.status===404)return null;if(!r.ok)throw 0;return r.text()}).then(function(t){var p=t&&fromPage(t),n=list.length;if(p)merge(p);if(!p||!p.length||list.length===n&&p.length<5)end=true;busy=false;cb(true)}).catch(function(){page--;busy=false;cb(false)})}
/* Load until the current view has enough stories, at most 3 pages at a time. */
function need(n,tries,cb){if(list.filter(hit).length>=n||end||!tries)return cb(true);next(function(ok){ok?need(n,tries-1,cb):cb(false)})}
function more(b){if(busy)return;var a=list.filter(hit).length,keep=filt,at=Math.min(show,a);show+=8;if(a>=show||end){draw();return focus(at)}
b.setAttribute('aria-busy','true');b.lastChild.textContent='Loading stories';say('Loading stories');need(show,3,function(ok){if(keep===filt){draw();if(!ok){b.lastChild.textContent='Could not load. Try again';say('Stories could not load')}else focus(at)}})}
function focus(n){var a=$('.ls').querySelectorAll(cfg.nb?'.gr h3 a':'.t a')[cfg.nb?Math.max(0,n-5):n];a&&a.focus({preventScroll:true})}
function pick(i){filt=i;show=9;[].forEach.call(R.querySelectorAll('.chip'),function(c){c.setAttribute('aria-pressed',+c.dataset.i===i)});
if(list.filter(hit).length>=4||end||busy)return draw();var b=$('.chip[aria-pressed=true]');b.setAttribute('aria-busy','true');busy=true;draw();busy=false;say('Loading stories');need(4,3,function(){b.removeAttribute('aria-busy');if(filt===i)draw()})}
function build(){if(cfg.nb)return buildNB();var c=cfg,p=c.i;R.innerHTML='<style>'+CSS+'</style><header class="hero"><picture><source media="(max-width:820px)" srcset="'+pic(p,430,540,c.m)+' 1x, '+pic(p,860,1080,c.m)+' 2x"><img src="'+pic(p,1600,730,c.o?0:c.f,c.o)+'" srcset="'+pic(p,1600,730,c.o?0:c.f,c.o)+' 1600w, '+pic(p,2560,1168,c.o?0:c.f,c.o)+' 2560w" sizes="100vw" alt="'+e(c.a)+'" fetchpriority="high"></picture>'+
(c.k?'<div class="cv" aria-hidden="true">'+c.k.map(function(k){return'<img src="'+pic(k,440,587)+'" alt="">'}).join('')+'</div>':'')+
'<div class="w"><h1'+(c.l?' class="l"':'')+' style="--z:'+(186/Math.max.apply(0,c.n.split(' ').map(function(q){return q.length}))).toFixed(1)+'vw">'+e(c.n)+'</h1><div class="fr"><p class="nw">&nbsp;</p><small>'+e(c.c)+'</small></div><nav class="tray n'+c.j.length+'" aria-label="'+e(c.n)+' pages">'+
c.j.map(function(j){return'<a class="key" href="'+(j[1]||'#'+j[2])+'"'+(j[2]?' data-a="'+j[2]+'"':'')+'>'+e(j[0])+'</a>'}).join('')+'<a class="key find" data-find href="/search">'+LENS+'Find</a></nav></div></header>'+
'<div class="w"><div class="bar" role="group" aria-label="Filter stories"><button class="chip" data-i="-1" aria-pressed="true">All stories</button>'+Q.map(function(q,i){return'<button class="chip" data-i="'+i+'" aria-pressed="false">'+e(q[0])+'</button>'}).join('')+'</div><p class="st" role="status"></p><div class="ls">'+sk()+'</div><button class="more" hidden><span>Show more stories</span></button></div>'+
'<nav class="nx" aria-labelledby="nx"><div class="w"><h2 id="nx">Keep going</h2><div class="tl">'+c.x.map(function(k){var s=S[k];return'<a href="'+B+k+'"><img src="'+pic(s.i,640,340,s.f)+'" width="640" height="340" alt="" loading="lazy"><span>'+e(s.s||s.n)+'</span></a>'}).join('')+'</div><div class="ct"><a class="sub" href="/pricing-plans?utm_source=site&utm_medium=section&utm_campaign=section_pages">Subscribe</a><a class="key" href="/#gl-email">Get the free email</a></div></div></nav>';wire()}
function wire(){R.addEventListener('click',function(v){var b=v.target.closest('button,a'),t;if(!b)return;if(b.dataset.i)return pick(+b.dataset.i);if(b.className==='more')return more(b);
if(v.metaKey||v.ctrlKey||v.shiftKey||v.button)return;
if('find'in b.dataset&&W.GBMFind){v.preventDefault();return W.GBMFind.open(b)}
if(b.dataset.a){t=D.getElementById(b.dataset.a);if(t){v.preventDefault();return go(t)}if(!b.getAttribute('href').indexOf('#')){v.preventDefault();b.setAttribute('aria-busy','true');var n=0,z=setInterval(function(){t=D.getElementById(b.dataset.a);if(t||n++>40){clearInterval(z);b.removeAttribute('aria-busy');t&&go(t)}},200);return}}
if(/key|sub/.test(b.className))b.setAttribute('aria-busy','true')});
W.addEventListener('pageshow',function(){[].forEach.call(R.querySelectorAll('a[aria-busy]'),function(a){a.removeAttribute('aria-busy')})})}
/* A page key that points at a closed group opens it. */
function go(t){if(t.tagName==='DETAILS')t.open=true;if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');t.style.scrollMarginTop='76px';t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});t.focus({preventScroll:true})}
/* ---------- mounting ---------- */
function vw(){var w=H.clientWidth;if(w>300&&host)host.style.setProperty('--gs-vw',w+'px')}
function place(){var f=D.querySelector('[data-hook=feed-page-root]'),a=cfg.h&&D.getElementById(cfg.h)||D.getElementById('gbm-np')||f;if(!a||!a.parentNode)return false;
if(host.nextSibling!==a)a.parentNode.insertBefore(host,a);if(f&&H.classList.contains('gs-on')){f.setAttribute('inert','');f.setAttribute('aria-hidden','true')}
var r=D.getElementById('rt-h');if(r)r.setAttribute('aria-level','2');return true}
function stop(){clearInterval(timer);host&&host.remove();H.classList.remove('gs-on');var f=D.querySelector('[data-hook=feed-page-root]');if(f){f.removeAttribute('inert');f.removeAttribute('aria-hidden')}host=null}
function start(){K=slug();cfg=S[K];if(!cfg)return;host=D.createElement('section');host.id='gbm-sec';host.setAttribute('aria-label',cfg.n);R=host.attachShadow({mode:'open'});build();
var st=D.getElementById('gbm-sec-page')||D.head.appendChild(D.createElement('style'));st.id='gbm-sec-page';st.textContent=PAGE;
var n=0,ok=false;timer=setInterval(function(){try{n++;if(place())vw();var j=D.getElementById('wix-warmup-data');
if(!ok&&j&&D.readyState!=='loading'){var p=posts(j.textContent);if(p&&p.length){ok=true;list=[];merge(p);W.__GBM_NP_FAIL__=1;H.classList.add('gs-on');H.classList.remove('gbm-np-pre','gbm-np-on');draw();after()}}
if(!ok&&n>60)stop();if(n>150)clearInterval(timer)}catch(x){stop()}},100)}
function after(){var f=W.__GBM_NP_RSS__||fetch('/blog-feed.xml').then(function(r){return r.text()});
Promise.resolve(f).then(function(x){if(typeof x==='string'&&x){merge(fromFeed(x,cfg.r));draw()}}).catch(function(){}).then(function(){var c=navigator.connection||{};if(list.length<9&&!c.saveData&&!/2g|3g/.test(c.effectiveType||''))(W.requestIdleCallback||setTimeout)(function(){if(!busy&&filt<0)need(9,1,draw)})})}
var CSS='__CSS__',CSSN='__NB__',PAGE='__PAGE__';
W.__GBM_SEC__={stop:stop};start();addEventListener('resize',vw);
addEventListener('gbmroutechange',function(){if(slug()!==K){stop();list=[];page=1;end=false;filt=-1;show=9;start()}});
})();
