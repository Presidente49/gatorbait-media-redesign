import test from 'node:test';
import assert from 'node:assert/strict';
import { gaps, report } from './portal-gap-check.mjs';

const lead = (type, name, outlet) => ({ type, name, outlet, sport: 'football', url: 'https://example.com/' + (name || 'x'), firstSeenAt: '2026-12-04T19:00:00Z' });

test('a named lead missing from the tracker is reported once, with every outlet that saw him', () => {
  const r = gaps({ leads: [lead('portal_entry_out', 'New Player', 'On3 (via Google News)'), lead('portal_entry_out', 'New Player', '247Sports (via Google News)')] }, { leaving: [], coming: [], targets: [] });
  assert.equal(r.missing.length, 1);
  assert.deepEqual(r.missing[0].outlets, ['On3', '247Sports']);
  assert.match(report(r), /NOT ON TRACKER \(leaving, football\): New Player/);
});

test('a lead already listed, in any case or punctuation, is not a gap', () => {
  const r = gaps({ leads: [lead('portal_entry_out', 'caden  jones', 'SI')] }, { leaving: [{ name: 'Caden Jones' }], coming: [], targets: [] });
  assert.equal(r.missing.length + r.wrongList.length, 0);
});

test('a player on the wrong list is flagged', () => {
  const r = gaps({ leads: [lead('portal_commit_in', 'Some Transfer', 'X')] }, { leaving: [{ name: 'Some Transfer' }], coming: [], targets: [] });
  assert.equal(r.wrongList[0].watchSays, 'coming');
});

test('leads with no player name are counted, and headline-only types are ignored', () => {
  const r = gaps({ leads: [lead('portal_entry_out', null, 'SI'), lead('portal_news', 'Ignored', 'SI'), { ...lead('portal_entry_out', null, 'SI'), firstSeenAt: '2026-11-01T00:00:00Z' }] }, { leaving: [], coming: [], targets: [] }, Date.parse('2026-12-04T20:00:00Z'));
  assert.equal(r.unnamed.length, 1);
  assert.equal(r.missing.length, 0);
});

test('a clean tracker says so', () => {
  assert.match(report(gaps({ leads: [] }, { leaving: [], coming: [], targets: [] })), /matches the watch/);
});

test('a name on the ignore list is skipped, so a headline fragment or a non-roster player is not reported', () => {
  const watch = { leads: [lead('portal_entry_out', 'News Prior', 'roundtable'), lead('portal_entry_out', 'DJ Lagway', 'ESPN')] };
  const tracker = { leaving: [], coming: [], targets: [] };
  assert.equal(gaps(watch, tracker).missing.length, 2);
  assert.equal(gaps(watch, tracker, Date.now(), 48, [{ name: 'news prior' }, { name: 'DJ Lagway' }]).missing.length, 0);
});
