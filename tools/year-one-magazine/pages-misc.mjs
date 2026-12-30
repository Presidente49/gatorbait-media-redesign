// Front of book, features, bowl fill-in spread, back of book.
import QRCode from 'qrcode';
import { season, posts, edit, config, bowl, esc, sq, img, cutSrc, shapePoly, cutProfile, paras, assertQuote, mk, photos, qrSvg, record } from './lib.mjs';

const G = season.games, T = season.team, L = season.leaders, B = season.bowl;
const dash = '–';
const pad = n => String(n).padStart(2, '0');
const side = p => (p % 2 ? 'recto' : 'verso');
const page = (p, inner, bg = '', cls = '') => `<section class="page ${side(p)} ${cls}" data-p="${p}">${bg ? `<div class="bg">${bg}</div>` : ''}<div class="trim">${inner}</div></section>`;
const rh = (p, label, dark = false) => `<div class="rh ${dark ? 'dark' : ''}"><span class="lab" style="${dark ? '' : 'color:var(--blue)'}">${mk(true)}</span><span class="lab" style="${dark ? '' : 'color:var(--grey)'}">${esc(label)}</span></div><div class="fol ${dark ? 'dark' : ''}"><s></s>${p}</div>`;
const scales = `<div style="position:absolute;inset:0;background:#00103d url('__REPO__/assets/brand/gatorbait-background-gator-scales-1920x1080.jpg') center/cover"></div>`;
const qr = (px, url = config.qrUrl) => `<div class="qr" style="width:${px}in;height:${px}in">${qrSvg(QRCode, url).replace('<svg ', `<svg style="width:100%;height:100%;display:block" shape-rendering="crispEdges" `)}</div>`;
const shade = (a, b) => `<div style="position:absolute;inset:0;background:${a}"></div>`;
const tile = (g) => { const w = g.fl > g.op; return `<div style="background:${w ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.42)'};border-top:.045in solid ${g.color};padding:.07in .08in .06in;color:#fff;border-left:1px solid rgba(255,255,255,.18);border-right:1px solid rgba(255,255,255,.18)"><div class="lab" style="font-size:5.6pt;opacity:.85">G${pad(g.n)} &middot; ${esc(g.date)}</div><div class="disp it" style="font-size:10.5pt;margin:.04in 0 .02in;font-weight:700;line-height:1">${esc(g.opp)}</div><div style="display:flex;align-items:baseline;gap:.06in"><span class="cond" style="font-size:25pt;color:${w ? 'var(--orange)' : '#fff'}">${g.fl}${dash}${g.op}</span><span class="cond" style="font-size:16pt;opacity:.9">${w ? 'W' : 'L'}</span></div></div>`; };
const credit = key => esc(photos[key].credit);

// ---------------- p1 cover ----------------
export function cover() {
  const pr = cutProfile('FSU-69'); const H = 9.15, W = H * pr.w / pr.h;
  const bg = `${img('FSU-68', 'object-position:38% 40%;filter:brightness(.8) saturate(1.2) contrast(1.05)')}
    <div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,18,79,.82),rgba(0,33,165,.22) 38%,rgba(0,0,30,0) 60%,rgba(0,0,20,.78))"></div>
    <div style="position:absolute;left:-20%;right:-20%;top:5.2in;height:3in;background:linear-gradient(90deg,rgba(250,70,22,0),rgba(250,70,22,.9),rgba(250,70,22,0));transform:rotate(-12deg);filter:blur(30px);opacity:.55"></div>`;
  const inner = `
    <div style="position:absolute;left:.42in;top:.4in;color:#fff;z-index:20"><div class="mark" style="font-size:54pt;letter-spacing:.07em">Gator<i style="width:.3in;height:.085in;margin:0 .06in"></i><b>Bait</b></div>
      <div class="lab" style="font-size:7.4pt;letter-spacing:.34em;margin:.02in 0 0 .02in;color:#fff;opacity:.95">The Magazine &middot; ${esc(config.issueLabel)}</div></div>
    <div class="cond" style="position:absolute;left:.3in;top:1.5in;font-size:262pt;line-height:.76;color:#fff;z-index:5;letter-spacing:-.01em;white-space:nowrap">YEAR</div>
    <div class="cond" style="position:absolute;left:.3in;top:4.35in;font-size:262pt;line-height:.76;color:var(--orange);z-index:5;letter-spacing:-.01em;white-space:nowrap">ONE</div>
    <img data-key="FSU-69" src="${cutSrc('FSU-69')}" style="position:absolute;right:.12in;bottom:-.12in;width:${W.toFixed(2)}in;height:${H}in;z-index:10;filter:drop-shadow(0 .1in .25in rgba(0,0,0,.6))" alt="">
    <div style="position:absolute;left:.42in;bottom:.55in;width:3.55in;z-index:20;color:#fff">
      <div class="disp it" style="font-size:25pt;line-height:1;font-weight:900;margin-bottom:.1in">Jon Sumrall's first season, game by game.</div>
      <div style="height:.045in;width:1in;background:var(--orange);margin-bottom:.1in"></div>
      <div style="font-family:Barlow Semi Condensed;font-weight:500;font-size:9pt;line-height:1.3;letter-spacing:.06em;text-transform:uppercase">
        <div><span class="orange">8${dash}4.</span> Twelve games, twelve stories</div>
        <div><span class="orange">219</span> punt-return yards and a Florida record</div>
        <div><span class="orange">Baugh</span> over 1,000 yards again</div>
        <div><span class="orange">Texas.</span> The upset in Austin</div>
        <div><span class="orange">Dec. 31</span> ReliaQuest Bowl vs. Nebraska</div></div></div>
    <div class="credit" style="position:absolute;right:.27in;bottom:2.4in;writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;opacity:.9;z-index:20">Cover photos by Chris Spears</div>
    <div style="position:absolute;right:.45in;top:.5in;z-index:20;text-align:right;color:#fff"><div class="cond" style="font-size:46pt;color:var(--orange);line-height:.8">48</div><div class="lab" style="font-size:6pt">Pages of<br>Gators football</div></div>`;
  return page(1, inner, bg);
}

// ---------------- p2 All Access ad ----------------
export function adPage() {
  const bg = `${img('VAN-48', 'object-position:50% 38%;filter:saturate(1.1)')}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,15,70,.05) 0%,rgba(0,15,70,.1) 35%,rgba(0,12,60,.95) 62%,#00103d 100%)"></div>`;
  const inner = `${rh(2, 'GatorBait All Access', true)}
    <div style="position:absolute;left:.46in;right:.46in;top:.8in;z-index:10;color:#fff"><div class="tag">Join the Gators' newsroom</div></div>
    <div style="position:absolute;left:.46in;right:.46in;top:5.2in;z-index:10;color:#fff">
      <div class="disp" style="font-size:54pt;line-height:.9">Every game.<br><span class="it orange" style="font-weight:900">Every story.</span><br>Every Saturday.</div></div>
    <div style="position:absolute;left:.46in;right:.46in;bottom:.62in;z-index:10;color:#fff;display:grid;grid-template-columns:1fr 2.1in;gap:.35in;align-items:end">
      <div><div class="cond" style="font-size:41pt;line-height:.9;color:#fff">${esc(config.joinLine)}</div>
        <p style="font-size:10pt;line-height:13pt;margin-top:.1in;max-width:4.2in;color:#e8ebff">Columns from Franz Beard and Buddy Martin, game stories from the whole GatorBait desk, shows and Chris Spears photography. Scan the code to join at gatorbaitmedia.com.</p></div>
      <div>${qr(2.1)}<div class="lab" style="text-align:center;margin-top:.06in;font-size:6pt">Scan to join</div></div></div>
    <div class="credit" style="position:absolute;right:.27in;top:3.3in;writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;z-index:10">${credit('VAN-48')}</div>`;
  return page(2, inner, bg);
}

