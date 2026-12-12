// Game pages (pp. 9-32): photo page (odd, recto) + story page (even, verso) for each of the twelve games.
import { season, posts, edit, esc, sq, img, cutSrc, shapePoly, paras, assertQuote, mk, photos, cutProfile } from './lib.mjs';

const G = season.games;
const pad = n => String(n).padStart(2, '0');
const recAfter = n => { let w = 0, l = 0; for (let i = 0; i < n; i++) (G[i].fl > G[i].op ? w++ : l++); return `${w}-${l}`; };
const dash = '–';

// ---- per-game editorial configuration (photos, headline split, pull quote, sidebar) ----
export const conf = {
  FAU: { hero: 'FAU-16', heroPos: '50% 60%', sec: 'FAU-12', secPos: '50% 68%', third: 'FAU-17', thirdPos: '50% 50%', cut: 'FAU-12', cutW: 3.3, wrapWords: 150, wrapSide: 'right', v: 'A', story: 'wrap',
    cap: 'The Gators open Year One at The Swamp.', head: ['Putting things in perspective', 'One game, one 66-21 win for the Florida Gators'],
    pq: ['"I don\'t think we\'re as good as we think we are."', 'Jon Sumrall', 'FAU'], pqRaw: "I don't think we're as good as we think we are.",
    side: ['Opening night', [['Offense', '624 yards, scored on 10 of 11 possessions'], ['Baugh', '160 yards on 14 carries, three TDs'], ['Philo', '16 of 23, 275 yards, 3 TD passes'], ['FAU', '11 of 22 on third down, 90 plays']]] },
  CAM: { hero: 'CAM-caruso', heroPos: '50% 55%', hv: 1, sec: 'CAM-chris', secPos: '50% 50%', third: 'CAM-djuricich', thirdPos: '50% 50%', cut: 'CAM-caruso', cutW: 2.7, wrapWords: 230, wrapSide: 'left', v: 'D', story: 'wrap',
    cap: 'Vernell Brown III against Campbell, Sept. 12.', head: ['Baugh Game? Really, it was a Brown game', 'Gators flatten Campbell, 52-3'],
    pqRaw: "Florida's special teams touchdowns in the previous seven minutes: 2. Florida's special teams touchdowns in the previous four years: 0.", pq: null,
    side: ['Brown, by the numbers', [['Punt returns', '64 and 70 yards, back to back'], ['Return yards', '219 by halftime'], ['Catch-and-run TD', '14 yards'], ['Baugh', '14 carries, 136 yards, 2 TD']]] },
  AUB: { hero: 'AUB-80', heroPos: '45% 50%', sec: 'AUB-86', secPos: '50% 40%', third: 'AUB-85', cut: 'AUB-101', v: 'C', story: 'wrap',
    cap: 'Jadan Baugh carried 26 times for 162 yards and three touchdowns at Jordan-Hare.', head: ['Gators survive 16 penalties', 'Florida 44, Auburn 39, final'],
    pqRaw: 'Florida survived a penalty-filled night and Auburn\'s furious late rally to win 44-39', pq: null, wrapN: 4,
    side: ['Final team stats', [['Florida', '495 yards, 24 first downs, 39:16 possession'], ['Auburn', '373 yards, 22 first downs, 20:44 possession'], ['Penalties', 'Florida 16 for 138; Auburn 6 for 65'], ['Turnovers', 'Even, 1-1']]] },
  OLE: { hero: null, v: 'T', story: 'typo', big: 'T-O',
    head: ['Contenders, not hopefuls', 'Florida\'s rout of No. 4 Ole Miss puts the SEC on notice'],
    pqRaw: 'Every blow Ole Miss administered, Florida answered.', pq: null,
    side: ['The 52', [['Final', 'Florida 52, Ole Miss 28'], ['Baugh', '29 carries, 142 yards'], ['Finish', 'Five straight touchdown drives'], ['Next', 'At Missouri, Oct. 3']]] },
  MIZ: { hero: null, v: 'T', story: 'typo2',
    head: ['Roberts runs away', 'Missouri routs Florida 45-17'],
    pqRaw: 'Missouri scored the next 35 points.', pq: null,
    side: ['Columbia, by the numbers', [['Missouri', '560 yards to Florida\'s 325'], ['Roberts', '211 yards, three TDs'], ['Florida rushing', '42 yards as a team'], ['Third down', 'Florida 6 of 16']]] },
  SC: { hero: 'SC-27', heroPos: '50% 55%', sec: 'SC-24', secPos: '50% 50%', third: 'SC-22', cut: 'SC-9', v: 'B', story: 'wrap', wrapSide: 'left',
    cap: 'Homecoming and the 500th game in The Swamp did not go Florida\'s way.', head: ['South Carolina beats No. 16 Florida 38-19', 'Spoiling Homecoming in The Swamp'],
    pqRaw: 'Florida (4-2, 2-2 SEC) lost for the second straight week.', pq: null, wrapN: 3,
    side: ['By the numbers', [['Total yards', 'South Carolina 393, Florida 387'], ['Sellers', '23 of 35, 279 yards, 4 TD passes plus a rushing TD'], ['Third down', 'SC 10 of 16, Florida 6 of 13'], ['Turnovers', 'Florida 3, South Carolina 0']]] },
  TEX: { hero: 'TEX-sack', heroPos: '45% 40%', sec: 'TEX-gang', secPos: '50% 50%', third: 'TEX-locker', thirdPos: '50% 50%', cut: 'TEX-sack', cutW: 2.7, wrapWords: 210, wrapSide: 'right', v: 'D', story: 'wrap',
    cap: 'Florida defenders gang-tackle a Texas ballcarrier in Austin.', head: ['It was a good day for an exorcism in Austin', 'Florida 27, Texas 24'],
    pq: ['"We just suck less. So we have to figure out how to suck less each week."', 'Jon Sumrall', 'TEX'], pqRaw: 'We just suck less. So we have to figure out how to suck less each week.',
    side: ['The upset by the numbers', [['Manning', 'Sacked five times for -29 yards'], ['Texas offense', '272 total yards'], ['Time of possession', 'Florida 38:11'], ['Tramell Jones Jr.', '22 of 35, 155 yards, 2 TD, no turnovers']]] },
  UGA: { hero: 'UGA-34', heroPos: '58% 50%', sec: 'UGA-39', secPos: '50% 50%', third: 'UGA-38', v: 'B', story: 'sidebar',
    cap: 'Aaron Philo drops back in Atlanta.', head: ['Gators bitten in Atlanta', 'Turnovers sink Florida 27-8'],
    pqRaw: 'The Bulldogs led 24-0 at the break.', pq: null,
    side: ['What decided it', [['Turnovers', 'Florida 4, Georgia 1'], ['Georgia rushing', '42 carries, 217 yards'], ['Florida rushing', '28 carries, 54 yards'], ['Total yards', 'Georgia 318, Florida 252']]] },
  OKL: { hero: 'OKL-run', heroPos: '60% 50%', sec: 'OKL-tackle', secPos: '50% 50%', third: 'OKL-pile', v: 'D', story: 'box',
    cap: 'Oklahoma\'s first visit to The Swamp.', head: ['Oklahoma 23, Florida 7', 'Box score, stats and key takeaways'], pqRaw: 'Oklahoma controlled the ball.', pq: null,
    side: ['Team stats', []] },
  UK: { hero: 'UK-philo', heroPos: '50% 40%', sec: 'UK-cel', secPos: '50% 45%', third: 'UK-philo', v: 'D', story: 'sidebar',
    cap: 'Aaron Philo and the Florida offense found their legs in Lexington.', head: ['Florida redefines its identity', 'Philo\'s legs pull off the upset in Lexington'],
    pqRaw: 'The move to go to Philo was a football move', pq: null,
    side: ['Final', [['Score', 'Florida 21, Kentucky 14'], ['Meadows\' prediction', 'Kentucky 27, Florida 17'], ['Philo', 'Rushed for 70 yards over two drives'], ['Record', 'Bowl-eligible']]] },
  VAN: { hero: 'VAN-63', heroPos: '50% 50%', sec: 'VAN-48', secPos: '50% 50%', third: 'VAN-35', cut: 'VAN-38', v: 'C', story: 'wrap', wrapSide: 'right',
    cap: 'Senior Day in The Swamp.', head: ['Baugh Control', 'No. 24 Florida rallies past Vanderbilt 34-27 on Senior Day'],
    pqRaw: 'Jadan Baugh ran 10 yards for a touchdown with 2:18 left Saturday', pq: null, wrapN: 4,
    side: ['By the numbers', [['Philo', '20 of 26, 241 yards; 17 carries, 73 yards, 2 TD'], ['Baugh', '19 carries, 76 yards'], ['Singleton', '6 catches, 117 yards'], ['Florida', '411 yards; 11 of 16 on third down']]] },
  FSU: { hero: 'FSU-50', heroPos: '50% 50%', sec: 'FSU-53', secPos: '50% 40%', third: 'FSU-43', thirdPos: '50% 45%', v: 'A', story: 'photoTop',
    cap: 'Florida closes the regular season in Tallahassee.', head: ['Flower Power', 'No. 20 Florida beats Florida State 26-10'],
    pqRaw: 'Florida State\'s last four possessions all ended in turnovers: two interceptions and two failed fourth-down tries.', pq: null,
    side: ['By the numbers', [['Florida defense', 'Six sacks, eight tackles for loss'], ['Jayden Woods', 'Three sacks, three tackles for loss'], ['Baugh', '19 carries, 77 yards, TD; past 1,000 for the season'], ['Durkin', '4 of 4 on field goals']]] },
};

