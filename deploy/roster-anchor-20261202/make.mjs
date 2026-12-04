// Derives the two candidates from the exact live bodies. Every replacement must match exactly once.
import fs from 'node:fs';
const rd = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
function edit(src, edits, label) {
  let s = src;
  for (const [a, b, name] of edits) {
    const n = s.split(a).length - 1;
    if (n !== 1) throw new Error(`${label}: "${name}" matched ${n} times`);
    s = s.replace(a, () => b);
  }
  return s;
}

// ---------- 4e41f692: Reference Desk (owner of the anchor) ----------
const ref = rd('4e41f692-live.html');
const CSS_ADD =
  // Reserve the schedule block's height the moment the roster page mounts (before ESPN answers), so nothing is pushed down later.
  '.gbm-ref.gbm-ref-wait{min-height:var(--gbm-sched-h,700px)}' +
  // The widget moves the Wix site container (and its page-background layer) below the 13,000 px roster; hide the (body-coloured) background group there so the move is not a layout shift.
  // (Wix's page background is rgb(244,246,250), the same colour as <body>, so nothing visible changes.)
  'html:has(#gbm-rosterpage) #BACKGROUND_GROUP{display:none!important}' +
  // #schedule (the id the links-embed gives this block\'s h2) lands below the sticky phone header, as the browser\'s own fragment scroll would.
  '#gbm-sched #schedule{scroll-margin-top:100px}';
const NEW_GO =
  // one owner for #schedule / #roster / #gbm-opp
  "var HASH={'#schedule':'gbm-sched','#roster':'gbm-rosterpage','#gbm-opp':'gbm-opp'},GUIDE=/^\\/(roster|football-roster|post\\/florida-gators-2026-roster-and-schedule-update-auburn-opens-sec-play)\\/?$/,A={until:0},W;\n" +
  "function arm(){var h=HASH[location.hash]&&GUIDE.test(location.pathname)?location.hash:'';A={h:h,t0:Date.now(),done:0,user:0,top:null,at:0,j:0,until:h?Date.now()+3e4:0};clearInterval(W);if(h){wrap();W=setInterval(chk,120)}}\n" +
  "function land(el){if(Date.now()-A.j<800)return;A.j=Date.now();el.scrollIntoView({block:'start'})}\n" +
  // pick the element once the block above it has its final height; null = not ready
  "function pick(id){var el=document.getElementById(id);if(id==='gbm-sched'){var h=document.getElementById('schedule');if(el&&h&&el.contains(h))return h}return el}\n" +
  "function want(){var id=HASH[A.h],sc=document.getElementById('gbm-sched'),rp=document.getElementById('gbm-rosterpage');if(!rp)return null;if(id==='gbm-opp')return pick(id);if(sc&&sc.querySelector('table')||D.f>4||Date.now()-A.t0>7e3)return pick(id)||rp;return null}\n" +
  "function chk(){if(A.done||A.user||Date.now()-A.t0>12e3){if(!A.done&&!A.user)A.until=0;clearInterval(W);return}var el=want();if(!el)return;var y=Math.round(el.getBoundingClientRect().top+pageYOffset),f=!document.fonts||document.fonts.status!=='loading';if(y!==A.top||!f){A.top=y;A.at=Date.now();return}if(Date.now()-A.at<250)return;A.done=1;clearInterval(W);land(el)}\n" +
  "var wrapped=0;function wrap(){if(wrapped)return;wrapped=1;['scrollTo','scroll'].forEach(function(m){var o=window[m];if(typeof o==='function')window[m]=function(){if(Date.now()<A.until)return;return o.apply(this,arguments)}})}\n" +
  "['touchmove','wheel'].forEach(function(t){addEventListener(t,function(e){if(e.isTrusted)A.user=1},{passive:true,capture:true})});addEventListener('keydown',function(e){if(e.isTrusted&&/^(Arrow|Page|Home$|End$| $)/.test(e.key))A.user=1},true);\n" +
  "function jump(){if(!HASH[location.hash]||!GUIDE.test(location.pathname))return;var el=pick(HASH[location.hash]);if(el){A.until=Date.now()+1500;land(el)}}\n";
const HOLD =
  "function hold(rp){rp=rp||document.getElementById('gbm-rosterpage');if(!rp||D.off||document.getElementById('gbm-sched'))return;var a=sec('gbm-sched','<p class=\"k\">Florida football</p><h2>2026 Schedule &amp; Results</h2>');a.className='gbm-ref gbm-ref-wait';a.setAttribute('aria-busy','true');rp.parentNode.insertBefore(a,rp)}\n" +
  "if(document.body&&GUIDE.test(location.pathname)){var mo=new MutationObserver(function(){hold()});mo.observe(document.body,{childList:true});setTimeout(function(){mo.disconnect()},2e4)}\n";
const CAL =
  "function cal(a){try{localStorage.setItem('gbm-sched-h',JSON.stringify({w:innerWidth,h:Math.round(a.getBoundingClientRect().height)}))}catch(x){}}\n";