// ---------------- p3 contents ----------------
export function contents() {
  const rows = [
    ['04', 'The Hire', 'Franz Beard on why Florida got the right coach', 'var(--blue)'],
    ['05', 'Year One', 'The season in twelve scores', 'var(--orange)'],
    ['06', 'Sumrall, in his own words', 'The quotes of the year', 'var(--blue)'],
    ['07', 'The schedule', 'Every result, every venue', 'var(--orange)'],
    ['08', 'The numbers', 'The season by ESPN\'s count', 'var(--blue)'],
    ['09', 'The games', 'Twelve games: photo page, then story', 'var(--orange)'],
    ['33', 'The leaders', 'Who led the Gators in every category', 'var(--blue)'],
    ['34', 'Honors and milestones', 'Records, nods and 1,000 yards', 'var(--orange)'],
    ['35', 'Sumrall: how the year turned', 'How a 4-8 team became 8-4', 'var(--blue)'],
    ['37', 'ReliaQuest Bowl', 'Florida vs. Nebraska, Dec. 31, Tampa', 'var(--orange)'],
    ['41', 'The photo spread', 'Chris Spears at field level', 'var(--blue)'],
    ['43', 'The 2027 class', 'Twenty-seven signees', 'var(--orange)'],
    ['45', 'What\'s next', 'After the bowl', 'var(--blue)'],
    ['46', 'Watch', 'The Buddy Martin Show and more', 'var(--orange)'],
  ];
  const gameRows = G.map(g => { const w = g.fl > g.op; return `<div style="display:flex;justify-content:space-between;border-top:.01in solid var(--rule);padding:.025in 0;font-size:7.4pt;font-family:Barlow Semi Condensed;letter-spacing:.04em"><span>${pad(9 + (g.n - 1) * 2)} &nbsp;${esc(g.opp)}</span><span style="color:${w ? 'var(--blue)' : 'var(--ink)'};font-weight:600">${w ? 'W' : 'L'} ${g.fl}${dash}${g.op}</span></div>`; }).join('');
  const inner = `${rh(3, 'Contents')}
    <div style="position:absolute;left:.42in;top:.62in;right:3.1in"><div class="cond" style="font-size:78pt;line-height:.8;color:var(--blue)">In this<br><span class="orange">issue</span></div></div>
    <div style="position:absolute;left:3.55in;top:.72in;width:1.55in;color:var(--grey)"><div class="cond" style="font-size:44pt;color:var(--orange);line-height:.8">48</div><div class="lab" style="margin:.03in 0 .08in">pages</div><div style="font-size:8.6pt;line-height:10.8pt;font-style:italic">Twelve games, twelve stories, one new coach. Every Saturday of Jon Sumrall's first season.</div></div>
    <div style="position:absolute;left:.42in;top:2.55in;width:4.55in;bottom:.7in;display:flex;flex-direction:column">
      ${rows.map(r => `<div style="display:flex;align-items:baseline;gap:.12in;border-top:.012in solid var(--ink);padding:.065in 0 .05in;flex:1"><span class="cond" style="font-size:25pt;color:${r[3]};width:.5in;line-height:.9">${r[0]}</span><div><div class="disp" style="font-size:14pt;line-height:1">${sq(r[1])}</div><div style="font-size:7.8pt;color:var(--grey);font-style:italic;line-height:1.1">${sq(r[2])}</div></div></div>`).join('')}</div>
    <div style="position:absolute;right:calc(var(--br)*-1);top:-.125in;bottom:-.125in;width:calc(3.2in + var(--br));overflow:hidden">${img('FSU-10', 'object-position:50% 40%;position:absolute;inset:0')}<div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,12,60,.95),rgba(0,12,60,0) 55%)"></div></div>
    <div style="position:absolute;right:.3in;bottom:.7in;width:2.6in;z-index:5;color:#fff"><div class="lab" style="margin-bottom:.06in;color:var(--orange)">Game pages</div>${gameRows.replace(/var\(--rule\)/g, 'rgba(255,255,255,.3)').replace(/var\(--blue\)/g, '#ffb199').replace(/var\(--ink\)/g, '#fff')}</div>
    <div class="credit" style="position:absolute;right:.3in;top:.5in;color:#fff;writing-mode:vertical-rl;transform:rotate(180deg);z-index:6">${credit('FSU-10')}</div>`;
  return page(3, inner);
}

// ---------------- p4 The Hire (Franz Beard column) ----------------
export function hire() {
  const key = 'HIRE'; const pr = cutProfile('FSU-69'); const W = 2.1, H = W * pr.h / pr.w;
  const poly = shapePoly('FSU-69', 'right', 0.04);
  const q = assertQuote(key, "nobody's consolation prize");
  const inner = `${rh(4, 'Column')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--blue)"></div>
    <div data-fit style="position:absolute;left:.42in;right:.42in;top:.58in;bottom:.7in;display:flex;flex-direction:column;gap:.13in">
      <div><div class="tag" style="margin-bottom:.1in">Column &middot; Franz Beard</div>
        <h2 class="disp" style="font-size:41pt;margin-bottom:.06in">Controversy, Kiffin and Sumrall</h2>
        <div class="disp it blue" style="font-size:20pt;font-weight:700;line-height:1.02;margin-bottom:.1in">Florida hired the right football coach</div>
        <div class="byline" style="border-top:.012in solid var(--ink);border-bottom:.012in solid var(--rule);padding:.05in 0;display:flex;gap:.18in"><span>By Franz Beard</span><span style="color:var(--grey)">GatorBaitMedia.com &middot; Aug. 26, 2026</span></div></div>
      <div data-wrapzone class="txt" style="flex:none;min-height:${H.toFixed(2)}in;position:relative;font-size:10.6pt;line-height:14pt">
        <img data-key="FSU-69" src="${cutSrc('FSU-69')}" style="float:right;width:${W}in;height:${H.toFixed(2)}in;shape-outside:${poly};shape-margin:.12in;margin-left:.12in;position:relative;z-index:3" alt="">
        ${paras(key, edit.sel.HIRE.slice(0, 2), {})}
        <div class="pq" style="font-size:19pt;margin:.1in 0 .1in;color:var(--blue);border-top:.04in solid var(--orange);padding-top:.1in">Jon Sumrall is ${sq(q)}.”</div>
        ${paras(key, edit.sel.HIRE.slice(2), { dropcap: false })}</div>
      <div style="flex:1;display:grid;grid-template-columns:1fr 2.6in;gap:.22in;min-height:1.5in">
        <div style="position:relative;background-color:var(--navy)" class="scales"><div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:.2in;color:#fff"><div class="cond" style="font-size:66pt;color:var(--orange);line-height:.8">43${dash}12</div><div class="disp it" style="font-size:14pt;line-height:1.05;margin-top:.08in">Sumrall's record at Troy and Tulane, per Franz.</div></div></div>
        <div class="statbox"><h4>Year One, final</h4><ul><li><b>Record</b> 8${dash}4, 5${dash}4 in the SEC</li><li><b>Points</b> 373 scored, 299 allowed</li><li><b>Bowl</b> ReliaQuest vs. Nebraska, Dec. 31</li></ul></div></div>
    </div>`;
  return page(4, inner);
}

// ---------------- p5 Year One opener ----------------
export function opener() {
  const bg = `${img('FAU-1', 'object-position:50% 35%;filter:brightness(.8)')}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,15,80,.86),rgba(0,15,80,.25) 36%,rgba(0,10,50,.78) 62%,rgba(0,10,50,.96))"></div>`;
  const inner = `${rh(5, 'Year One', true)}
    <div style="position:absolute;left:.46in;top:.95in;z-index:5;color:#fff"><div class="tag">The season</div>
      <div class="cond" style="font-size:290pt;line-height:.76;margin:.06in 0 0 -.08in;letter-spacing:-.01em"><span style="color:#fff">8</span><span class="orange">${dash}</span><span>4</span></div></div>
    <div style="position:absolute;right:.46in;top:1.1in;width:2.2in;z-index:5;color:#fff;text-align:right"><div class="disp it" style="font-size:22pt;line-height:1.02;font-weight:900">Twelve games.<br>One new coach.<br>A bowl on New Year's Eve.</div><div class="lab" style="margin-top:.1in">5${dash}4 in the SEC &middot; 373 points &middot; 31.1 per game</div></div>
    <div style="position:absolute;left:.46in;right:.46in;bottom:.62in;z-index:5;display:grid;grid-template-columns:repeat(4,1fr);gap:.07in">${G.map(tile).join('')}</div>
    <div class="credit" style="position:absolute;right:.27in;top:5in;writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;z-index:6">${credit('FAU-1')} &middot; Scores and record: ESPN</div>`;
  return page(5, inner, bg);
}