const byline = k => posts[k].author;
const orient = key => 0; // reserved

function resultMeta(g) { const w = g.fl > g.op; return { w, word: w ? 'W' : 'L', cls: w ? 'w' : 'l' }; }

function strip(i) {
  return `<div style="display:flex;gap:.04in">${G.map((g, j) => { const w = g.fl > g.op; const cur = j === i; return `<div style="width:.34in;height:.22in;background:${cur ? 'var(--orange)' : w ? 'rgba(255,255,255,.2)' : 'rgba(0,0,0,.45)'};color:#fff;font-family:Barlow Condensed;font-weight:800;font-size:9.5pt;display:flex;align-items:center;justify-content:center;border:${cur ? '1px solid #fff' : '1px solid rgba(255,255,255,.25)'}">${w ? 'W' : 'L'}</div>`; }).join('')}</div>`;
}

// ---------- photo page ----------
export function gamePhoto(i, p) {
  const g = G[i], c = conf[g.post], m = resultMeta(g), rec = recAfter(i + 1);
  const pos = p % 2 ? 'recto' : 'verso';
  const vname = esc(g.opp.toUpperCase());
  const colorBar = `<div style="position:absolute;left:calc(var(--bl)*-1);top:-.125in;bottom:-.125in;width:calc(.16in + var(--bl));background:${g.color};z-index:12"></div>`;
  const common = (inner, bgHtml) => `<section class="page ${pos}" data-p="${p}"><div class="bg">${bgHtml}</div><div class="trim">${inner}</div></section>`;
  const rh = `<div class="rh dark"><span class="lab">Game ${pad(g.n)} &middot; ${esc(g.date)}</span><span class="lab">${mk(true).replace('font-size:11pt', 'font-size:10pt')}</span></div><div class="fol dark"><s></s>${p}</div>`;
  if (!c.hero) return typoPhotoPage(i, p);
  const credit = photos[c.hero].credit;
  const topShade = 'linear-gradient(to bottom,rgba(0,12,60,.62),rgba(0,12,60,0) 16%)';
  const bgHtml = c.v === 'D' ? `<div style="position:absolute;inset:0;background:#00124f"></div><div style="position:absolute;left:0;right:0;top:0;height:7.2in;overflow:hidden">${img(c.hero, `object-position:${c.heroPos}`)}</div><div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,18,79,.55) 0%,rgba(0,18,79,0) 14%,rgba(0,18,79,0) 52%,#00124f 68%),linear-gradient(to top,#00124f 0%,#00124f 30%,rgba(0,18,79,0) 50%)"></div>` : `${img(c.hero, `object-position:${c.heroPos}`)}<div style="position:absolute;inset:0;background:${topShade},${
    c.v === 'A' ? 'linear-gradient(to top,rgba(0,12,60,.96) 0%,rgba(0,12,60,.82) 22%,rgba(0,12,60,0) 52%),linear-gradient(to bottom,rgba(0,12,60,.55),rgba(0,0,0,0) 18%)'
    : c.v === 'B' ? 'linear-gradient(to right,rgba(0,10,50,.92) 0%,rgba(0,10,50,.55) 40%,rgba(0,10,50,0) 70%),linear-gradient(to top,rgba(0,0,0,.75),rgba(0,0,0,0) 35%)'
    : 'linear-gradient(to bottom,rgba(0,8,40,.92) 0%,rgba(0,8,40,.4) 30%,rgba(0,0,0,0) 52%),linear-gradient(to top,rgba(0,0,0,.85),rgba(0,0,0,0) 32%)'}"></div>`;
  const stamp = `<div style="position:absolute;right:.42in;top:.62in;width:.92in;height:.92in;border-radius:50%;background:${m.w ? 'var(--orange)' : '#0a0b10'};border:.035in solid #fff;display:flex;align-items:center;justify-content:center;font-family:Barlow Condensed;font-weight:800;font-size:50pt;color:#fff;z-index:14;transform:rotate(8deg)">${m.word}</div>`;
  const meta = `<div class="lab" style="color:#fff;font-size:7pt;letter-spacing:.2em">${esc(g.dow)}, ${esc(g.date)} &middot; ${esc(g.venue)}, ${esc(g.city)}</div>`;
  const recbox = `<div style="display:flex;align-items:center;gap:.12in">${strip(i)}<span class="lab" style="color:#fff">Record now ${rec}</span></div>`;
  let body = '';
  if (c.v === 'A' || c.v === 'D') {
    body = `${colorBar}<div style="position:absolute;left:.46in;right:.46in;bottom:.62in;z-index:14;color:#fff">
      <div class="tag" style="margin-bottom:.12in">Game ${pad(g.n)} &middot; ${m.w ? 'Win' : 'Loss'}</div>
      <div class="disp it" style="font-size:36pt;line-height:.95;color:#fff">${vname.length > 14 ? `<span style="font-size:30pt">${esc(g.opp)}</span>` : esc(g.opp)}</div>
      <div class="cond" style="font-size:176pt;line-height:.78;margin:.08in 0 .18in -.03in;color:#fff;letter-spacing:.005em"><span style="color:var(--orange)">${g.fl}</span>${dash}${g.op}</div>
      ${meta}<div style="height:.14in"></div>${recbox}</div>${stamp}`;
  } else if (c.v === 'B') {
    body = `${colorBar}<div style="position:absolute;left:.46in;top:1.1in;z-index:14;color:#fff;width:5.6in">
      <div class="tag" style="margin-bottom:.12in">Game ${pad(g.n)} &middot; ${m.w ? 'Win' : 'Loss'}</div>
      <div class="cond" style="font-size:150pt;line-height:.8"><span style="color:var(--orange)">${g.fl}</span><br><span style="font-size:100pt;color:rgba(255,255,255,.88)">${g.op}</span></div>
      <div class="disp it" style="font-size:31pt;margin-top:.14in;line-height:.98">${g.fl > g.op ? 'Florida over' : 'Florida falls to'}<br>${esc(g.opp)}</div></div>
      <div style="position:absolute;left:.46in;right:.46in;bottom:.62in;z-index:14;color:#fff">${meta}<div style="height:.12in"></div>${recbox}</div>${stamp}`;
  } else {
    body = `${colorBar}<div style="position:absolute;left:.46in;right:.46in;top:.7in;z-index:14;color:#fff">
      <div class="tag" style="margin-bottom:.1in">Game ${pad(g.n)} &middot; ${m.w ? 'Win' : 'Loss'}</div>
      <div class="cond" style="font-size:168pt;line-height:.78;letter-spacing:.004em"><span style="color:var(--orange)">${g.fl}</span>${dash}${g.op}</div>
      <div class="disp it" style="font-size:33pt;margin-top:.1in">${g.fl > g.op ? 'Florida' : 'Florida vs.'} ${esc(g.opp)}</div></div>
      <div style="position:absolute;left:.46in;right:.46in;bottom:.62in;z-index:14;color:#fff">${meta}<div style="height:.12in"></div>${recbox}</div>`;
  }
  const capHtml = `<div style="position:absolute;right:.42in;bottom:.62in;width:1.9in;text-align:right;z-index:14;color:#fff" class="cap"><span style="color:#fff;opacity:.9">${esc(c.cap)}</span></div>`;
  const vc = `<div class="vcredit credit" style="right:.27in;top:3.2in;color:#fff">${esc(credit)}</div>`;
  return common(rh + body + ((c.v === 'A' || c.v === 'D') ? '' : capHtml) + vc, bgHtml);
}

