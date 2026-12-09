import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildGrounding, CACHE_TTL_MS, GroundingLoader, dataUrl, type RecruitsFile } from '../src/grounding.ts';
import { parseFeed, recruitingStories } from '../src/rss.ts';
import { FEED, NOW, SHA, mockFetch, recruitsFixture } from './helpers.ts';

const cfg = { repo: 'Presidente49/gatorbait-media-redesign', sha: SHA, rssUrl: 'https://www.gatorbaitmedia.com/blog-feed.xml' };

test('data URLs are pinned to the commit SHA on jsDelivr', () => {
  assert.equal(dataUrl(cfg, 'recruiting/recruits.json'), `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@${SHA}/recruiting/recruits.json`);
});

test('grounding carries rows, rankings with service and read date, and a source id on every line', () => {
  const g = buildGrounding(recruitsFixture(), null, recruitingStories(parseFeed(FEED)));
  assert.match(g.text, /TRACKER DATA \(GatorBait Recruiting Desk, as of 2026-11-29\)/);
  assert.match(g.text, /247Sports Composite, class of 2027: Florida No\. 5 \(read 2026-11-29\)\..*\[S\d+\]/);
  assert.match(g.text, /Maxwell Hiller \| OT \| class of 2027 \| Verbally committed to Florida \(a verbal commitment is not binding; not signed\)/);
  assert.match(g.text, /247Sports \(read 2026-11-29\): rating 98, No\. 3 nationally, No\. 1 at OT, No\. 1 in his state \[S\d+\]/);
  assert.match(g.text, /No player in the tracker is recorded as signed yet\. \[S1\]/);
  for (const line of g.text.split('\n').filter((l) => l.startsWith('- ') && !/not read on|no transfer portal|None available/.test(l))) {
    assert.match(line, /\[S\d+\]/, `line without a source id: ${line}`);
  }
  assert.equal(g.asOf, '2026-11-29');
  assert.equal(g.registry.get('S1')?.url, 'https://www.gatorbaitmedia.com/recruiting');
});

test('unread rankings get no number; working notes, stars and unconfirmed dates never reach the model', () => {
  const g = buildGrounding(recruitsFixture(), null, []);
  assert.match(g.text, /On3, class of 2027: not read on 2026-11-29 .*Do not give a class rank from On3\./);
  assert.doesNotMatch(g.text, /No\. 6; not re-read/); // the null-rank note is dropped
  assert.doesNotMatch(g.text, /WORKING NOTE|stars|2026-12-02|2026-12-04/);
  assert.match(g.text, /Signing period dates are NOT confirmed/);
});

test('Gator Country is never registered or shown', () => {
  const g = buildGrounding(recruitsFixture(), null, [{ title: 'x', url: 'https://www.gatorcountry.com/a', date: '2026-11-29', summary: '', categories: ['Gator Recruiting'] }]);
  assert.doesNotMatch(g.text, /gatorcountry/i);
  assert.ok(g.registry.all().every((s) => !/gatorcountry/i.test(s.url)));
});

test('rows not fully confirmed are labelled so', () => {
  const g = buildGrounding(recruitsFixture(), null, []);
  assert.match(g.text, /Brysen Wright \|.*Not fully confirmed by the tracker/);
});

test('RSS: recruiting and portal items only, newest first, GatorBait URLs only', () => {
  const s = recruitingStories(parseFeed(FEED));
  assert.deepEqual(s.map((x) => x.url), ['https://www.gatorbaitmedia.com/post/ink-pending', 'https://www.gatorbaitmedia.com/post/portal-qb']);
  assert.equal(s[0].date, '2026-11-29');
  assert.equal(s[0].title, "Ink Pending: Where Florida's 2027 Class Stands");
});

test('stories are labelled by title and dated; meta stories merge with RSS without duplicates', () => {
  const g = buildGrounding(recruitsFixture(), null, recruitingStories(parseFeed(FEED)));
  const labels = g.registry.all().map((s) => s.label);
  assert.ok(labels.includes("GatorBait: Ink Pending: Where Florida's 2027 Class Stands (2026-11-29)"));
  assert.ok(labels.includes('GatorBait: Florida class sits No. 6 (2026-11-16)'));
  assert.equal(new Set(g.registry.all().map((s) => s.url)).size, g.registry.all().length);
});