// ---------------- p6 Sumrall quote wall ----------------
export function quoteWall() {
  const Q = [
    ['FAU', '1-and-0 was the goal this week and we got there', 'Sumrall after the opener, Sept. 5', '29pt'],
    ['OLE', 'We still are not a finished product by any stretch of the imagination', 'Sumrall after Ole Miss, Sept. 26', '22pt'],
    ['TEX', 'They executed with more detail, more urgency, more violence, more strength.', 'Sumrall after Texas, Oct. 17', '24pt'],
    ['TEX', "It's a whole lot easier to play quarterback when the O-line plays good", 'Sumrall after Texas, Oct. 17', '21pt'],
    ['FAU', 'Grass, green grass. That\'s it.', 'Jadan Baugh on his 61-yard run, Sept. 5', '27pt'],
  ];
  Q.forEach(q => assertQuote(q[0], q[1]));
  const bg = `${img('FAU-7', 'object-position:50% 50%;filter:grayscale(.2) brightness(.5)')}<div style="position:absolute;inset:0;background:linear-gradient(160deg,rgba(0,33,165,.88),rgba(0,18,79,.95))"></div>`;
  const colors = ['#fff', '#ffd3c4', '#fff', '#ffd3c4', '#fff'];
  const inner = `${rh(6, 'In their own words', true)}
    <div style="position:absolute;left:.46in;right:.46in;top:.62in;bottom:.7in;display:flex;flex-direction:column;justify-content:space-between;color:#fff">
      <div><div class="tag">The quotes of the year</div><div class="cond" style="font-size:62pt;line-height:.82;margin-top:.08in">Said <span class="orange">on the record</span></div></div>
      ${Q.map((q, i) => `<div style="border-left:.06in solid ${i % 2 ? 'var(--orange)' : '#fff'};padding-left:.18in;margin-left:${i % 2 ? '.4in' : '0'}"><div class="pq" style="font-size:${q[3]};color:${colors[i]}">${sq(q[1])}”</div><div class="lab" style="margin-top:.06in;color:#fff;opacity:.85">${esc(q[2])}</div></div>`).join('')}
    </div><div class="credit" style="position:absolute;right:.27in;top:.9in;writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;opacity:.8">${credit('FAU-7')}</div>`;
  return page(6, inner, bg);
}

// ---------------- p7 schedule ----------------
export function schedule() {
  const rowsHtml = G.map((g, i) => { const w = g.fl > g.op; return `<div style="display:grid;grid-template-columns:.42in 1.28in 1fr 1.5in .96in;align-items:center;border-top:.012in solid ${i === 0 ? 'var(--ink)' : 'var(--rule)'};flex:1;position:relative"><div style="position:absolute;left:-.42in;top:0;bottom:0;width:.1in;background:${g.color}"></div>
    <span class="cond" style="font-size:27pt;color:${w ? 'var(--blue)' : 'var(--ink)'}">${pad(g.n)}</span>
    <div><div class="lab" style="color:var(--grey)">${esc(g.dow)}</div><div style="font-family:Barlow Semi Condensed;font-weight:600;font-size:10.5pt;line-height:1.05">${esc(g.date)}</div></div>
    <div><div class="disp it" style="font-size:17pt;font-weight:900;line-height:1">${g.home ? '' : '<span style="font-size:10pt;color:var(--grey)">at </span>'}${esc(g.opp)}</div><div style="font-size:7.1pt;color:var(--grey);font-style:italic">${esc(g.venue)}, ${esc(g.city)}</div></div>
    <div class="cond" style="font-size:34pt;text-align:right;color:${w ? 'var(--blue)' : 'var(--ink)'}">${g.fl}${dash}${g.op}</div>
    <div style="text-align:center"><span class="tag ${w ? '' : 'k'}" style="font-size:8.5pt;padding:.04in .16in .03in">${w ? 'Win' : 'Loss'}</span></div></div>`; }).join('');
  const inner = `${rh(7, 'The schedule')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--orange)"></div>
    <div style="position:absolute;left:.42in;right:.42in;top:.55in"><div style="display:flex;align-items:flex-end;justify-content:space-between"><div class="cond" style="font-size:70pt;color:var(--blue);line-height:.8">Season<br><span class="orange">results</span></div>
      <div style="flex:1;align-self:stretch;margin:0 .3in .06in .35in;position:relative;min-height:1.3in;overflow:hidden">${img('FAU-26', 'object-position:50% 45%;position:absolute;inset:0')}</div><div style="text-align:right"><div class="cond" style="font-size:64pt;line-height:.8">8${dash}4</div><div class="lab">5${dash}4 in the SEC &middot; ESPN</div></div></div></div>
    <div style="position:absolute;left:.84in;right:.42in;top:2.3in;bottom:2.05in;display:flex;flex-direction:column">${rowsHtml}</div>
    <div style="position:absolute;left:.42in;right:.42in;bottom:.7in;height:1.2in;background:var(--navy);color:#fff;display:grid;grid-template-columns:1.3in 1fr 1.7in;align-items:center;gap:.2in;padding:0 .24in;border-left:.1in solid var(--orange)">
      <div class="cond" style="font-size:34pt;color:var(--orange);line-height:.85">Game 13<br><span style="color:#fff;font-size:20pt">Bowl</span></div>
      <div><div class="disp it" style="font-size:19pt;font-weight:900;line-height:1">${esc(B.name)}: Florida vs. ${esc(B.opp)}</div><div style="font-size:8pt;margin-top:.04in;color:#cfd6ff">${esc(B.date)}, ${esc(B.time)} &middot; ${esc(B.tv)} &middot; ${esc(B.venue)}, ${esc(B.city)}</div></div>
      <div class="cond" style="font-size:30pt;text-align:right;color:#fff;opacity:.9">${esc(B.flRecord)} <span class="orange">vs.</span> ${esc(B.oppRecord)}</div></div>`;
  return page(7, inner);
}

// ---------------- p8 The numbers ----------------
export function numbers() {
  const big = [[T.points, 'Points scored', `${T.ppg} per game`], [T.allowed, 'Points allowed', 'Sum of the 12 finals'], [T.yards.toLocaleString('en-US'), 'Total yards', 'ESPN team stats'], [T.rush.toLocaleString('en-US'), 'Rushing yards', `${T.rushTD} rushing TDs`], [T.sacks, 'Sacks', 'By the defense'], [T.ints, 'Interceptions', 'By the defense']];
  const bg = `${img('FSU-11', 'object-position:50% 45%;filter:brightness(.7)')}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(246,241,228,0) 0%,rgba(0,12,60,.55) 40%,rgba(0,12,60,.97) 100%)"></div>`;
  const inner = `${rh(8, 'By the numbers', true)}
    <div style="position:absolute;left:.46in;top:.7in;z-index:5;color:#fff"><div class="tag">Team stats, ESPN</div><div class="cond" style="font-size:86pt;line-height:.8;margin-top:.1in">The season<br><span class="orange">in numbers</span></div></div>
    <div style="position:absolute;left:.46in;right:.46in;bottom:.62in;z-index:5;display:grid;grid-template-columns:repeat(3,1fr);gap:.12in">${big.map(b => `<div style="background:rgba(0,10,50,.8);border-top:.05in solid var(--orange);padding:.12in .14in .1in;color:#fff"><div class="cond" style="font-size:62pt;line-height:.8;color:#fff">${b[0]}</div><div class="lab" style="margin-top:.06in;color:var(--orange)">${b[1]}</div><div style="font-size:7.4pt;opacity:.85;font-style:italic">${b[2]}</div></div>`).join('')}</div>
    <div class="credit" style="position:absolute;right:.27in;top:4.2in;writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;z-index:6">${credit('FSU-11')}</div>`;
  return page(8, inner, bg);
}