// ---------- typographic photo page (no cleared photo: Ole Miss hold, Missouri no credited frame) ----------
function typoPhotoPage(i, p) {
  const g = G[i], c = conf[g.post], m = resultMeta(g), pos = p % 2 ? 'recto' : 'verso';
  const rot = i % 2 ? 'rotate(90deg)' : 'rotate(-90deg)';
  const rec = recAfter(i + 1);
  const notes = g.post === 'OLE'
    ? 'Jadan Baugh carried 29 times for 142 yards. Florida scored touchdowns on five straight possessions. No turnovers, no field goals.'
    : 'Missouri scored the last 35 points. Jamal Roberts ran for 211 yards and three touchdowns. Florida ran for 42 yards as a team.';
  const bgHtml = `<div style="position:absolute;inset:0;background:#00103d url('__REPO__/assets/brand/gatorbait-background-gator-scales-1920x1080.jpg') center/cover"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(115deg,rgba(0,12,60,.2),rgba(0,12,60,.75))"></div>
    <div style="position:absolute;left:0;right:0;top:3.2in;height:3.6in;background:${m.w ? 'var(--orange)' : '#0a0b10'};transform:skewY(-6deg);opacity:.96"></div>`;
  const inner = `<div class="rh dark"><span class="lab">Game ${pad(g.n)} &middot; ${esc(g.date)}</span><span class="lab">${mk(true)}</span></div><div class="fol dark"><s></s>${p}</div>
    <div style="position:absolute;left:calc(var(--bl)*-1);top:-.125in;bottom:-.125in;width:calc(.16in + var(--bl));background:${g.color}"></div>
    <div class="cond" style="position:absolute;left:.3in;right:.3in;top:2.35in;font-size:226pt;line-height:.8;color:#fff;z-index:5;white-space:nowrap;letter-spacing:-.005em"><span style="color:${m.w ? '#fff' : 'var(--orange)'}">${g.fl}</span><span style="color:rgba(255,255,255,.55)">${dash}</span>${g.op}</div>
    <div style="position:absolute;left:.46in;top:.75in;z-index:6;color:#fff"><div class="tag">Game ${pad(g.n)} &middot; ${m.w ? 'Win' : 'Loss'}</div><div class="disp it" style="font-size:44pt;margin-top:.12in;line-height:.95">${m.w ? 'Florida over' : 'Florida falls to'}<br>${esc(g.opp)}</div></div>
    <div style="position:absolute;left:.46in;right:.46in;top:7.0in;z-index:6;display:grid;grid-template-columns:repeat(3,1fr);gap:.14in;color:#fff">${c.side[1].slice(0, 3).map(([a, b]) => `<div style="background:rgba(0,10,50,.78);border-top:.05in solid var(--orange);padding:.12in .14in"><div class="lab" style="color:var(--orange)">${sq(a)}</div><div class="disp it" style="font-size:12.5pt;line-height:1.05;margin-top:.05in;font-weight:700">${sq(b)}</div></div>`).join('')}</div>
    <div style="position:absolute;left:.46in;right:.46in;bottom:.62in;z-index:6;color:#fff;display:grid;grid-template-columns:1fr 2.2in;gap:.3in;align-items:end">
      <div><div class="lab" style="font-size:7pt;letter-spacing:.2em">${esc(g.dow)}, ${esc(g.date)} &middot; ${esc(g.venue)}, ${esc(g.city)}</div>
      <p class="disp it" style="font-size:15pt;line-height:1.12;margin:.12in 0 .16in;font-weight:700">${esc(notes)}</p>
      <div style="display:flex;align-items:center;gap:.12in">${strip(i)}<span class="lab">Record now ${rec}</span></div></div>
      <div class="cap" style="color:#fff;opacity:.85;text-align:right">Typographic page. ${g.post === 'OLE' ? 'Game photographs for this contest are held under GatorBait\'s standing photo rule.' : 'No credited game photograph is cleared for this contest.'}</div></div>`;
  return `<section class="page ${pos}" data-p="${p}"><div class="bg">${bgHtml}</div><div class="trim">${inner}</div></section>`;
}

