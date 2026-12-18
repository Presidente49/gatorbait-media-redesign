#!/usr/bin/env node
// Prints/writes the Wix loader embed for the roster section module, pinned to a commit.
//   node tools/rosters/make-loader.mjs <40-hex-commit-sha> [--out deploy/rosters-20261218/loader.html] [--routes-only-test]
// The loader is small (well under the 15,000-character Wix embed cap): it sets window.__GBM_ROSTERS__ (pinned sha, SRI for each data file,
// route table, host list), hides the host page while a roster route loads, then adds the module script with an integrity attribute,
// trying cdn.jsdelivr.net, then gcore, then fastly (whichever serves a fresh commit). Data files are fetched by the module with the same integrity values.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
// Football only for now: the men's and women's basketball section pages belong to the sections module (tools/sections).
// To add a sport here later, add its route and its data file; the module itself already draws any sport JSON from tools/rosters/refresh-rosters.mjs.
export const ROUTES = [
  { re: '^/florida-football-roster/?$', sport: 'football' },
];
export const NAV = [['football', 'Football', '/florida-football-roster']];
export const HOSTS = ['cdn.jsdelivr.net', 'gcore.jsdelivr.net', 'fastly.jsdelivr.net'];
export const sri = (file) => 'sha384-' + crypto.createHash('sha384').update(fs.readFileSync(path.join(ROOT, file))).digest('base64');

export function loaderHtml(sha) {
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('need a full 40-hex commit sha');
  const cfg = {
    sha, hosts: HOSTS, routes: ROUTES, nav: NAV, previewParam: 'gbmroster', promoUntil: '2027-01-01T05:00:00Z',
    sri: { football: sri('sports-live/rosters/football.json') },
  };
  const bundle = sri('sports-live/rosters/roster-section.js');
  return `<!-- GBM_ROSTERS_V1 sha=${sha} routes=/florida-football-roster -->
<style id="gbm-rs-shell">html.gbm-rspre #SITE_PAGES{visibility:hidden!important}</style><script id="gbm-rs-loader">(function(){
if(window.__GBM_RSL__)return;window.__GBM_RSL__=1;
var C=window.__GBM_ROSTERS__=${JSON.stringify(cfg)},B=${JSON.stringify(bundle)},H=document.documentElement,st=0,busy=0;
function on(){if(new RegExp('[?&]'+C.previewParam+'=football(&|$)').test(location.search||''))return 1;var p=(location.pathname||'').replace(/\\/+$/,'')||'/';for(var i=0;i<C.routes.length;i++){if(new RegExp(C.routes[i].re).test(p))return 1}return 0}
function stop(){H.classList.remove('gbm-rspre')}
function add(i){if(i>=C.hosts.length){busy=0;stop();return}
var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.integrity=B;s.src='https://'+C.hosts[i]+'/gh/Presidente49/gatorbait-media-redesign@'+C.sha+'/sports-live/rosters/roster-section.js';
s.onerror=function(){s.remove();add(i+1)};document.head.appendChild(s)}
function sync(){if(!on()){stop();if(window.__GBM_RS__&&window.__GBM_RS__.sync)window.__GBM_RS__.sync();return}
if(window.__GBM_RS__&&window.__GBM_RS__.booted){window.__GBM_RS__.sync();return}
if(busy)return;busy=1;H.classList.add('gbm-rspre');setTimeout(stop,7000);add(0)}
var lp=location.pathname+location.search;setInterval(function(){var c=location.pathname+location.search;if(c!==lp){lp=c;sync()}},400);
window.addEventListener('popstate',sync);sync();
})();</script>
`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  const sha = process.argv[2]; const oi = process.argv.indexOf('--out');
  const html = loaderHtml(sha);
  if (oi > -1) { fs.mkdirSync(path.dirname(process.argv[oi + 1]), { recursive: true }); fs.writeFileSync(process.argv[oi + 1], html); }
  console.log(`loader ${html.length} chars (cap 15000)`);
  if (oi < 0) process.stdout.write(html);
}
