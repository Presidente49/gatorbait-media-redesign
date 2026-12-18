import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { isKeptUrl, scanText, run, MARK } from './check-no-outbound-links.mjs';

test('keep list: ours and the business', () => {
  for (const u of ['/roster', '#top', 'https://www.gatorbaitmedia.com/post/x', 'mailto:info@gatorbaitmedia.com',
    'https://www.youtube.com/@TheBuddyMartinShow', 'https://www.facebook.com/gatorbaitmedia', 'https://x.com/intent/post?text=hi',
    'https://www.facebook.com/sharer/sharer.php?u=1', 'https://venmo.com/u/BuddyShow', 'https://gatorbait2026.itemorder.com/',
    'https://podcasts.apple.com/us/podcast/the-buddy-martin-show/id1321645302']) assert.equal(isKeptUrl(u), true, u);
});

test('outside sites are not kept', () => {
  for (const u of ['https://www.espn.com/college-football/game/_/gameId/1', 'https://floridagators.com/sports/football/roster',
    'https://www.si.com/x', 'https://247sports.com/x', 'https://www.on3.com/x', 'https://sports.yahoo.com/x',
    'https://www.facebook.com/espn', 'https://www.instagram.com/hannahmorganphoto/', 'https://kenpom.com/', 'https://t.co/abc',
    '//www.espn.com/x']) assert.equal(isKeptUrl(u), false, u);
});

test('R1 flags an outside link in markup or code, ignores data fetches and our own links', () => {
  const bad = scanText(`x='<a href="https://www.espn.com/g">Box</a>'; a.href='https://floridagators.com/r'; window.open('https://www.si.com/a')`, 'a.js');
  assert.equal(bad.filter((f) => f.rule === 'R1').length, 3);
  const ok = scanText(`fetch('https://site.web.api.espn.com/apis/x'); img.src='https://a.espncdn.com/i.png'; x='<a href="/roster">Roster</a><a href="https://www.youtube.com/@TheBuddyMartinShow">YT</a>'`, 'a.js');
  assert.deepEqual(ok, []);
});

test('R2 wants the backstop when a bundle renders anchors and holds outside URLs', () => {
  const src = `var d={"url":"https://floridagators.com/p"}; el.innerHTML='<a href="'+esc(d.url)+'">x</a>';`;
  assert.equal(scanText(src, 'roster-widget.js').some((f) => f.rule === 'R2'), true);
  assert.equal(scanText(src + MARK, 'roster-widget.js').length, 0);
  assert.equal(scanText('var s="https://www.espn.com/x"; el.innerHTML="<a href=\'"+s+"\'>x</a>";', 'magazine-x.js').some((f) => f.rule === 'R2'), false);
});

test('R3 flags a source-link helper that lets floridagators.com through', () => {
  assert.equal(scanText(`function safeUrl(u) { return /^https:\\/\\/(floridagators\\.com)\\//.test(u) ? u : ''; }`, 'a.js').some((f) => f.rule === 'R3'), true);
  assert.equal(scanText(`function safeUrl(u) { return /^https:\\/\\/(?:www\\.)?gatorbaitmedia\\.com\\//.test(u) ? u : ''; }`, 'a.js').length, 0);
});

test('live export mode scans enabled embeds only', () => {
  const f = path.join(os.tmpdir(), 'embeds-' + process.pid + '.json');
  fs.writeFileSync(f, JSON.stringify([
    { id: 'aaaaaaaa-1', name: 'on', enabled: true, html: '<a href="https://www.espn.com/x">x</a>' },
    { id: 'bbbbbbbb-2', name: 'off', enabled: false, html: '<a href="https://www.espn.com/x">x</a>' },
    { id: 'cccccccc-3', name: 'ours', enabled: true, html: '<a href="/roster">x</a>' }]));
  const r = run(['--embeds-json', f]);
  assert.equal(r.findings.length, 1);
  assert.match(r.findings[0].file, /aaaaaaaa/);
  fs.unlinkSync(f);
});

test('this repository passes', () => {
  const r = run([]);
  assert.deepEqual(r.findings, []);
  assert.ok(r.scanned > 20);
});