// ---------------- p33 leaders ----------------
export function leaders() {
  const rows = [['Rushing', L.rush], ['Passing', L.pass], ['Receiving', L.rec], ['Tackles', L.tkl], ['Sacks', L.sack], ['Interceptions', L.int]];
  const sec = [['Rushing', L.rush2], ['Passing', L.pass2], ['Receiving', L.rec2], ['Tackles', L.tkl2], ['Sacks', L.sack2], ['Receiving', L.rec3]];
  const inner = `${rh(33, 'The leaders')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--blue)"></div>
    <div style="position:absolute;left:.42in;top:.55in;right:.42in"><div class="tag">Season leaders, ESPN</div><div class="cond" style="font-size:96pt;line-height:.78;color:var(--blue);margin-top:.08in">The <span class="orange">leaders</span></div></div>
    <div class="scales" style="position:absolute;left:.42in;right:.42in;top:1.95in;height:3.85in;overflow:hidden;background-color:var(--navy)"><div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,10,50,.7),rgba(0,10,50,0) 70%)"></div>
      <img data-key="AUB-101" src="${cutSrc('AUB-101')}" style="position:absolute;right:.1in;bottom:-.6in;width:4.0in;height:${(4.0 * 2000 / 1708).toFixed(2)}in" alt="">
      <div style="position:absolute;left:.24in;bottom:.22in;color:#fff"><div class="cond" style="font-size:96pt;line-height:.8;color:var(--orange)">1,057</div><div class="disp it" style="font-size:20pt;font-weight:900;line-height:1">Jadan Baugh, rushing yards</div><div style="font-size:8.4pt;margin-top:.04in;color:#dfe5ff">216 carries, 17 touchdowns<br>1,000-yard seasons in back-to-back years</div></div>
      <div class="credit" style="position:absolute;left:.24in;top:.14in;color:#fff;opacity:.85">${credit('AUB-101')}</div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:5.95in;bottom:.7in;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(6,1fr);column-gap:.2in">${rows.map((r, i) => `<div style="border-top:.012in solid var(--ink);display:flex;align-items:center;gap:.12in"><div style="width:.9in" class="lab">${r[0]}</div><div style="flex:1"><div class="disp" style="font-size:15.5pt;line-height:1">${sq(r[1].name)}</div><div style="font-size:8.6pt;color:var(--grey);line-height:1.2">${esc(r[1].pos)} &middot; ${esc(r[1].line)}</div></div></div><div style="border-top:.012in solid var(--rule);display:flex;align-items:center;gap:.12in"><div style="width:.7in" class="lab" >${sec[i][0]}</div><div style="flex:1"><div class="disp it" style="font-size:15.5pt;line-height:1;color:var(--blue)">${sq(sec[i][1].name)}</div><div style="font-size:8.6pt;color:var(--grey);line-height:1.2">${esc(sec[i][1].pos)} &middot; ${esc(sec[i][1].line)}</div></div></div>`).join('')}</div>`;
  return page(33, inner);
}

// ---------------- p34 honors & milestones ----------------
export function honors() {
  const items = [
    ['219', 'punt-return yards', 'Vernell Brown III against Campbell, the most in Florida history and, per GatorBait\'s game story, the second-most in a single SEC game.', 'Sept. 12'],
    ['1,000', 'rushing yards', 'Jadan Baugh passed the mark with a 28-yard run in the second quarter at Florida State. The AP called him the first Florida tailback with consecutive 1,000-yard seasons.', 'Nov. 27'],
    ['2,003', 'career rushing yards', 'Baugh passed 2,000 career rushing yards (2,003) on his third touchdown run in the opener against Florida Atlantic.', 'Sept. 5'],
    ['10', 'sacks', 'Jayden Woods led the Gators, with three sacks and three tackles for loss at Florida State.', 'Season'],
    ['98', 'tackles', 'Myles Graham led the team, and returned a fumble 57 yards for a touchdown against Vanderbilt.', 'Season'],
  ];
  const inner = `${rh(34, 'Honors and milestones')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--orange)"></div>
    <div style="position:absolute;left:.42in;top:.55in;right:.42in"><div class="tag">Honors &amp; milestones</div><div class="cond" style="font-size:84pt;line-height:.78;margin-top:.08in;color:var(--blue)">Marks in the <span class="orange">record book</span></div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:2.65in;bottom:2.55in;display:flex;flex-direction:column">${items.map((r, i) => `<div style="display:grid;grid-template-columns:1.9in 1fr .6in;gap:.18in;align-items:center;border-top:.012in solid ${i ? 'var(--rule)' : 'var(--ink)'};flex:1"><div><span class="cond" style="font-size:62pt;line-height:.8;color:${i % 2 ? 'var(--orange)' : 'var(--blue)'}">${r[0]}</span><div class="lab" style="margin-top:.02in">${r[1]}</div></div><p style="font-size:12pt;line-height:15pt">${sq(r[2])}</p><div class="lab" style="text-align:right;color:var(--grey)">${r[3]}</div></div>`).join('')}</div>
    <div style="position:absolute;left:.42in;right:.42in;bottom:.7in;height:1.7in;background:var(--navy);color:#fff;padding:.2in .26in;display:grid;grid-template-columns:1fr 1.7in;gap:.3in;align-items:center;border-left:.1in solid var(--orange)"><div><div class="lab" style="color:var(--orange)">Preseason, FloridaGators.com</div><div class="disp it" style="font-size:17pt;line-height:1.05;margin-top:.06in;font-weight:900">Baugh, Brown III and Woods earned preseason All-SEC nods in July and August.</div><div style="font-size:7.6pt;margin-top:.06in;color:#cfd6ff">Postseason All-SEC teams are not in this issue. GatorBait covers them online.</div></div><div class="cond" style="font-size:74pt;color:var(--orange);text-align:right;line-height:.8">3</div></div>`;
  return page(34, inner);
}