// ---------- story page ----------
function head(g, c, m, dark = false) {
  const [h1, h2] = c.head;
  const long = (h1.length + h2.length) > 70;
  return `<div style="position:relative;z-index:3">
    <div style="display:flex;align-items:center;gap:.1in;margin-bottom:.12in">
      <span class="tag ${m.w ? '' : 'k'}">Game ${pad(g.n)}</span><span class="tag b">${m.w ? 'W' : 'L'} ${g.fl}${dash}${g.op}</span>
      <span style="flex:1;height:.04in;background:${g.color}"></span>
      <span class="lab" style="color:var(--grey)">${esc(g.date)} &middot; ${esc(g.city)}</span></div>
    <h2 class="disp" style="font-size:${long ? 31 : 37}pt;margin-bottom:.07in">${sq(h1)}</h2>
    <div class="disp it" style="font-size:${long ? 14.5 : 17}pt;font-weight:700;color:var(--blue);line-height:1.05;margin-bottom:.1in;letter-spacing:0">${sq(h2)}</div>
    <div class="byline" style="display:flex;gap:.18in;align-items:center;border-top:.012in solid var(--ink);border-bottom:.012in solid var(--rule);padding:.05in 0"><span>By ${esc(byline(g.post))}</span><span style="color:var(--grey)">GatorBaitMedia.com</span></div>
  </div>`;
}
function sidebar(c, w = '100%', grow = false) {
  return `<div class="statbox"${grow ? ' data-grow' : ''} style="width:${w}"><h4>${sq(c.side[0])}</h4><ul>${c.side[1].map(([a, b]) => `<li><b>${sq(a)}</b> ${sq(b)}</li>`).join('')}</ul></div>`;
}
function pqBlock(g, c, size = 17, dark = false) {
  const raw = assertQuote(g.post, c.pqRaw);
  const who = c.pq ? c.pq[1] : esc(byline(g.post));
  const text = c.pq ? c.pq[0].replace(/^"|"$/g, '') : raw;
  return `<div style="position:relative;border-top:.05in solid var(--orange);padding-top:.12in"><div class="pq" style="font-size:${size}pt;color:${dark ? '#fff' : 'var(--blue)'}">${sq(text)}”</div><div class="lab" style="margin-top:.08in;color:${dark ? '#fff' : 'var(--grey)'}">&mdash; ${who}</div></div>`;
}
function secPhoto(c, key, pos, extra = '', caption = '') {
  return `<div style="position:relative;${extra}"><div style="position:absolute;inset:0">${img(key, `object-position:${pos}`)}</div></div>`;
}
function credLine(key) { return `<div class="credit" style="color:var(--grey);margin-top:.03in">${esc(photos[key].credit)}</div>`; }

