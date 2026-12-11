import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildGrounding } from '../src/grounding.ts';
import { formatAnswer, estimateCost, NOT_COVERED } from '../src/answer.ts';
import { recruitsFixture } from './helpers.ts';

const g = buildGrounding(recruitsFixture(), null, []);
const id = (url: string) => g.registry.all().find((s) => s.url === url)!.id;
const COMMITS = id('https://247sports.com/college/florida/season/2027-football/commits/');
const COMPOSITE = id('https://247sports.com/season/2027-football/compositeteamrankings/');

test('inline [S#] markers become [1], [2] in order of first use, with matching sources', () => {
  const r = formatAnswer({ status: 'answered', answer: `Florida is No. 5 in the 247Sports Composite (read Nov. 29) [${COMPOSITE}]. Maxwell Hiller (OT) is committed [${COMMITS}] [${COMPOSITE}].`, citations: [COMPOSITE, COMMITS] }, g);
  assert.equal(r.status, 'answered');
  assert.equal(r.answer, 'Florida is No. 5 in the 247Sports Composite (read Nov. 29) [1]. Maxwell Hiller (OT) is committed [2][1].');
  assert.deepEqual(r.sources, [
    { label: '247Sports Composite: 2027 team rankings', url: 'https://247sports.com/season/2027-football/compositeteamrankings/' },
    { label: '247Sports: Florida 2027 commitments', url: 'https://247sports.com/college/florida/season/2027-football/commits/' },
  ]);
});

test('ids the data does not have are dropped, and URLs the model writes are removed', () => {
  const r = formatAnswer({ status: 'answered', answer: `Hiller is committed [${COMMITS}] [S999]. See https://example.com/fake.`, citations: ['S999'] }, g);
  assert.equal(r.answer, 'Hiller is committed [1]. See');
  assert.equal(r.sources.length, 1);
  assert.ok(r.sources.every((s) => !/example\.com/.test(s.url)));
});

test('citations listed but not placed inline still appear as sources', () => {
  const r = formatAnswer({ status: 'answered', answer: `Hiller is committed [${COMMITS}].`, citations: [COMMITS, COMPOSITE] }, g);
  assert.equal(r.sources.length, 2);
});

test('an "answered" reply with no valid citation is downgraded to not covered', () => {
  const r = formatAnswer({ status: 'answered', answer: 'Florida will sign 30 players.', citations: [] }, g);
  assert.equal(r.status, 'not_covered');
  assert.equal(r.answer, NOT_COVERED);
  assert.deepEqual(r.sources, [{ label: 'GatorBait Recruiting Desk tracker', url: 'https://www.gatorbaitmedia.com/recruiting' }]);
});

test('not covered always points to /recruiting', () => {
  const r = formatAnswer({ status: 'not_covered', answer: "The tracker doesn't list basketball recruits yet.", citations: [] }, g);
  assert.match(r.answer, /\/recruiting/);
  assert.ok(r.sources.some((s) => s.url === 'https://www.gatorbaitmedia.com/recruiting'));
});

test('refusals carry no sources and no markers', () => {
  const r = formatAnswer({ status: 'refused', answer: 'We only answer Florida recruiting questions [S1].', citations: ['S1'] }, g);
  assert.deepEqual(r, { status: 'refused', answer: 'We only answer Florida recruiting questions.', sources: [] });
});

test('an unknown status is treated as not covered', () => {
  assert.equal(formatAnswer({ status: 'maybe', answer: 'x', citations: [] }, g).status, 'not_covered');
});

test('cost estimate uses list prices: Sonnet 5.5 warm and cold, Haiku 5.5', () => {
  const warm = { input_tokens: 60, output_tokens: 200, cache_read_input_tokens: 7000, cache_creation_input_tokens: 0 };
  const cold = { input_tokens: 60, output_tokens: 200, cache_read_input_tokens: 0, cache_creation_input_tokens: 7000 };
  assert.equal(estimateCost('claude-sonnet-5-5', warm), 0.00282); // 60*2 + 200*10 + 7000*0.10 per 1M
  assert.equal(estimateCost('claude-sonnet-5-5', cold), 0.01962); // 60*2 + 200*10 + 7000*2.50 per 1M
  assert.equal(estimateCost('claude-haiku-5-5', warm), 0.000176);
});