// ---------------- p35-36 Sumrall features ----------------
export function sumrall1() {
  const bg = `${img('FSU-71', 'object-position:50% 60%;filter:brightness(.75)')}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,12,60,.82),rgba(0,12,60,.6) 38%,rgba(0,12,60,.3) 60%,rgba(0,12,60,.92))"></div>`;
  const items = [
    ['TEX', "first win on the road against a top-10 opponent since the Gators beat then No. 10 Florida State in Tallahassee in 2012", 'Franz Beard, on Texas'],
    ['TEX', 'since Jesse Palmer got a notch in his belt against 6th-ranked Auburn way back in 1997', 'Franz Beard, on Tramell Jones Jr.\'s first road start'],
  ];
  const inner = `${rh(35, 'Sumrall', true)}
    <div style="position:absolute;left:.46in;right:.46in;top:.62in;z-index:5;color:#fff"><div class="tag">Sumrall &middot; Year One</div><div class="cond" style="font-size:98pt;line-height:.78;margin-top:.1in">From 4${dash}8<br>to <span class="orange">8${dash}4</span></div>
      <p class="disp it" style="font-size:17pt;line-height:1.1;margin-top:.16in;max-width:5.6in;font-weight:700">${sq('"This team is bowl-eligible and is poised to flip last season\'s dreadful 4-8 record."')}</p><div class="lab" style="margin-top:.06in;color:var(--orange)">Loren Meadows, after Kentucky</div></div>
    <div style="position:absolute;left:.46in;right:.46in;bottom:.7in;z-index:5;color:#fff;display:grid;grid-template-columns:1fr 1fr;gap:.2in">
      <div style="background:rgba(0,10,50,.8);border-top:.05in solid var(--orange);padding:.15in"><div class="lab orange">Austin, Oct. 17</div><div class="disp it" style="font-size:16pt;line-height:1.08;margin-top:.05in;font-weight:700">A first road win against a top-10 team since 2012.</div><p style="font-size:7.9pt;margin-top:.07in;color:#dbe1ff">Franz Beard: ${sq('"Florida\'s first win on the road against a top-10 opponent since the Gators beat then No. 10 Florida State in Tallahassee in 2012."')}</p></div>
      <div style="background:rgba(0,10,50,.8);border-top:.05in solid var(--orange);padding:.15in"><div class="lab orange">The quarterback</div><div class="disp it" style="font-size:16pt;line-height:1.08;margin-top:.05in;font-weight:700">Tramell Jones Jr. won his first start on the road.</div><p style="font-size:7.9pt;margin-top:.07in;color:#dbe1ff">Franz Beard: the first Florida quarterback to win his first start on the road against a ranked team since Jesse Palmer beat 6th-ranked Auburn in 1997.</p></div></div>
    <div class="credit" style="position:absolute;right:.27in;top:5in;writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;z-index:6">${credit('FSU-71')}</div>`;
  assertQuote('UK', "poised to flip last season's dreadful 4-8 record");
  items.forEach(i => assertQuote(i[0], i[1]));
  return page(35, inner, bg);
}
export function sumrall2() {
  const arc = [
    ['Sept. 5', 'FAU 66-21', '"1-and-0 was the goal this week and we got there."', 'w'],
    ['Sept. 26', 'Ole Miss 52-28', 'Five straight touchdown drives; "not a finished product."', 'w'],
    ['Oct. 3', 'At Missouri 17-45', 'First loss. 35 unanswered points.', 'l'],
    ['Oct. 17', 'At Texas 27-24', '"We just suck less." Five sacks of Arch Manning.', 'w'],
    ['Oct. 31', 'Georgia 8-27', 'Four turnovers in Atlanta.', 'l'],
    ['Nov. 14', 'At Kentucky 21-14', 'Philo\'s legs; Florida is bowl-eligible.', 'w'],
    ['Nov. 27', 'At Florida State 26-10', 'Three straight wins to close the regular season.', 'w'],
  ];
  const inner = `${rh(36, 'Sumrall')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--blue)"></div>
    <div style="position:absolute;left:.42in;top:.55in;right:.42in"><div class="tag">The season arc</div><div class="cond" style="font-size:88pt;line-height:.8;margin-top:.1in;color:var(--blue)">Seven <span class="orange">turning points</span></div></div>
    <div style="position:absolute;right:.42in;top:2.75in;bottom:.7in;width:2.05in;overflow:hidden">${img('FSU-71', 'object-position:62% 50%;position:absolute;inset:0')}<div class="credit" style="position:absolute;left:.06in;bottom:.05in;color:#fff;text-shadow:0 0 .05in #000;right:.06in">${credit('FSU-71')}</div></div>
    <div style="position:absolute;left:.42in;right:2.7in;top:2.75in;bottom:.7in;display:flex;flex-direction:column;border-left:.05in solid var(--ink);padding-left:.28in">${arc.map((a, i) => `<div style="flex:1;position:relative;display:grid;grid-template-columns:.7in 1.6in 1fr;align-items:center;gap:.12in;border-top:.01in solid var(--rule)"><div style="position:absolute;left:-.37in;top:50%;width:.2in;height:.2in;margin-top:-.1in;border-radius:50%;background:${a[3] === 'w' ? 'var(--orange)' : 'var(--ink)'};border:.03in solid var(--paper)"></div><div class="lab" style="color:var(--grey);font-size:7.4pt">${a[0]}</div><div class="disp it" style="font-size:17pt;font-weight:900;line-height:1;color:${a[3] === 'w' ? 'var(--blue)' : 'var(--ink)'}">${esc(a[1])}</div><div style="font-size:11pt;font-style:italic;line-height:1.2">${sq(a[2])}</div></div>`).join('')}</div>`;
  return page(36, inner);
}

