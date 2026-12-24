// Builds the printable 2027 Florida football schedule.
// Run: NODE_PATH=/opt/node-tools/node_modules node deploy/schedule-2027-pdf/build.cjs
// Writes index.html, florida-gators-2027-football-schedule.pdf and share.png next to this file.
// Facts: every row is from FloridaGators.com (see SOURCES.md). Do not edit a row without re-reading the source.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const OUT = __dirname;
const REPO = path.resolve(OUT, '..', '..');
const AS_OF = 'Dec. 24, 2026';
const TITLE = '2027 Florida Gators Football Schedule';
const PDF_NAME = 'florida-gators-2027-football-schedule.pdf';

// site: H home, A away, N neutral, O open Saturday (derived from the gap between listed dates).
const GAMES = [
  { date: 'Aug. 28', opp: 'South Alabama', site: 'H', city: 'Gainesville, Fla.', sec: false },
  { date: 'Sept. 4', opp: 'Texas A&M', site: 'H', city: 'Gainesville, Fla.', sec: true },
  { date: 'Sept. 11', opp: 'Charleston Southern', site: 'H', city: 'Gainesville, Fla.', sec: false },
  { date: 'Sept. 18', opp: 'Mississippi State', site: 'A', city: 'Starkville, Miss.', sec: true },
  { date: 'Sept. 25', site: 'O' },
  { date: 'Oct. 2', opp: 'LSU', site: 'H', city: 'Gainesville, Fla.', sec: true },
  { date: 'Oct. 9', opp: 'Tennessee', site: 'A', city: 'Knoxville, Tenn.', sec: true },
  { date: 'Oct. 16', opp: 'Kentucky', site: 'H', city: 'Gainesville, Fla.', sec: true },
  { date: 'Oct. 23', site: 'O' },
  { date: 'Oct. 30', opp: 'Georgia', site: 'N', city: 'Tampa, Fla.', venue: 'Raymond James Stadium', sec: true },
  { date: 'Nov. 6', opp: 'South Carolina', site: 'A', city: 'Columbia, S.C.', sec: true },
  { date: 'Nov. 13', opp: 'Arkansas', site: 'H', city: 'Gainesville, Fla.', sec: true },
  { date: 'Nov. 20', opp: 'Alabama', site: 'A', city: 'Tuscaloosa, Ala.', sec: true },
  { date: 'Nov. 27', opp: 'Florida State', site: 'H', city: 'Gainesville, Fla.', sec: false },
];
const TIME_TV = 'TBA';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const b64 = (rel) => fs.readFileSync(path.join(REPO, rel)).toString('base64');
const face = (family, weight, rel, fmt) =>
  `@font-face{font-family:"${family}";font-weight:${weight};font-style:normal;` +
  `src:url(data:font/${fmt};base64,${b64(rel)}) format("${fmt === 'ttf' ? 'truetype' : fmt}");}`;

const FONTS = [
  face('Barlow', 400, 'assets/weather/Barlow-400.woff2', 'woff2'),
  face('Barlow', 500, 'assets/weather/Barlow-500.woff2', 'woff2'),
  face('Barlow', 700, 'assets/weather/Barlow-700.woff2', 'woff2'),
  face('Barlow', 800, 'assets/weather/Barlow-800.woff2', 'woff2'),
  face('Barlow Condensed', 700, 'sports-live/gameday/fonts/BarlowCondensed-700.ttf', 'ttf'),
  face('Barlow Condensed', 800, 'sports-live/gameday/fonts/BarlowCondensed-800.ttf', 'ttf'),
].join('\n');

const LABEL = { H: 'Home', A: 'Away', N: 'Neutral' };
const prefix = (g) => (g.site === 'A' ? 'at ' : g.site === 'N' ? 'vs. ' : '');

