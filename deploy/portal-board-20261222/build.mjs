// Builds the Portal Board PREVIEW (not deployed): node deploy/portal-board-20261222/build.mjs  (run from the repo root)
import fs from 'node:fs';
const DIR = 'deploy/portal-board-20261222';
const P = JSON.parse(fs.readFileSync('recruiting/portal.json', 'utf8'));
const R = JSON.parse(fs.readFileSync(`${DIR}/returns.json`, 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const AP = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
const date = (s) => `${AP[+s.slice(5, 7) - 1]} ${+s.slice(8, 10)}`;
const GROUP = { QB: 'QB', RB: 'RB', WR: 'WR', TE: 'TE', OT: 'OL', OL: 'OL', EDGE: 'EDGE', DL: 'DL', LB: 'LB', CB: 'DB', S: 'DB', DB: 'DB' };
const out = P.leaving.filter((r) => r.sport === 'football').slice().sort((a, b) => b.statusDate.localeCompare(a.statusDate));
const incoming = P.coming.filter((r) => r.sport === 'football');
const win = P.meta.windows.find((w) => w.sport === 'football');
const card = (cls, pos, name, meta, stat, chip) => `<li class="card ${cls}"><span class="pos${pos.length > 2 ? ' long' : ''}" aria-hidden="true">${esc(pos)}</span><div class="who"><b>${esc(name)}</b><span class="meta">${esc(meta)}</span>${stat ? `<span class="stat">${esc(stat)}</span>` : ''}</div>${chip ? `<i class="chip">${esc(chip)}</i>` : ''}</li>`;
const outCards = out.map((r, i) => card('o', r.position, r.name, [r.eligibility ? r.eligibility.split(',')[0] : '', `${r.eligibility ? 'announced' : 'Announced'} ${date(r.statusDate)}`].filter(Boolean).join(' · '), R.leavingStats[r.name] || '', i === 0 ? 'Latest' : '')).join('');
const stayCards = R.returning.map(([n, pos, , stat, chip]) => card('s', pos, n, 'Announced return for 2027', stat, chip)).join('');
const G = ['QB', 'RB', 'WR', 'TE', 'OL', 'EDGE', 'DL', 'LB', 'DB', 'ST'];
const NAMES = { QB: 'Quarterback', RB: 'Running back', WR: 'Receiver', TE: 'Tight end', OL: 'Offensive line', EDGE: 'Edge', DL: 'Defensive line', LB: 'Linebacker', DB: 'Secondary', ST: 'Kicking' };
const rows = G.map((g) => {
  const o = out.filter((r) => GROUP[r.position] === g).length;
  const s = R.returning.filter((r) => r[2] === g).length;
  const pips = (n, c) => Array.from({ length: n }, () => `<i class="${c}"></i>`).join('');
  return `<tr class="${o >= 3 || o > s ? 'hot' : ''}"><th scope="row"><b>${g}</b><span>${NAMES[g]}</span></th><td class="l"><span class="n">${o || ''}</span><span class="pips">${pips(o, 'po')}</span></td><td class="r"><span class="pips">${pips(s, 'ps')}</span><span class="n">${s || ''}</span></td></tr>`;
}).join('');
const pct = (v, t) => Math.round((v / t) * 100);
const fmt = (v) => v.toLocaleString('en-US');
const bars = R.production.map((p) => `<div class="bar"><div class="bt"><span>${p.label}</span><b>${pct(p.back, p.total)}<small>%</small></b></div><div class="track"><i class="bk" style="width:${pct(p.back, p.total)}%"></i><i class="gn" style="width:${p.gone ? Math.max(pct(p.gone, p.total), 1.5) : 0}%"></i></div><p>${fmt(p.back)} of ${fmt(p.total)} back · ${p.gone ? fmt(p.gone) + ' leaving' : 'none leaving'}</p></div>`).join('');
const und = R.undecided.map(([n, pos, stat]) => `<li><span class="pos">${pos}</span><div><b>${n}</b><span>${stat}</span></div></li>`).join('');
const font = (fam, w, file, fmtName) => `@font-face{font-family:"${fam}";font-weight:${w};font-display:block;src:url(data:font/${fmtName};base64,${fs.readFileSync(file).toString('base64')})}`;
const fonts = [
  font('Barlow', 400, 'assets/weather/Barlow-400.woff2', 'woff2'),
  font('Barlow', 700, 'deploy/franz-baylor-20261019/social/assets/Barlow-700.woff2', 'woff2'),
  font('Barlow', 800, 'assets/weather/Barlow-800.woff2', 'woff2'),
  font('Barlow Condensed', 700, 'sports-live/gameday/fonts/BarlowCondensed-700.ttf', 'ttf'),
  font('Barlow Condensed', 800, 'sports-live/gameday/fonts/BarlowCondensed-800.ttf', 'ttf'),
].join('');
const css = fs.readFileSync(`${DIR}/board.css`, 'utf8');
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GatorBait Portal Board (preview)</title><style>${fonts}${css}</style></head><body>
<section id="gbm-pb" aria-labelledby="pb-h">
<header class="hero"><div class="yard" aria-hidden="true"></div>
<p class="kick"><span>GatorBait</span> War room · Football</p>
<h1 id="pb-h">Portal<br><em>Board</em></h1>
<p class="dek">Who is out, who is staying and where Florida has holes before the window opens.</p>
<div class="clock" role="timer" data-start="${win.start}"><p>Portal window opens ${date(win.start)} · closes ${date(win.end)}</p><div><span><b data-u="d">–</b>days</span><span><b data-u="h">–</b>hours</span><span><b data-u="m">–</b>min</span><span><b data-u="s">–</b>sec</span></div></div>
</header>
<div class="score"><div class="tile o"><span>Out</span><b>${out.length}</b><small>announced</small></div><div class="tile s"><span>Staying</span><b>${R.returning.length}</b><small>announced</small></div><div class="tile i"><span>In</span><b>${incoming.length}</b><small>opens ${date(win.start)}</small></div></div>
<div class="grid">
<section class="panel prod" aria-labelledby="pr-h"><h2 id="pr-h">What's coming back</h2><p class="sub">Share of 2026 production from players who have announced a return</p><p class="key"><span class="k1">Returning</span><span class="k2">Leaving</span><span class="k3">No announcement</span></p>${bars}</section>
<section class="panel map" aria-labelledby="mp-h"><h2 id="mp-h">Where the holes are</h2><p class="sub">Announcements by position group</p><table><thead><tr><th></th><th class="l">Out</th><th class="r">Staying</th></tr></thead><tbody>${rows}</tbody></table></section>
</div>
<section class="watch" aria-labelledby="wt-h"><h2 id="wt-h">No announcement yet</h2><ul>${und}</ul></section>
<div class="tabs" role="tablist" aria-label="Portal lists"><button role="tab" id="t-o" aria-controls="c-o" aria-selected="true">Out <b>${out.length}</b></button><button role="tab" id="t-s" aria-controls="c-s" aria-selected="false">Staying <b>${R.returning.length}</b></button><button role="tab" id="t-i" aria-controls="c-i" aria-selected="false">In <b>${incoming.length}</b></button></div>
<div class="cols">
<div class="col o on" id="c-o" role="tabpanel" aria-labelledby="t-o"><h3>Out <b>${out.length}</b></h3><ul>${outCards}</ul></div>
<div class="col s" id="c-s" role="tabpanel" aria-labelledby="t-s"><h3>Staying <b>${R.returning.length}</b></h3><ul>${stayCards}</ul></div>
<div class="col i" id="c-i" role="tabpanel" aria-labelledby="t-i"><h3>In <b>${incoming.length}</b></h3><div class="locked"><p class="lk">Window opens</p><p class="big">${date(win.start)}</p><p>No incoming transfers yet. Coach Jon Sumrall said Nov. 17 he wants to add 10 to 12 “difference makers.”</p></div><ul class="ghost" aria-hidden="true"><li></li><li></li><li></li></ul></div>
</div>
<nav class="more"><a href="https://www.gatorbaitmedia.com/post/sumrall-s-gators-hit-the-portal-with-a-list-not-a-cart">Buddy Martin: Gators hit the portal with a list</a><a href="https://www.gatorbaitmedia.com/recruiting">Full recruiting tracker</a></nav>
<p class="src">As of ${date(P.meta.asOf)}. A move is listed once a player, the school or two outlets report it. Departures: FloridaGators.com and other named reporting in the recruiting tracker. ${esc(R.sources)}</p>
</section>
<script>(function(){var r=document.getElementById('gbm-pb'),c=r.querySelector('.clock'),t=Date.parse(c.dataset.start+'T00:00:00-05:00');function tick(){var s=Math.max(0,Math.floor((t-Date.now())/1000)),v={d:Math.floor(s/86400),h:Math.floor(s/3600)%24,m:Math.floor(s/60)%60,s:s%60};for(var k in v)c.querySelector('[data-u="'+k+'"]').textContent=(v[k]<10&&k!=='d'?'0':'')+v[k]}tick();setInterval(tick,1000);
var tabs=[].slice.call(r.querySelectorAll('[role=tab]'));function pick(b){tabs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;r.querySelector('#'+x.getAttribute('aria-controls')).classList.toggle('on',on)})}tabs.forEach(function(b,i){b.onclick=function(){pick(b)};b.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+3)%3];pick(n);n.focus()}}})})();</script>
</body></html>`;
fs.writeFileSync(`${DIR}/index.html`, html);
console.log('built', out.length, 'out', R.returning.length, 'staying', incoming.length, 'in', html.length, 'bytes');