// ---------------- bowl pages 37-40 (fill-in-later) ----------------
const PH = (label, sub = '') => `<div class="ph" style="width:100%;height:100%;flex-direction:column;gap:.05in"><div>${label}</div>${sub ? `<div style="font-weight:400;letter-spacing:.06em;font-size:6.2pt;text-transform:none;color:var(--grey);max-width:80%">${sub}</div>` : ''}</div>`;
const stamp = txt => `<div style="position:absolute;left:.42in;top:.52in;z-index:30;background:#fff;border:.025in solid var(--orange);color:var(--orange);padding:.03in .1in;font-family:Barlow Semi Condensed;font-weight:700;letter-spacing:.18em;font-size:6.6pt;text-transform:uppercase">${txt}</div>`;
export function bowl37() {
  const R = bowl.result;
  const bg = `${scales}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,15,70,.3),rgba(0,10,50,.9))"></div>`;
  const inner = `${rh(37, `${B.name}`, true)}${R ? '' : stamp('Placeholder &middot; fill after Dec. 31')}
    <div style="position:absolute;left:.46in;right:.46in;top:1.05in;z-index:5;color:#fff"><div class="tag">${esc(B.name)} &middot; Game 13</div>
      <div class="disp" style="font-size:66pt;line-height:.9;margin-top:.12in">Florida<br><span class="it orange">vs.</span> ${esc(B.opp)}</div></div>
    <div style="position:absolute;left:.46in;right:.46in;top:5.1in;z-index:5;display:grid;grid-template-columns:1fr 1fr;gap:.2in;color:#fff">
      <div style="background:rgba(0,10,50,.78);border-top:.06in solid var(--orange);padding:.16in"><div class="lab orange">Florida</div><div class="cond" style="font-size:44pt;line-height:.85">${esc(B.flRecord)}</div><div style="font-size:8pt;color:#cfd6ff">Regular-season record, ESPN</div></div>
      <div style="background:rgba(0,10,50,.78);border-top:.06in solid #fff;padding:.16in"><div class="lab">${esc(B.opp)}</div><div class="cond" style="font-size:44pt;line-height:.85">${esc(B.oppRecord)}</div><div style="font-size:8pt;color:#cfd6ff">Regular-season record, ESPN</div></div></div>
    <div style="position:absolute;left:.46in;right:.46in;top:7.05in;z-index:5;color:#fff"><div class="lab" style="color:var(--orange)">When and where</div><div class="disp it" style="font-size:25pt;line-height:1.05;margin-top:.05in;font-weight:900">${esc(B.date)}, ${esc(B.time)}<br>${esc(B.venue)}, ${esc(B.city)}</div><div class="lab" style="margin-top:.08in">${esc(B.tv)}</div></div>
    <div style="position:absolute;left:.46in;right:.46in;bottom:.62in;height:1.2in;z-index:5">${R ? `<div class="cond" style="font-size:120pt;color:#fff;line-height:.8">${R.florida}${dash}${R.nebraska}</div>` : `<div class="ph" style="width:100%;height:100%;background:rgba(255,255,255,.92);flex-direction:column;gap:.05in;font-size:9pt"><div>Final: Florida [ ___ ] &ndash; [ ___ ] Nebraska</div><div style="font-weight:400;font-size:6.3pt;letter-spacing:.06em;text-transform:none;color:var(--grey)">Result open until the game ends. Set "result" in content/bowl.json and rebuild.</div></div>`}</div>`;
  return page(37, inner, bg);
}
export function bowl38() {
  const R = bowl.result;
  const facts = [['Kickoff', `${B.date}, ${B.time}`], ['Network', B.tv], ['Venue', `${B.venue}, ${B.city}`], ['Florida', `${B.flRecord} after a 26-10 win at Florida State`], ['Nebraska', `${B.oppRecord} regular season`], ['Gators path', 'Three straight wins to close the regular season']];
  const inner = `${rh(38, 'ReliaQuest Bowl')}${R ? '' : stamp('Placeholder &middot; story goes here after Dec. 31')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--orange)"></div>
    <div style="position:absolute;left:.42in;right:.42in;top:.95in"><div class="tag b">Game 13 &middot; Story</div>
      <h2 class="disp" style="font-size:36pt;margin-top:.1in">${R ? sq(R.headline) : '[ Headline: Florida and Nebraska in Tampa ]'}</h2>
      <div class="byline" style="border-top:.012in solid var(--ink);border-bottom:.012in solid var(--rule);padding:.05in 0;margin-top:.08in">${R ? 'By ' + esc(R.byline) : 'By [ byline ]'}</div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:2.55in;bottom:.7in;display:grid;grid-template-columns:2.2in 1fr;gap:.24in">
      <div style="display:flex;flex-direction:column;gap:.14in"><div class="statbox"><h4>The game</h4><ul>${facts.map(f => `<li><b>${esc(f[0])}</b> ${esc(f[1])}</li>`).join('')}</ul></div>
        <div style="flex:1;min-height:2in">${PH('Photo slot A', 'Chris Spears frame, 3 in. tall. Name it BOWL-2 in photos.json.')}</div></div>
      <div style="display:flex;flex-direction:column;gap:.14in">${R ? `<div class="txt cols c2">${R.paragraphs.map((x, i) => `<p${i ? '' : ' class="dc"'}>${sq(x)}</p>`).join('')}</div>` : `<div style="flex:1">${PH('Game story: about 650 words', 'Four columns of type run here. Write after the final. Keep scores and stats to ESPN or FloridaGators.com.')}</div>`}
        <div style="height:1.5in;display:grid;grid-template-columns:1fr 1.7in;gap:.2in"><div class="pq" style="font-size:19pt;color:var(--blue);border-top:.05in solid var(--orange);padding-top:.1in">${R ? '' : '[ Pull quote from the postgame ]'}</div><div>${PH('Stat box', 'Leaders')}</div></div></div></div>`;
  return page(38, inner);
}
export function bowl39() {
  const R = bowl.result;
  const lines = ['Total yards', 'Passing yards', 'Rushing yards', 'First downs', 'Third downs', 'Turnovers', 'Penalties', 'Time of possession'];
  const inner = `${rh(39, 'ReliaQuest Bowl')}${R ? '' : stamp('Placeholder &middot; box score after Dec. 31')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--blue)"></div>
    <div style="position:absolute;left:.42in;right:.42in;top:.95in"><div class="tag">The box score</div><div class="cond" style="font-size:80pt;line-height:.8;margin-top:.1in;color:var(--blue)">Florida <span class="orange">${R ? R.florida : '__'}</span><br>Nebraska <span class="orange">${R ? R.nebraska : '__'}</span></div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:3.3in;height:1.15in"><table style="width:100%;height:100%;border-collapse:collapse;font-family:Barlow Semi Condensed;text-align:center"><tr style="color:var(--grey);font-size:7pt;letter-spacing:.12em"><td></td><td>1</td><td>2</td><td>3</td><td>4</td><td>T</td></tr>
      ${['florida', 'nebraska'].map((k, j) => `<tr style="border-top:.012in solid var(--ink);${j ? '' : 'background:var(--navy);color:#fff'}"><td style="text-align:left;padding-left:.1in;text-transform:uppercase;letter-spacing:.1em;font-weight:600">${k}</td>${[0, 1, 2, 3].map(q => `<td>${R ? R.quarters[k][q] : '&ndash;'}</td>`).join('')}<td style="font-family:Barlow Condensed;font-weight:800;font-size:20pt;color:var(--orange)">${R ? R[k] : '&ndash;'}</td></tr>`).join('')}</table></div>
    <div style="position:absolute;left:.42in;right:.42in;top:4.7in;bottom:.7in;display:grid;grid-template-columns:1fr 1fr;gap:.24in">
      <div><p class="lab" style="margin-bottom:.06in;color:var(--blue)">Team stats</p>${lines.map(l => `<div style="display:grid;grid-template-columns:1fr .8in .8in;border-top:.01in solid var(--rule);padding:.06in 0;font-size:8.4pt"><span class="lab" style="font-size:6.2pt;color:var(--grey)">${l}</span><span style="text-align:right;font-weight:600">${R ? '' : '&ndash;'}</span><span style="text-align:right;color:var(--blue);font-weight:700">${R ? '' : '&ndash;'}</span></div>`).join('')}<div style="display:grid;grid-template-columns:1fr .8in .8in;font-size:6pt" class="lab"><span></span><span style="text-align:right">UF</span><span style="text-align:right;color:var(--blue)">NEB</span></div></div>
      <div style="display:flex;flex-direction:column;gap:.14in"><div style="flex:1">${PH('Scoring summary', 'Quarter by quarter, from ESPN or FloridaGators.com.')}</div><div style="flex:1">${PH('Top performers', 'Passing, rushing, receiving, tackles.')}</div></div></div>`;
  return page(39, inner);
}
export function bowl40() {
  const bg = `${scales}`;
  const inner = `${rh(40, 'ReliaQuest Bowl', true)}${stamp('Placeholder &middot; full-page photo after Dec. 31')}
    <div style="position:absolute;left:.42in;right:.42in;top:.95in;bottom:2.3in;border:.03in dashed var(--orange);background:repeating-linear-gradient(45deg,rgba(250,70,22,.14) 0 .14in,rgba(250,70,22,.04) .14in .28in);display:flex;align-items:center;justify-content:center;flex-direction:column;color:#fff;text-align:center;gap:.1in"><div class="cond" style="font-size:78pt;color:var(--orange);line-height:.85">Bowl photo<br>goes here</div><div class="lab" style="max-width:4.4in;line-height:1.5">Chris Spears frame, full bleed. Drop it into photos.json as BOWL-1 and rebuild. Credit line "Photo by Chris Spears" prints automatically.</div></div>
    <div style="position:absolute;left:.42in;right:.42in;bottom:.62in;color:#fff;display:grid;grid-template-columns:1fr 2in;gap:.3in;align-items:end"><div><div class="tag">Final</div><div class="cond" style="font-size:72pt;line-height:.85;margin:.08in 0 .12in">[ __ &ndash; __ ]</div><div class="lab" style="margin-top:.06in">Caption: [ who, what, where, from the photographer or UF's own caption ]</div></div><div class="statbox" style="background:rgba(0,10,50,.8)"><h4>Season final</h4><ul><li><b>Regular season</b> 8${dash}4</li><li><b>Bowl</b> [ result ]</li></ul></div></div>`;
  return page(40, inner, bg);
}

// ---------------- p41-42 photo spread ----------------
export function spreadL() {
  const bg = `${img('FSU-53', 'object-position:50% 40%')}<div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.82),rgba(0,0,0,0) 38%)"></div>`;
  const inner = `${rh(41, 'Photo spread', true)}<div style="position:absolute;left:.46in;right:.46in;bottom:.62in;color:#fff;z-index:5"><div class="cond" style="font-size:92pt;line-height:.8">Field <span class="orange">level</span></div><div class="cap" style="color:#fff;opacity:.9;margin-top:.06in">Tallahassee, Nov. 27. Florida closes the regular season with a 26-10 win at Florida State.</div></div><div class="vcredit credit" style="right:.27in;top:3in">${credit('FSU-53')}</div>`;
  return page(41, inner, bg);
}
export function spreadR() {
  const bg = `${img('FAU-12', 'object-position:50% 40%')}<div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.82),rgba(0,0,0,0) 40%)"></div>`;
  const inner = `${rh(42, 'Photo spread', true)}<div style="position:absolute;left:.46in;right:.46in;bottom:.62in;color:#fff;z-index:5;text-align:right"><div class="cond" style="font-size:92pt;line-height:.8">Year <span class="orange">one</span></div><div class="cap" style="color:#fff;opacity:.9;margin-top:.06in">The Swamp, Sept. 5. A Florida quarterback is brought down in the opener, a 66-21 win over Florida Atlantic.</div></div><div class="vcredit credit" style="left:.27in;top:3in;transform:none">${credit('FAU-12')}</div>`;
  return page(42, inner, bg);
}