function pageHtml() {
  const rows = GAMES.map((g) => {
    if (g.site === 'O') {
      return `<tr class="open"><td class="date">${esc(g.date)}</td><td colspan="3">Open date</td></tr>`;
    }
    const venue = g.venue ? `<span class="venue">${esc(g.venue)}</span>` : '';
    return `<tr class="s-${g.site}">
<td class="date">${esc(g.date)}</td>
<td class="opp"><span class="pre">${prefix(g)}</span>${esc(g.opp)}${g.sec ? '<span class="sec">*</span>' : ''}</td>
<td class="site"><span class="tag t-${g.site}">${LABEL[g.site]}</span><span class="city">${esc(g.city)}${venue}</span></td>
<td class="tv">${TIME_TV}</td>
</tr>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE} (Printable PDF) | GatorBait Media</title>
<meta name="description" content="Printable 2027 Florida Gators football schedule: all 12 dates, opponents and sites on one page. Kickoff times and TV are TBA. From GatorBait Media.">
<style>
${FONTS}
@page{size:8.5in 11in;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff}
body{font-family:"Barlow",sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.sheet{width:8.5in;height:11in;margin:0 auto;padding:0.5in 0.6in 0.45in;display:flex;flex-direction:column;overflow:hidden}
.bar{height:0.09in;background:#FA4616}
.mast{display:flex;justify-content:space-between;align-items:baseline;padding:0.11in 0 0.08in;border-bottom:3px double #0021A5;
  font-family:"Barlow Condensed",sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:0.14em;font-size:11.5pt;color:#0021A5}
.mast span:last-child{color:#111;letter-spacing:0.1em;font-size:10pt}
h1{font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:57pt;line-height:0.94;margin:0.2in 0 0;color:#0021A5;letter-spacing:-0.005em}
h1 em{font-style:normal;color:#FA4616}
.deck{font-size:12.5pt;font-weight:500;line-height:1.35;margin:0.13in 0 0.2in;max-width:6.6in}
table{width:100%;border-collapse:collapse;table-layout:fixed}
col.c1{width:1.25in}col.c3{width:2.55in}col.c4{width:1in}
thead th{background:#0021A5;color:#fff;font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:11.5pt;
  text-transform:uppercase;letter-spacing:0.1em;text-align:left;padding:0.07in 0.12in}
tbody td{padding:0 0.12in;height:0.415in;border-bottom:1px solid #9aa0ad;vertical-align:middle}
tbody tr.s-H td{background:#EEF1FA}
td.date{font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:17pt;color:#0021A5;white-space:nowrap}
td.opp{font-weight:700;font-size:14.5pt}
td.opp .pre{font-weight:400;font-size:12pt}
td.opp .sec{color:#FA4616;font-weight:800;margin-left:0.03in}
td.site{font-size:11pt;font-weight:500;white-space:nowrap}
.tag{display:inline-block;width:0.66in;text-align:center;font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:9.5pt;
  text-transform:uppercase;letter-spacing:0.08em;padding:0.02in 0;margin-right:0.1in;border:1.5px solid #0021A5;vertical-align:middle}
.t-H{background:#0021A5;color:#fff}
.t-A{background:#fff;color:#0021A5}
.t-N{background:#fff;color:#111;border-color:#FA4616;border-style:dashed}
.city{display:inline-block;vertical-align:middle;line-height:1.15}
.venue{display:block;font-size:8.5pt;font-weight:400}
td.tv{font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:12.5pt;letter-spacing:0.06em}
tr.open td{height:0.25in;font-size:10pt;font-style:italic;font-weight:400;color:#444}
tr.open td.date{font-size:12pt;font-weight:700;font-style:normal;color:#444}
.key{margin-top:0.13in;font-size:9.5pt;line-height:1.5;color:#222}
.key b{color:#FA4616;font-weight:800}
.foot{margin-top:auto;border-top:3px double #0021A5;padding-top:0.1in;display:flex;justify-content:space-between;align-items:flex-end;gap:0.3in}
.site-name{font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:24pt;color:#0021A5;line-height:1}
.fine{font-size:8.8pt;line-height:1.4;text-align:right;color:#222}
@media screen{body{background:#e9e9e9}.sheet{background:#fff;box-shadow:0 0 0 1px #ccc;margin:16px auto;transform-origin:top center}
  @media (max-width:840px){.sheet{zoom:calc(100vw / 840px)}}}
</style>
</head>
<body>
<main class="sheet">
<div class="bar"></div>
<div class="mast"><span>GatorBait Media</span><span>Printable schedule</span></div>
<h1><em>2027</em> Florida Gators<br>Football Schedule</h1>
<p class="deck">Twelve regular-season games, seven of them in Gainesville. Florida and Georgia play in Tampa on Oct. 30.</p>
<table>
<colgroup><col class="c1"><col><col class="c3"><col class="c4"></colgroup>
<thead><tr><th scope="col">Date</th><th scope="col">Opponent</th><th scope="col">Site</th><th scope="col">Time / TV</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
<p class="key"><b>*</b> Southeastern Conference game. All games are on Saturdays. Home games are at Ben Hill Griffin Stadium.
Kickoff times and television have not been announced (TBA).</p>
<footer class="foot">
<div class="site-name">GatorBaitMedia.com</div>
<div class="fine">Schedule as of ${AS_OF}. Times and TV subject to change.<br>Source: FloridaGators.com</div>
</footer>
</main>
</body>
</html>
`;
}

function shareHtml() {
  const games = GAMES.filter((g) => g.site !== 'O');
  const col = (list) => list.map((g) => `<div class="r s-${g.site}">
<span class="d">${esc(g.date)}</span>
<span class="o"><i>${prefix(g)}</i>${esc(g.opp)}</span>
<span class="t t-${g.site}">${g.site === 'N' ? 'Tampa' : LABEL[g.site]}</span>
</div>`).join('\n');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
${FONTS}
*{box-sizing:border-box}html,body{margin:0}
body{width:1200px;height:630px;display:flex;font-family:"Barlow",sans-serif;background:#fff;color:#111;overflow:hidden}
.l{width:372px;background:#0021A5;color:#fff;padding:44px 34px 34px 40px;display:flex;flex-direction:column;border-left:14px solid #FA4616}
.k{font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:21px;letter-spacing:.16em;text-transform:uppercase}
h1{font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:76px;line-height:.92;margin:22px 0 0}
h1 em{font-style:normal;color:#FA4616;display:block;font-size:112px;line-height:.9}
.p{margin-top:20px;font-size:21px;font-weight:500;line-height:1.3}
.u{margin-top:auto;font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:34px}
.rt{flex:1;padding:30px 34px 20px 34px;display:flex;flex-direction:column}
.g{display:grid;grid-template-columns:1fr 1fr;column-gap:30px;flex:1}
.c{display:flex;flex-direction:column}
.r{flex:1;display:flex;align-items:center;gap:12px;border-bottom:1.5px solid #b9bfcc;padding:0 8px}
.r.s-H{background:#EEF1FA}
.d{width:92px;font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:30px;color:#0021A5;white-space:nowrap}
.o{flex:1;font-weight:700;font-size:23px;line-height:1.05}
.o i{font-style:normal;font-weight:400;font-size:19px}
.t{width:66px;text-align:center;font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:16px;letter-spacing:.08em;
  text-transform:uppercase;border:2px solid #0021A5;padding:2px 0;color:#0021A5;background:#fff}
.t-H{background:#0021A5;color:#fff}.t-N{border-color:#FA4616;border-style:dashed;color:#111}
.f{margin-top:12px;font-size:16px;color:#222}
</style></head><body>
<div class="l"><div class="k">GatorBait Media</div>
<h1><em>2027</em>Florida Gators Football Schedule</h1>
<div class="p">Printable one-page PDF. Times and TV: TBA.</div>
<div class="u">GatorBaitMedia.com</div></div>
<div class="rt"><div class="g"><div class="c">${col(games.slice(0, 6))}</div><div class="c">${col(games.slice(6))}</div></div>
<div class="f">Schedule as of ${AS_OF}. Times and TV subject to change. Source: FloridaGators.com</div></div>
</body></html>`;
}

(async () => {
  const html = pageHtml();
  fs.writeFileSync(path.join(OUT, 'index.html'), html);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(OUT, 'index.html'));
  await page.evaluate(() => document.fonts.ready);
  const fit = await page.evaluate(() => {
    const s = document.querySelector('.sheet');
    const fonts = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family + ' ' + f.weight);
    return { scrollH: s.scrollHeight, clientH: s.clientHeight, scrollW: s.scrollWidth, clientW: s.clientWidth,
      rows: document.querySelectorAll('tbody tr').length, fonts };
  });
  console.log(JSON.stringify(fit));
  if (fit.scrollH > fit.clientH || fit.scrollW > fit.clientW) throw new Error('content overflows the sheet');
  await page.pdf({ path: path.join(OUT, PDF_NAME), width: '8.5in', height: '11in', printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' }, tagged: true });
  const sp = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await sp.setContent(shareHtml());
  await sp.evaluate(() => document.fonts.ready);
  const over = await sp.evaluate(() => [...document.querySelectorAll('.o')].some((e) => e.scrollWidth > e.clientWidth) ||
    document.body.scrollHeight > 630);
  if (over) throw new Error('share image overflows');
  await sp.screenshot({ path: path.join(OUT, 'share.png') });
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