const refV2 = edit(ref, [
  ['}@media(min-width:700px){.gbm-ref{padding-left:20px;padding-right:20px}}</style>', '}@media(min-width:700px){.gbm-ref{padding-left:20px;padding-right:20px}}' + CSS_ADD + '</style>', 'css'],
  ['if(window.__gbmRef)return;window.__gbmRef=1;', 'if(window.__gbmRef)return;window.__gbmRef=1;\n' + CAL, 'cal'],
  [/function go\(\)\{[^\n]*\}\n/.exec(ref)[0], NEW_GO + HOLD, 'go'],
  ['function tick(){var rp=document.getElementById(\'gbm-rosterpage\');', 'function tick(){var rp=document.getElementById(\'gbm-rosterpage\');if(!D.s&&!D.off&&(D.f>4||Date.now()-D.q>8e3)){D.off=1;var w=document.getElementById(\'gbm-sched\');if(w&&w.hasAttribute(\'aria-busy\'))w.remove()}', 'off'],
  ["if(!rp){['gbm-sched','gbm-opp'].forEach(function(i){var e=document.getElementById(i);e&&e.remove()});return}", "if(!rp){['gbm-sched','gbm-opp'].forEach(function(i){var e=document.getElementById(i);e&&e.remove()});return}hold(rp);var s0=document.getElementById('gbm-sched');if(s0&&rp.previousElementSibling!==s0)rp.parentNode.insertBefore(s0,rp);", 'hold'],
  ['if(!D.went){D.went=1;setTimeout(go,60)}}', 'a.removeAttribute(\'aria-busy\');cal(a);if(A.h)A.top=null}', 'sched-go'],
  ["if(location.hash==='#gbm-opp')setTimeout(go,60)}}", '}}', 'opp-go'],
  ["addEventListener('hashchange',go);", "addEventListener('hashchange',function(){arm();jump()});addEventListener('popstate',arm);addEventListener('gbmroutechange',arm);", 'hashchange'],
  ['if(a&&document.getElementById(\'gbm-rosterpage\')&&/#(schedule|roster|gbm-opp)$/.test(a.getAttribute(\'href\')||\'\'))setTimeout(function(){if(a.hash)try{history.replaceState(null,\'\',a.hash)}catch(x){}go()},350)},true);',
   'if(!e.isTrusted)return;A.until=0;if(a&&document.getElementById(\'gbm-rosterpage\')&&/#(schedule|roster|gbm-opp)$/.test(a.getAttribute(\'href\')||\'\')){A.until=Date.now()+1500;setTimeout(function(){if(a.hash)try{history.replaceState(null,\'\',a.hash)}catch(x){}jump()},0)}},true);', 'click'],
  ['tick();setInterval(tick,900);', 'arm();tick();setInterval(tick,900);', 'start'],
], '4e41f692');
fs.writeFileSync(new URL('4e41f692-v2.html', import.meta.url), refV2);

// ---------- 360c9265: roster/schedule links + native anchors ----------
const RESERVE_CSS =
  // Roster page: keep the place of the schedule block (4e41f692 fills it in) so the roster is not pushed down when ESPN answers.
  // Heights are today's measured block (12 games); 4e41f692 stores the real height per width in localStorage and this embed reads it back.
  'html{--gbm-sched-h:700px}@media(max-width:420px){html{--gbm-sched-h:730px}}@media(max-width:375px){html{--gbm-sched-h:765px}}@media(max-width:340px){html{--gbm-sched-h:785px}}\n' +
  'html:not(.gbm-ref-off) body:not(:has(#gbm-sched)) #gbm-rosterpage{margin-top:var(--gbm-sched-h)}\n';
const lnk = rd('360c9265-live.html');
const lnkV7 = edit(lnk, [
  ["    if(id!=='roster'&&id!=='schedule')return;\n    var target=document.getElementById(id);\n    if(target)target.scrollIntoView({block:'start'});",
   "    if(id!=='roster'&&id!=='schedule')return;\n    if(window.__GBMR_LOADER__||document.getElementById('gbm-rosterpage'))return;\n    var target=document.getElementById(id);\n    if(target&&target.getClientRects().length)target.scrollIntoView({block:'start'});", 'jump'],
  ["      headings.forEach(function(h){\n        var text=h.textContent.trim().toLowerCase();",
   "      headings.forEach(function(h){\n        if(window.__GBMR_LOADER__&&h.closest('#SITE_PAGES'))return;\n        var text=h.textContent.trim().toLowerCase();", 'native-ids'],
  ['</style>\n<script id="gbm-football-tools-runtime">', RESERVE_CSS + '</style>\n<script id="gbm-football-tools-runtime">', 'reserve-css'],
  ['window.__GBM_FOOTBALL_TOOLS__=true;', 'window.__GBM_FOOTBALL_TOOLS__=true;\n  try{var c=JSON.parse(localStorage.getItem(\'gbm-sched-h\'));if(c&&c.w===innerWidth&&c.h>300&&c.h<1500)document.documentElement.style.setProperty(\'--gbm-sched-h\',c.h+\'px\')}catch(x){}\n  setTimeout(function(){if(document.getElementById(\'gbm-rosterpage\')&&!document.getElementById(\'gbm-sched\'))document.documentElement.classList.add(\'gbm-ref-off\')},12000);', 'reserve-js'],
], '360c9265');
fs.writeFileSync(new URL('360c9265-v7.html', import.meta.url), lnkV7);
const h = s => { let a = 5381, b = 5381; for (let i = 0; i < s.length; i++) { a = (a * 33 + s.charCodeAt(i)) >>> 0; b = ((b * 33) ^ s.charCodeAt(i)) >>> 0 } return { len: s.length, djb2: a.toString(16), djb2xor: b } };
for (const [n, s] of [['4e41f692-live', ref], ['4e41f692-v2', refV2], ['360c9265-live', lnk], ['360c9265-v7', lnkV7]]) console.log(n, JSON.stringify(h(s)));