// ---------------- p43-44 2027 class ----------------
export function class1() {
  const S = season.class.signees;
  const byPos = {}; S.forEach(([n, pos]) => (byPos[pos] = byPos[pos] || []).push(n));
  const order = ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'DB', 'K', 'LS'];
  const inner = `${rh(43, 'The 2027 class')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--orange)"></div>
    <div style="position:absolute;left:.42in;right:.42in;top:2.75in;height:1.1in;overflow:hidden">${img('UGA-47', 'object-position:50% 38%;position:absolute;inset:0')}<div class="credit" style="position:absolute;right:.08in;bottom:.05in;color:#fff;text-shadow:0 0 .05in #000">${credit('UGA-47')}</div></div>
    <div style="position:absolute;left:.42in;top:.55in;right:.42in;display:flex;justify-content:space-between;align-items:flex-end"><div><div class="tag">Early Signing Period</div><div class="cond" style="font-size:80pt;line-height:.8;margin-top:.1in;color:var(--blue)">The <span class="orange">2027</span><br>class</div></div><div style="text-align:right"><div class="cond" style="font-size:150pt;line-height:.75;color:var(--blue)">27</div><div class="lab">Signees, first day</div></div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:4.05in;bottom:1.6in;display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(5,1fr);gap:.14in .3in">${order.filter(p => byPos[p]).map(p => `<div style="border-top:.03in solid var(--ink)"><div style="display:flex;align-items:baseline;gap:.1in;margin:.04in 0 .03in"><span class="cond" style="font-size:38pt;color:var(--orange)">${p}</span><span class="lab" style="color:var(--grey)">${byPos[p].length} signed</span></div><div style="font-size:14pt;line-height:16.5pt;font-family:Barlow Condensed;font-weight:700">${byPos[p].map(sq).join(' &middot; ')}</div></div>`).join('')}</div>
    <div style="position:absolute;left:.42in;right:.42in;bottom:.7in;height:.78in;background:var(--navy);color:#fff;display:flex;align-items:center;padding:0 .24in;gap:.2in;border-left:.1in solid var(--orange)"><div class="cond" style="font-size:36pt;color:var(--orange);white-space:nowrap">No. 6</div><div style="font-size:8.2pt;line-height:10.4pt">${sq(season.class.ranking)}.</div></div>`;
  return page(43, inner);
}
export function class2() {
  const cnt = {}; season.class.signees.forEach(([n, p]) => cnt[p] = (cnt[p] || 0) + 1); const mx = Math.max(...Object.values(cnt));
  const posBars = ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'DB', 'K', 'LS'].map(p => `<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:.04in"><div class="cond" style="font-size:20pt;line-height:.9">${cnt[p] || 0}</div><div style="width:100%;height:${((cnt[p] || 0) / mx * 1.0).toFixed(2)}in;background:${p === 'OL' || p === 'WR' ? 'var(--orange)' : 'rgba(255,255,255,.85)'}"></div><div class="lab" style="font-size:6.6pt">${p}</div></div>`).join('');
  const bg = `${scales}<div style="position:absolute;inset:0;background:linear-gradient(150deg,rgba(0,15,70,.35),rgba(0,10,50,.9))"></div>`;
  const q = '"Great day today. It\'s the culmination of a lot of work from a lot of people."';
  const inner = `${rh(44, 'The 2027 class', true)}
    <div style="position:absolute;left:.46in;right:.46in;top:.7in;z-index:5;color:#fff"><div class="tag">Five stars</div><div class="cond" style="font-size:96pt;line-height:.8;margin-top:.1in">Two <span class="orange">stars</span><br>on day one</div></div>
    <div style="position:absolute;left:.46in;right:.46in;top:3.7in;z-index:5;display:grid;grid-template-columns:1fr 1fr;gap:.24in;color:#fff">
      <div style="background:rgba(0,10,50,.8);border-top:.06in solid var(--orange);padding:.18in"><div class="cond" style="font-size:84pt;line-height:.85;color:var(--orange)">OL</div><div class="disp" style="font-size:27pt;line-height:1;margin-top:.04in">Maxwell Hiller</div><div style="font-size:11pt;line-height:14pt;margin-top:.1in;color:#dbe1ff">6-foot-6, 309 pounds. Ranked the No. 1 offensive lineman in the 2027 recruiting class.</div></div>
      <div style="background:rgba(0,10,50,.8);border-top:.06in solid var(--orange);padding:.18in"><div class="cond" style="font-size:84pt;line-height:.85;color:var(--orange)">WR</div><div class="disp" style="font-size:27pt;line-height:1;margin-top:.04in">Easton Royal</div><div style="font-size:11pt;line-height:14pt;margin-top:.1in;color:#dbe1ff">5-foot-11, 209 pounds. Ranked No. 1 nationally among receiving prospects and No. 10 overall by 247Sports. A one-time Texas commit.</div></div></div>
    <div style="position:absolute;left:.46in;right:.46in;top:6.35in;height:1.9in;z-index:5;color:#fff"><div class="lab" style="color:var(--orange);margin-bottom:.08in">Signees by position, first day</div><div style="display:flex;align-items:flex-end;gap:.1in;height:1.5in">${posBars}</div></div>
    <div style="position:absolute;left:.46in;right:.46in;bottom:.7in;z-index:5;color:#fff"><div class="pq" style="font-size:26pt;line-height:1.05">${sq(q).replace(/^“/, '')}</div><div class="lab" style="margin-top:.1in;color:var(--orange)">Jon Sumrall, Dec. 2, FloridaGators.com</div></div>`;
  return page(44, inner, bg);
}

// ---------------- p45 what's next ----------------
export function whatsNext() {
  const cards = [
    ['Dec. 31', `${B.name} vs. ${B.opp}`, `${B.time}, ${B.tv}, ${B.venue} in ${B.city}. Florida is ${B.flRecord}; Nebraska is ${B.oppRecord}.`],
    ['Done', '27 signees', 'The Early Signing Period opened Dec. 2 with 27 additions, including two five-stars: Maxwell Hiller and Easton Royal.'],
    ['Now', 'Baugh and the offense', 'Jadan Baugh finished with 1,057 yards and 17 touchdowns, and Aaron Philo with 1,854 passing yards.'],
    ['Daily', 'GatorBait Media', 'Game stories, columns and video at gatorbaitmedia.com.'],
  ];
  const bg = `${img('VAN-35', 'object-position:50% 35%')}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,15,70,0),rgba(0,12,60,.15) 40%,rgba(0,12,60,.92) 68%)"></div>`;
  const inner = `${rh(45, 'What\'s next', true)}
    <div style="position:absolute;left:.46in;right:.46in;top:.7in;z-index:5;color:#fff"><div class="tag">After Year One</div><div class="cond" style="font-size:102pt;line-height:.78;margin-top:.1in">What's<br><span class="orange">next</span></div></div>
    <div style="position:absolute;left:.46in;right:.46in;bottom:.62in;z-index:5;display:grid;grid-template-columns:1fr 1fr;gap:.14in;color:#fff">${cards.map(c => `<div style="background:rgba(0,10,50,.84);border-top:.06in solid var(--orange);padding:.14in .16in"><div class="cond" style="font-size:32pt;color:var(--orange);line-height:.85">${c[0]}</div><div class="disp it" style="font-size:17pt;line-height:1.02;margin:.05in 0;font-weight:900">${sq(c[1])}</div><div style="font-size:9.6pt;line-height:12.2pt;color:#dbe1ff">${sq(c[2])}</div></div>`).join('')}</div>
    <div class="credit" style="position:absolute;right:.27in;top:4.6in;writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;z-index:6">${credit('VAN-35')}</div>`;
  return page(45, inner, bg);
}