function bottomBlock(g, c, { photo, sb = true, pqSize = 15 } = {}) {
  const ph = photo ? `<div style="position:relative;min-height:2.5in"><div style="position:absolute;inset:0">${img(photo, `object-position:${c.thirdPos || '50% 40%'}`)}</div><div class="credit" style="position:absolute;left:.08in;bottom:.06in;color:#fff;text-shadow:0 0 .05in #000">${esc(photos[photo].credit)}</div></div>` : '';
  return `<div style="flex:1;min-height:2.5in;display:grid;grid-template-columns:${photo ? '2.45in 1fr' : '1fr'};gap:.16in"><div style="display:flex;flex-direction:column;gap:.12in">${pqBlock(g, c, pqSize)}${sb ? `<div style="flex:1;display:flex">${sidebar(c, '100%').replace('class="statbox"', 'class="statbox" data-grow')}</div>` : ''}</div>${ph}</div>`;
}
const splitOf = (g, c, dflt) => {
  if (edit.split && edit.split[g.post] !== undefined) return edit.split[g.post];
  if (c.story !== 'wrap') return dflt;
  const budget = c.wrapWords || 235; let n = 0, k = 0; const P = posts[g.post].paras;
  for (const i of edit.sel[g.post]) { k++; n += P[String(i)].x.split(/\s+/).length; if (n >= budget) break; }
  return k;
};

