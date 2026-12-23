#!/usr/bin/env node
// Official FloridaGators.com women's basketball statistics -> sports-live/hub-data/womens-basketball-uf-stats.json
//   node tools/sport-hub/fetch-uf-wbb-stats.mjs            download UF's cume.pdf (plain curl) and parse it
//   node tools/sport-hub/fetch-uf-wbb-stats.mjs file.txt   parse an existing `pdftotext -layout` dump instead
// The women's basketball hub re-reads the JSON from GitHub Pages on every load. A sheet that does not add up is refused and the
// last good file stays. The file is only rewritten when a number changed.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const PDF = 'https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/gatorzone.com/stats/basketball-women/2026/pdf/cume.pdf';
const OUT = 'sports-live/hub-data/womens-basketball-uf-stats.json', PAGE = 'https://floridagators.com/sports/womens-basketball/stats';
const KEYS = ['pts', 'fgm', 'fga', 'tpm', 'tpa', 'ftm', 'fta', 'off', 'def', 'reb', 'pf', 'ast', 'to', 'stl', 'blk'];

export function parse(txt) {
  const need = (ok, why) => { if (!ok) throw new Error('refused: ' + why); };
  const rec = txt.match(/Overall Record:\s*(\d+)-(\d+)/), asOf = (txt.match(/\(as of ([^)]+)\)/) || [])[1];
  need(rec && asOf, 'no record or date');
  const two = (s) => s.split('-').map(Number);
  // columns after minutes: AVG FG-FGA FG% 3FG-FGA 3FG% FT-FTA FT% OFF DEF TOT AVG PF DQ A TO BLK STL PTS AVG
  const cols = (min, c) => {
    need(c.length === 19, 'row has ' + c.length + ' columns');
    const [fgm, fga] = two(c[1]), [tpm, tpa] = two(c[3]), [ftm, fta] = two(c[5]);
    const r = { min: +min, pts: +c[17], fgm, fga, tpm, tpa, ftm, fta, off: +c[7], def: +c[8], reb: +c[9], pf: +c[11], ast: +c[13], to: +c[14], stl: +c[16], blk: +c[15] };
    need(Object.values(r).every(Number.isInteger), 'a number did not parse');
    return r;
  };
  const pl = {}; let tm, op, gp;
  for (const l of txt.split(/\r?\n/)) {
    let m = l.match(/^(\d\d?)\s+(\S.*?, \S.*?)\s{2,}(\d+)-(\d+)\s+(\d+)\s+(\S.*)$/);
    if (m && !tm) {
      const i = m[2].indexOf(', '), name = m[2].slice(i + 2).trim() + ' ' + m[2].slice(0, i).trim();
      need(!pl[name], 'player listed twice: ' + name);
      pl[name] = { name, no: m[1] === '00' ? '0' : String(+m[1]), gp: +m[3], gs: +m[4], ...cols(m[5], m[6].trim().split(/\s+/)) };
      const p = pl[name]; need(p.pts === 2 * p.fgm + p.tpm + p.ftm && p.reb === p.off + p.def, 'line does not add up: ' + name);
      continue;
    }
    m = l.match(/^(Total|Opponents)\s+(\d+)\s+(\d+)\s+(\S.*)$/);
    if (m && !(m[1] === 'Total' ? tm : op)) { const c = cols(m[3], m[4].trim().split(/\s+/)); delete c.min; if (m[1] === 'Total') { tm = c; gp = +m[2]; } else op = c; }
  }
  need(tm && op && gp, 'no totals');
  const P = Object.values(pl); need(P.length >= 8, 'only ' + P.length + ' players');
  // team rebounds, turnovers and technical fouls are charged to the team, so only those may exceed the players' sum
  for (const k of KEYS) { const s = P.reduce((a, p) => a + p[k], 0); need(['off', 'def', 'reb', 'to', 'pf'].includes(k) ? s <= tm[k] : s === tm[k], `players' ${k} ${s} vs team ${tm[k]}`); }
  const small = { FLA: 'Fla.', ST: 'St.', SO: 'So.', FL: 'FL', UCF: 'UCF', LSU: 'LSU' };
  const nice = (s) => s.replace(/[A-Za-z&]+/g, (w) => small[w.toUpperCase()] ? small[w.toUpperCase()].replace(/\.$/, '') : /&|^(A|M)$/.test(w) ? w : w[0].toUpperCase() + w.slice(1).toLowerCase());
  const games = [];
  for (const m of txt.matchAll(/(\d\d)\/(\d\d)\/(\d\d)\s+(\S.*?)\s{2,}([WL])\s+(\d+)-(\d+)/g)) {
    const raw = m[4].replace(/^\*\s*|\s*\*$/g, ''), away = /^at /.test(raw), neutral = /^vs /.test(raw), date = `20${m[3]}-${m[1]}-${m[2]}`;
    need((+m[6] > +m[7]) === (m[5] === 'W'), 'result and score disagree on ' + date);
    games.push({ id: 'uf-' + date, date: date + 'T17:00Z', opp: away || neutral ? raw.slice(3) : nice(raw), home: away ? 'away' : neutral ? 'neutral' : 'home', fl: +m[6], op: +m[7] });
  }
  const w = games.filter((g) => g.fl > g.op).length;
  need(games.length === gp && w === +rec[1] && gp - w === +rec[2], `games ${games.length}/${gp}, record ${w}-${games.length - w} vs ${rec[0]}`);
  need(games.reduce((a, g) => a + g.fl, 0) === tm.pts && games.reduce((a, g) => a + g.op, 0) === op.pts, 'game scores do not add up to the totals');
  return { asOf, ids: games.map((g) => g.id), games, tm, op, pl };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  let txt;
  if (process.argv[2]) txt = fs.readFileSync(process.argv[2], 'utf8');
  else { const f = (process.env.RUNNER_TEMP || '/tmp') + '/wbb-cume.pdf'; execFileSync('curl', ['-sS', '--fail', '-m', '60', '-o', f, PDF]); txt = execFileSync('pdftotext', ['-layout', f, '-']).toString(); }
  const b = parse(txt), old = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  // keep the hub's player keys when we know the player
  const key = Object.fromEntries(Object.entries(old.bb.pl).map(([k, p]) => [p.name, k]));
  b.pl = Object.fromEntries(Object.entries(b.pl).map(([n, p]) => [key[n] || n, p]));
  const facts = (x) => JSON.stringify([x.games.map((g) => [g.fl, g.op]), x.tm, x.op, Object.values(x.pl).map((p) => [p.name, p.gp, p.pts, p.reb]).sort()]);
  if (b.games.length < old.bb.games.length) throw new Error('refused: fewer games than the file we already have');
  if (facts(b) === facts(old.bb)) { console.log('no change', b.games.length, 'games'); process.exit(0); }
  const now = new Date(), AP = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  const [y, mo, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now).split('-').map(Number), label = `${AP[mo - 1]} ${d}, ${y}`, updated = now.toISOString();
  const meta = { source: 'FloridaGators.com', sourceUrl: PAGE, updated, updatedLabel: label };
  fs.writeFileSync(OUT, JSON.stringify({ sport: 'womens-basketball', ...meta, asOf: b.asOf, note: 'Written by tools/sport-hub/fetch-uf-wbb-stats.mjs from the official cumulative PDF. Do not edit by hand.', bb: { ...meta, ...b } }, null, 1) + '\n');
  console.log('wrote', b.games.length, 'games as of', b.asOf);
}