// ---------------- p46 watch ----------------
export function watch() {
  const inner = `${rh(46, 'Watch')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--blue)"></div>
    <div style="position:absolute;left:.42in;right:.42in;top:.55in"><div class="tag">Shows &amp; video</div><div class="cond" style="font-size:84pt;line-height:.8;margin-top:.1in;color:var(--blue)">Keep <span class="orange">watching</span></div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:2.3in;height:3.75in;background-color:var(--navy);color:#fff;display:grid;grid-template-columns:1fr 2.1in;gap:.3in;padding:.28in;border-left:.1in solid var(--orange)" class="scales">
      <div><div class="lab" style="color:var(--orange)">YouTube &middot; ${esc(config.buddyShow.when)}</div><div class="cond" style="font-size:58pt;line-height:.82;margin:.08in 0">The Buddy<br>Martin Show</div><p style="font-size:11pt;line-height:14pt;color:#e8ebff;max-width:3.6in">Buddy Martin on the Gators, Monday through Thursday at 9 p.m. ET. Find it on YouTube at @TheBuddyMartinShow.</p></div>
      <div style="align-self:end">${qr(2.1, 'https://www.gatorbaitmedia.com/the-buddy-martin-show')}<div class="lab" style="text-align:center;margin-top:.06in">Scan to watch</div></div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:6.25in;bottom:.7in;display:grid;grid-template-columns:1fr 1fr;gap:.22in">
      <div style="border-top:.05in solid var(--orange);padding-top:.12in;display:flex;flex-direction:column;gap:.08in"><div style="position:relative;height:1.3in;margin:-.0in 0 .02in"><div style="position:absolute;inset:0">${img('FAU-26', 'object-position:50% 40%')}</div></div><div class="lab blue">Recruiting</div><div class="disp" style="font-size:28pt;line-height:.95">Follow the next class</div><p style="font-size:9pt;line-height:12pt">Commits, offers and the portal, tracked on GatorBait's recruiting page. Scan to open it.</p><div style="margin-top:auto;align-self:flex-start;border:.02in solid var(--ink)">${qr(1.3, config.recruitingUrl)}</div></div>
      <div style="border-top:.05in solid var(--blue);padding-top:.12in;display:flex;flex-direction:column;gap:.08in"><div style="position:relative;height:1.3in;margin:0 0 .02in"><div style="position:absolute;inset:0">${img('UGA-47', 'object-position:50% 35%')}</div></div><div class="lab blue">The Gator Lowdown</div><div class="disp" style="font-size:28pt;line-height:.95">Loren Meadows<br>on the Gators</div><p style="font-size:9pt;line-height:12pt">Loren Meadows, GatorBait's football analyst, hosts The Gator Lowdown. Find the latest episode at gatorbaitmedia.com.</p>
        <div style="margin-top:auto;background:var(--orange);color:#fff;padding:.12in .14in"><div class="cond" style="font-size:24pt;line-height:.9">${esc(config.joinLine)}</div><div class="lab" style="margin-top:.03in">gatorbaitmedia.com</div></div></div></div>`;
  return page(46, inner);
}

// ---------------- p47 team page ----------------
export function team() {
  const w = [['Franz Beard', 'Columnist', 'The Hire; Putting things in perspective; It was a good day for an exorcism in Austin'], ['Buddy Martin', 'Columnist', 'Campbell, with Brenden Martin and the GatorBait staff'], ['Brenden Martin', 'Owner', 'Auburn, Missouri, South Carolina, Vanderbilt, Florida State'], ['Carlton Reese', 'Writer', 'Ole Miss'], ['Loren Meadows', 'Football analyst', 'Kentucky'], ['GatorBait Staff', 'Desk', 'Georgia, Oklahoma']];
  const inner = `${rh(47, 'The team')}
    <div style="position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;height:.245in;background:var(--orange)"></div>
    <div style="position:absolute;left:.42in;right:.42in;top:.55in"><div class="mark" style="font-size:64pt;color:var(--blue)">Gator<i style="width:.3in;height:.085in"></i><b>Bait</b></div><div class="lab" style="margin-top:.04in">Year One &middot; ${esc(config.issueLabel)} &middot; GatorBaitMedia.com</div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:2.1in;height:2.2in;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);gap:.06in .3in">${w.map(r => `<div style="border-top:.012in solid var(--ink);padding:.07in 0"><div class="disp" style="font-size:16pt;line-height:1">${esc(r[0])}</div><div class="lab" style="color:var(--orange);margin:.02in 0">${esc(r[1])}</div><div style="font-size:8.2pt;line-height:10pt;color:var(--grey);font-style:italic">${sq(r[2])}</div></div>`).join('')}</div>
    <div style="position:absolute;left:.42in;right:.42in;top:4.3in;height:2.1in;overflow:hidden">${img('FSU-24', 'object-position:50% 55%;position:absolute;inset:0')}<div class="credit" style="position:absolute;right:.08in;bottom:.05in;color:#fff;text-shadow:0 0 .05in #000">${credit('FSU-24')}</div></div>
    <div style="position:absolute;left:.42in;right:.42in;top:6.6in;bottom:.7in;display:grid;grid-template-columns:1.3fr 1fr;gap:.3in">
      <div class="txt" style="font-size:10.2pt;line-height:13.2pt"><p class="sub">Photography</p><p style="text-indent:0">Photos by Chris Spears, GatorBait Media, unless credited. Photos credited "Florida Gators / floridagators.com" are courtesy UAA (University Athletic Association): Hannah White (Texas), Ethan Caruso and Audrey Djuricich (Campbell), Emma Brugna, Cassie Baker and Victoria Riccobono (Oklahoma).</p>
        <p class="sub">Words and numbers</p><p style="text-indent:0">Every story is a GatorBait Media post, set in the writer's own words and cut by whole paragraphs. Scores, records and season statistics are from ESPN and FloridaGators.com, read Dec. 10, 2026. The Class of 2027 list is from FloridaGators.com.</p>
        <p class="sub">Print</p><p style="text-indent:0">Typefaces: Barlow, Barlow Semi Condensed and Barlow Condensed, SIL Open Font License. Not affiliated with or endorsed by the University of Florida or the University Athletic Association.</p></div>
      <div style="background:var(--navy);color:#fff;padding:.2in;display:flex;flex-direction:column;gap:.1in;border-top:.06in solid var(--orange)"><div class="cond" style="font-size:36pt;line-height:.85;color:var(--orange)">${esc(config.joinLine)}</div>${qr(1.25)}<div class="lab" style="color:#fff">Scan to join</div><div style="font-size:7.4pt;color:#cfd6ff;margin-top:auto">gatorbaitmedia.com</div></div></div>`;
  return page(47, inner);
}

// ---------------- p48 back cover ----------------
export function backCover() {
  const bg = `${img('FSU-43', 'object-position:50% 55%;filter:brightness(.6)')}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,18,79,.92),rgba(0,33,165,.5) 42%,rgba(0,10,40,.95))"></div>`;
  const inner = `<div style="position:absolute;left:.46in;right:.46in;top:.6in;z-index:5;color:#fff"><div class="mark" style="font-size:44pt;color:#fff">Gator<i style="width:.26in;height:.07in"></i><b>Bait</b></div></div>
    <div style="position:absolute;left:.46in;right:.46in;top:2.2in;z-index:5;color:#fff"><div class="cond" style="font-size:96pt;line-height:.78">Year two<br><span class="orange">starts here.</span></div></div>
    <div style="position:absolute;left:.46in;right:.46in;top:5.45in;z-index:5;display:grid;grid-template-columns:1fr 1fr;gap:.24in;color:#fff">
      <div style="background:rgba(0,10,50,.82);border-top:.06in solid var(--orange);padding:.16in"><div class="cond" style="font-size:28pt;line-height:.88">${esc(config.joinLine)}</div><div style="margin-top:.1in;width:1.7in">${qr(1.7)}</div><div class="lab" style="margin-top:.05in">Scan to join</div></div>
      <div style="background:rgba(0,10,50,.82);border-top:.06in solid #fff;padding:.16in"><div class="cond" style="font-size:28pt;line-height:.88">Recruiting</div><div style="margin-top:.1in;width:1.7in">${qr(1.7, config.recruitingUrl)}</div><div class="lab" style="margin-top:.05in">Follow the class</div></div></div>
    <div style="position:absolute;left:.46in;bottom:.62in;z-index:5;color:#fff;width:4.7in"><div class="lab" style="color:var(--orange)">The Buddy Martin Show</div><div style="font-size:9pt;line-height:12pt;margin-top:.04in">YouTube @TheBuddyMartinShow, Monday through Thursday, 9 p.m. ET. Game stories, columns and video at gatorbaitmedia.com.</div></div>
    <div style="position:absolute;right:0;bottom:0;width:2.2in;height:1.35in;z-index:4;background:rgba(0,10,40,.0)" data-barcode-clear></div>`;
  return page(48, inner, bg);
}