export function gameStory(i, p) {
  const g = G[i], c = conf[g.post], m = resultMeta(g), pos = p % 2 ? 'recto' : 'verso';
  const sel = edit.sel[g.post];
  const shell = (inner) => `<section class="page ${pos}" data-p="${p}" data-game="${g.post}"><div class="trim">
     <div class="rh"><span class="lab" style="color:var(--blue)">${mk(true)}</span><span class="lab" style="color:var(--grey)">Game ${pad(g.n)} &middot; ${esc(g.opp)}</span></div>
     <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:${g.color}"></div>
     <div data-fit class="story" style="position:absolute;left:.42in;right:.42in;top:.58in;bottom:.7in;display:flex;flex-direction:column;gap:.13in">${inner}</div>
     <div class="fol"><s></s>${p}</div></div></section>`;
  const cols = (idx, n = 3, o = {}) => `<div class="txt cols ${n === 2 ? 'c2' : ''}" style="flex:none">${paras(g.post, idx, { dropcap: o.dc !== false })}</div>`;
  let body = '';
  if (c.story === 'photoTop') {
    body = `${head(g, c, m)}
      <div style="position:relative;flex:1;min-height:2.3in"><div style="position:absolute;inset:0">${img(c.sec, `object-position:${c.secPos}`)}</div>
        <div style="position:absolute;left:0;bottom:0;background:var(--orange);color:#fff" class="tag">${esc(g.opp)}</div><div class="credit" style="position:absolute;right:.06in;bottom:.05in;color:#fff;text-shadow:0 0 .05in #000">${esc(photos[c.sec].credit)}</div></div>
      ${cols(sel, 3)}
      ${bottomBlock(g, c, { photo: c.third })}`;
  } else if (c.story === 'text') {
    body = `${head(g, c, m)}${cols(sel, 3)}${bottomBlock(g, c, { photo: c.third })}`;
  } else if (c.story === 'sidebar') {
    body = `${head(g, c, m)}
      <div style="display:grid;grid-template-columns:2.15in 1fr;gap:.22in;flex:none">
        <div style="display:flex;flex-direction:column;gap:.12in">${sidebar(c)}<div style="position:relative;height:2.5in">${img(c.sec, `object-position:${c.secPos};position:absolute;inset:0`)}</div><div class="credit" style="color:var(--grey)">${esc(photos[c.sec].credit)}</div></div>
        ${cols(sel, 2)}</div>
      ${c.third ? `<div style="flex:1;display:grid;grid-template-columns:1fr 2.4in;gap:.22in;min-height:2.6in"><div style="position:relative">${img(c.third, 'object-position:50% 45%;position:absolute;inset:0')}</div><div style="background:var(--navy);padding:.16in .2in;display:flex;flex-direction:column;justify-content:center;border-left:.07in solid var(--orange)">${pqBlock(g, c, 15, true)}</div></div>` : `<div style="flex:1;min-height:1.7in;display:flex;flex-direction:column;justify-content:center;background:var(--navy);color:#fff;padding:.2in .3in;border-left:.1in solid var(--orange)">${pqBlock(g, c, 24, true)}</div>`}`;
  } else if (c.story === 'wrap') {
    const cutKey = c.cut, side = c.wrapSide || 'right', pr = cutProfile(cutKey);
    const W = c.cutW || 3.1, H = W * pr.h / pr.w;
    const split = splitOf(g, c, c.wrapN);
    const poly = shapePoly(cutKey, side, 0.03);
    const fl = side === 'right' ? 'right' : 'left';
    body = `${head(g, c, m)}
      <div data-wrapzone style="position:relative;min-height:${H.toFixed(2)}in;flex:none" class="txt">
        <img data-key="${cutKey}" src="${cutSrc(cutKey)}" style="float:${fl};width:${W}in;height:${H.toFixed(2)}in;shape-outside:${poly};shape-margin:.1in;margin-${fl === 'right' ? 'left' : 'right'}:.12in;position:relative;z-index:4" alt="">
        ${paras(g.post, sel.slice(0, split), {})}</div>
      ${cols(sel.slice(split), 3, { dc: false })}
      ${bottomBlock(g, c, { photo: c.third })}`;
  } else if (c.story === 'box') {
    body = `${head(g, c, m)}${okBox(g, c)}`;
  } else if (c.story === 'typo') {
    const sp = splitOf(g, c, 7);
    body = `${head(g, c, m)}
      <div style="display:grid;grid-template-columns:1fr 2.3in;gap:.22in;flex:none"><div>${cols(sel.slice(0, sp), 2)}</div>
      <div style="display:flex;flex-direction:column;gap:.12in">${sidebar(c, '100%', true)}${pqBlock(g, c, 16)}</div></div>
      ${cols(sel.slice(sp), 3, { dc: false })}
      <div style="flex:1;min-height:1.2in;background-color:var(--navy);position:relative;overflow:hidden" class="scales"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 .3in;color:#fff"><div class="cond" style="font-size:78pt;color:var(--orange)">52${dash}28</div><div class="disp it" style="font-size:18pt;max-width:3.8in;line-height:1.05">Five straight touchdown drives. No turnovers. No field goals attempted.</div></div></div>`;
  } else if (c.story === 'typo2') {
    body = `${head(g, c, m)}
      <div style="display:grid;grid-template-columns:2.15in 1fr;gap:.22in;flex:none"><div style="display:flex;flex-direction:column;gap:.12in">${sidebar(c, '100%', true)}${pqBlock(g, c, 15)}</div>${cols(sel, 2)}</div>
      <div style="flex:1;min-height:1.6in;position:relative;background-color:#0a0b10;overflow:hidden" class="scales">
        <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.78),rgba(0,0,0,.2))"></div>
        <div style="position:absolute;inset:0;display:flex;align-items:center;padding:0 .3in;gap:.3in;color:#fff"><div class="cond" style="font-size:96pt;color:var(--orange)">35</div><div class="disp it" style="font-size:19pt;line-height:1.05;max-width:4.4in">unanswered points. Florida's first loss of Year One came in Columbia.</div></div></div>`;
  }
  return shell(body);
}