test('portal: 404 says not covered; a portal file is rendered with its sources and without private fields', () => {
  assert.match(buildGrounding(recruitsFixture(), null, []).text, /no transfer portal data yet/);
  const g = buildGrounding(recruitsFixture(), {
    meta: { asOf: '2026-12-01' },
    players: [{ name: 'Test Transfer', position: 'QB', direction: 'in', fromSchool: 'Somewhere State', homeAddress: '1 Main St', sources: ['https://www.on3.com/transfer-portal/test'], publicNote: 'Committed to Florida, per his post.' }],
  }, []);
  assert.match(g.text, /Portal data as of 2026-12-01/);
  assert.match(g.text, /name: Test Transfer \| position: QB \| direction: in \| fromSchool: Somewhere State \| Note: Committed to Florida, per his post\. \| Row sources: \[S\d+\]/);
  assert.doesNotMatch(g.text, /Main St/);
  assert.equal(g.counts.portal, 1);
});

test('the same inputs give byte-identical text (prompt-cache stability)', () => {
  const a = buildGrounding(recruitsFixture(), null, recruitingStories(parseFeed(FEED))).text;
  const b = buildGrounding(recruitsFixture(), null, recruitingStories(parseFeed(FEED))).text;
  assert.equal(a, b);
});

test('the real recruits.json renders and stays a reasonable size', () => {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const file = JSON.parse(fs.readFileSync(path.join(here, '../../../recruiting/recruits.json'), 'utf8')) as RecruitsFile;
  const g = buildGrounding(file, null, []);
  assert.equal(g.counts.recruits, file.recruits.length);
  assert.ok(g.text.length < 40_000, `data block is ${g.text.length} chars`);
  assert.doesNotMatch(g.text, /gatorcountry|reportedUnverified/i);
});

test('loader caches every source for 10 minutes, then refreshes', async () => {
  let t = NOW;
  const m = mockFetch();
  const loader = new GroundingLoader(cfg, m.fn, () => t);
  await loader.load();
  assert.equal(m.calls.length, 3); // recruits, portal (404), feed
  t += CACHE_TTL_MS - 1;
  await loader.load();
  assert.equal(m.calls.length, 3);
  t += 2;
  await loader.load();
  assert.equal(m.calls.length, 6);
});

test('loader: portal 404 and a failed feed do not block answers; a failed data refresh serves the last good copy', async () => {
  let t = NOW;
  let down = false;
  const m = mockFetch({ feed: 500 });
  const flaky = async (u: string, i?: RequestInit) => (down && u.includes('recruits.json') ? new Response('x', { status: 503 }) : m.fn(u, i));
  const loader = new GroundingLoader(cfg, flaky, () => t);
  const g1 = await loader.load();
  assert.equal(g1.counts.stories, 1); // the meta story only
  down = true;
  t += CACHE_TTL_MS + 1;
  const g2 = await loader.load();
  assert.equal(g2.text, g1.text);
});

test('loader: no data and no cache throws (the Worker then fails closed)', async () => {
  const loader = new GroundingLoader(cfg, async () => new Response('x', { status: 500 }), () => NOW);
  await assert.rejects(loader.load());
});

test('portal: the real leaving/coming/targets schema renders; one-outlet and unverified rows are unconfirmed reports', () => {
  const g = buildGrounding(recruitsFixture(), {
    meta: { asOf: '2026-12-08' },
    leaving: [
      { sport: 'football', name: 'Two Outlets', position: 'OT', eligibility: 'Senior', status: 'Announced', statusDate: '2026-12-04', basis: 'two-outlets', verified: true, sources: ['https://247sports.com/a', 'https://www.si.com/b'], readDate: '2026-12-04', publicNote: 'Plans to enter when the portal opens.' },
      { sport: 'football', name: 'One Outlet', position: 'WR', status: 'Announced', statusDate: '2026-12-04', basis: 'one-outlet', verified: false, sources: ['https://www.on3.com/c', 'https://www.gatorcountry.com/blocked'] },
    ],
    coming: [], targets: [],
  }, []);
  assert.equal(g.counts.portal, 2);
  assert.match(g.text, /Florida player leaving \(transfer portal\) \| name: Two Outlets .*Confirmed by the tracker \(two named outlets\)/);
  const one = g.text.split('\n').find((l) => l.includes('One Outlet'))!;
  assert.match(one, /UNCONFIRMED: a report from one outlet only/);
  assert.doesNotMatch(one, /Confirmed by the tracker/);
  assert.doesNotMatch(g.text, /gatorcountry/i);
  assert.equal(g.registry.all().filter((s) => /gatorcountry/i.test(s.url)).length, 0);
});
