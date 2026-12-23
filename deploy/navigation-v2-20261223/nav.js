(function(){'use strict';if(window.__GN2__)return;window.__GN2__=1;
var C='/gatorbait-media-blogs/categories/',L='/gatorbait-media-blogs',D=document,H=D.documentElement,
Q=L+'#gbm-lp-search',P='/pricing-plans?utm_source=site&utm_medium=menu&utm_campaign=holiday_sale_2026',
I='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
S=[['Latest',L],['Football',C+'gator-football',1],['Basketball',C+'gator-basketball',1],['Recruiting',C+'gator-recruiting',1],['Transfer Portal','/transfer-portal',1],['Breaking News',C+'gator-breaking-news'],['Buddy Martin',C+'buddy-s-blog'],['Franz Beard',C+'franz-beard-blog'],['Loren Meadows',C+'loren-meadows-blogs'],['Eddie Gilley',C+'eddie-gilley-blog'],['Carlton Reese',C+'carlton-reese'],['Baseball',C+'gator-baseball'],['Softball',C+'gator-softball'],['Gymnastics',C+'gator-gymnastics'],['Gators in the NFL',C+'gators-in-the-nfl']];
function p(){return location.pathname.replace(/\/+$/,'')||'/'}
function li(a){return'<li'+(a[2]?' class="gn-ph"':'')+'><a data-gbm-route href="'+a[1]+'">'+a[0]+'</a></li>'}
function ul(c,l){return'<ul class="'+c+'">'+l.map(li).join('')+'</ul>'}
function menu(){var a=D.querySelector('#gbm-mobile-drawer-root .gbm-ms-panel'),t=D.getElementById('gbm-mobile-menu-toggle');if(!a||D.getElementById('gn-m'))return;
var n=D.createElement('nav');n.id='gn-m';n.setAttribute('aria-label','Main');
n.innerHTML='<a class="gn-find" href="'+Q+'">'+I+'Search stories</a>'+ul('gn-top',[['Football',S[1][1]],['Basketball',S[2][1]],['Recruiting',S[3][1]],['Transfer Portal',S[4][1]],['Latest news',L]])+
'<h2>Florida football</h2>'+ul('gn-two',[['Schedule','/florida-football-schedule'],['Roster','/florida-football-roster'],['Stats','/florida-football-stats'],['Gators in the NFL',C+'gators-in-the-nfl']])+
'<h2>Shows and magazine</h2>'+ul('gn-two',[['Buddy Martin Show','/the-buddy-martin-show'],['Podcasts','/the-buddy-martin-show#podcasts'],['Magazine','/magazine'],['Message board','/group/the-gatorbait-board/discussion']])+
'<h2>Columnists</h2>'+ul('gn-two',[S[6],S[7],S[8],S[9],S[10]])+
'<div class="gn-act"><a class="gbm-hsub" href="'+P+'">Subscribe</a><ul>'+li(['Sign in','/account/my-account'])+'<li><a href="https://gatorbait2026.itemorder.com/shop/home/" target="_blank" rel="noopener" aria-label="Shop gear (opens in a new tab)">Shop gear</a></li>'+li(['Contact','/contact'])+'</ul></div>';
a.appendChild(n);
t&&t.addEventListener('click',function(){setTimeout(function(){var c=a.querySelector('.gbm-ms-close');if(c&&H.classList.contains('gbm-mobile-menu-open')){a.scrollTop=0;c.focus({preventScroll:true})}},40)});
a.querySelector('.gbm-ms-close').addEventListener('click',function(){t&&t.focus()});
a.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var f=[].filter.call(a.querySelectorAll('a,button'),function(x){return x.getClientRects().length}),i=f.indexOf(D.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}})}
function strip(){var e=p(),on=/^\/post\//.test(e)||e.indexOf(C)===0,o=D.getElementById('gn-c'),h=D.getElementById('gbm-site-header');H.classList.toggle('gn-on',on);
if(!on){o&&o.remove();return}if(!h)return;
if(!o){o=D.createElement('nav');o.id='gn-c';o.setAttribute('aria-label','Categories');o.innerHTML='<div class="gn-in">'+ul('',S)+'<a class="gn-s" href="'+Q+'" aria-label="Search stories">'+I+'</a></div>'}
var z=D.getElementById('gbm-mobile-shell-host');if(z&&z.parentNode===h.parentNode&&h.compareDocumentPosition(z)&4)h=z;if(h.nextElementSibling!==o)h.after(o);
var c=e,k=D.querySelectorAll('ul[aria-label="Post categories"] a'),u=o.querySelector('ul'),m=null,i,l=[].slice.call(o.querySelectorAll('li a'));
if(/^\/post\//.test(e)){c='';for(i=0;i<k.length&&!c;i++){var x=new URL(k[i].href).pathname;l.some(function(a){return a.getAttribute('href')===x})&&(c=x)}}
l.forEach(function(a){var y=a.getAttribute('href')===c;y&&(m=a);y?a.setAttribute('aria-current',c===e?'page':'true'):a.removeAttribute('aria-current')});
if(m&&o.getAttribute('data-c')!==c){o.setAttribute('data-c',c);u.scrollLeft=m.offsetLeft-u.offsetLeft-16}}
function heads(){D.querySelectorAll('#gbm-site-header .sh-cta span,#gbm-live .sh-header a.sh-join span').forEach(function(s){if(s.textContent!=='Subscribe')s.textContent='Subscribe'});
D.querySelectorAll('#gbm-site-header nav a,#gbm-live .sh-header nav a').forEach(function(a){if(a.textContent==='Recruiting Tracker')a.textContent='Recruiting';
if(a.textContent==='More Sports')a.textContent='Latest';if(a.textContent==='Free email')a.style.setProperty('display',innerWidth<1440?'none':'block','important')})}
function mail(){if(p()!=='/'||location.hash!=='#gl-email')return;var n=0,t=setInterval(function(){var e=D.getElementById('gl-email');if(e||n++>40){clearInterval(t);e&&e.scrollIntoView({block:'center'})}},250)}
function run(){try{menu();strip();heads()}catch(e){}}
var q=0,o=new MutationObserver(function(){q||(q=requestAnimationFrame(function(){q=0;run()}))});
function go(){run();o.disconnect();o.observe(H,{childList:true,subtree:true});setTimeout(function(){o.disconnect()},12e3)}
D.addEventListener('gbm:mobile-shell-ready',run);addEventListener('popstate',go);addEventListener('gbmroutechange',go);addEventListener('hashchange',mail);go();mail()})();