function okBox(g, c) {
  const P = posts.OKL.paras;
  const qtr = [['Oklahoma', '3', '10', '0', '10', '23'], ['Florida', '0', '7', '0', '0', '7']];
  const stats = [['Total yards', '351', '203'], ['Passing yards', '207', '133'], ['Rushing yards', '144', '70'], ['First downs', '20', '11'], ['Plays', '73', '47'], ['Third downs', '10-of-18', '2-of-9'], ['Fourth downs', '1-of-1', '0-of-2'], ['Penalties', '9-70', '4-40'], ['Turnovers', '0', '2'], ['Time of possession', '37:50', '22:10']];
  const scoring = [25, 26, 27, 28, 29, 30].map(k => P[k].x);
  const perf = [32, 33, 34, 35, 36, 37].map(k => P[k].x);
  const list = arr => arr.map(x => `<p style="text-indent:0;margin:0 0 .045in;font-size:10.6pt;line-height:13.8pt;text-align:left">${sq(x)}</p>`).join('');
  return `
    <div data-fit class="txt" style="flex:none;display:grid;grid-template-columns:1fr 2.55in;gap:.24in">
      <div class="cols c2" style="column-gap:.2in">${paras('OKL', [19, 20, 53, 54, 55, 56], {})}</div>
      <div><p class="sub" style="margin-top:0">Score by quarter</p><table style="width:100%;border-collapse:collapse;font-family:Barlow Semi Condensed;font-size:8.5pt;text-align:center"><tr style="color:var(--grey);font-size:6.5pt;letter-spacing:.1em"><td></td><td>1</td><td>2</td><td>3</td><td>4</td><td>T</td></tr>${qtr.map((r, k) => `<tr style="border-top:.012in solid var(--ink);${k === 0 ? 'background:#fff;' : 'background:var(--navy);color:#fff'}"><td style="text-align:left;padding:.05in .08in;font-weight:600;text-transform:uppercase;letter-spacing:.08em">${r[0]}</td>${r.slice(1).map((x, j) => `<td style="font-size:${j === 4 ? 15 : 10}pt;${j === 4 ? 'font-family:Barlow Condensed;font-weight:800;color:var(--orange)' : ''}">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p class="sub" style="margin-top:.12in">Team stats</p>
      <table style="width:100%;border-collapse:collapse;font-size:8pt">${stats.map(r => `<tr style="border-top:.01in solid var(--rule)"><td style="padding:.025in 0;font-family:Barlow Semi Condensed;text-transform:uppercase;letter-spacing:.06em;font-size:6.4pt;color:var(--grey)">${r[0]}</td><td style="text-align:right;font-weight:600">${r[1]}</td><td style="text-align:right;color:var(--blue);font-weight:700">${r[2]}</td></tr>`).join('')}<tr><td></td><td class="lab" style="text-align:right;font-size:5.4pt;color:var(--grey)">OU</td><td class="lab" style="text-align:right;font-size:5.4pt;color:var(--blue)">FLA</td></tr></table></div></div>
    <div class="txt" style="flex:1;min-height:2.2in;display:grid;grid-template-columns:1fr 1fr 2.65in;gap:.2in">
      <div><p class="sub" style="margin-top:0">Scoring summary</p>${list(scoring)}</div>
      <div><p class="sub" style="margin-top:0">Top performers</p>${list(perf)}</div>
      <div style="position:relative">${img(c.sec, `object-position:${c.secPos};position:absolute;inset:0`)}<div class="credit" style="position:absolute;left:.06in;bottom:.05in;color:#fff;text-shadow:0 0 .05in #000">${esc(photos[c.sec].credit)}</div></div></div>`;
}
