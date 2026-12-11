import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkDailyCeiling, checkRateLimit, hashIp } from '../src/limits.ts';
import { createApp } from '../src/index.ts';
import { MemoryKV, NOW, ask, env, mockFetch } from './helpers.ts';

test('ip hash is stable, salted and not the raw IP', async () => {
  const a = await hashIp('203.0.113.9', 's1');
  assert.equal(a, await hashIp('203.0.113.9', 's1'));
  assert.notEqual(a, await hashIp('203.0.113.9', 's2'));
  assert.doesNotMatch(a, /203/);
  assert.equal(a.length, 24);
});

test('rate limit: 10 an hour per IP, then blocked with retryAfter, reset next hour', async () => {
  const kv = new MemoryKV();
  for (let i = 1; i <= 10; i++) assert.equal((await checkRateLimit(kv, 'abc', 10, NOW)).ok, true);
  const blocked = await checkRateLimit(kv, 'abc', 10, NOW);
  assert.equal(blocked.ok, false);
  assert.equal(blocked.retryAfter, 3600 - (NOW / 1000) % 3600 || 3600);
  assert.equal((await checkRateLimit(kv, 'other', 10, NOW)).ok, true);
  assert.equal((await checkRateLimit(kv, 'abc', 10, NOW + 3_600_000)).ok, true);
});

test('daily ceiling counts per UTC day and a zero ceiling is closed', async () => {
  const kv = new MemoryKV();
  assert.equal((await checkDailyCeiling(kv, 2, NOW)).ok, true);
  assert.equal((await checkDailyCeiling(kv, 2, NOW)).ok, true);
  assert.equal((await checkDailyCeiling(kv, 2, NOW)).ok, false);
  assert.equal((await checkDailyCeiling(kv, 2, NOW + 86_400_000)).ok, true);
  assert.equal((await checkDailyCeiling(new MemoryKV(), 0, NOW)).ok, false);
});

test('handler: the 11th question in an hour gets 429 and never reaches the model', async () => {
  const kv = new MemoryKV();
  const m = mockFetch();
  const app = createApp({ fetch: m.fn, now: () => NOW, log: () => {} });
  for (let i = 0; i < 10; i++) assert.equal((await app(ask('Who has Florida committed at OT?'), env(kv))).status, 200);
  const r = await app(ask('Who has Florida committed at OT?'), env(kv));
  assert.equal(r.status, 429);
  const body = await r.json() as { status: string; answer: string };
  assert.equal(body.status, 'rate_limited');
  assert.match(body.answer, /\/recruiting/);
  assert.equal(m.modelCalls().length, 10);
});

test('handler: the daily ceiling fails closed with a friendly message and no model call', async () => {
  const kv = new MemoryKV();
  const m = mockFetch();
  const app = createApp({ fetch: m.fn, now: () => NOW, log: () => {} });
  const e = env(kv, { DAILY_QUESTION_CEILING: '1' });
  assert.equal(((await (await app(ask('Who are the 2028 commits?'), e)).json()) as { status: string }).status, 'answered');
  const r = await app(ask('Who are the 2028 commits?', { 'CF-Connecting-IP': '198.51.100.1' }), e);
  const body = await r.json() as { status: string; answer: string };
  assert.equal(body.status, 'daily_limit');
  assert.match(body.answer, /answered all the questions it can today/);
  assert.equal(m.modelCalls().length, 1);
});

test('handler: guard refusals do not spend the daily ceiling', async () => {
  const kv = new MemoryKV();
  const m = mockFetch();
  const app = createApp({ fetch: m.fn, now: () => NOW, log: () => {} });
  await app(ask('Where will Maxwell Hiller sign?'), env(kv, { DAILY_QUESTION_CEILING: '1' }));
  assert.equal(kv.data.get('day:2026-11-29'), undefined);
});

test('handler: KV failure fails closed', async () => {
  const kv = new MemoryKV();
  kv.fail = true;
  const m = mockFetch();
  const app = createApp({ fetch: m.fn, now: () => NOW, log: () => {} });
  const r = await app(ask('Who are the 2028 commits?'), env(kv));
  assert.equal(r.status, 503);
  assert.equal(((await r.json()) as { status: string }).status, 'closed');
  assert.equal(m.modelCalls().length, 0);
});
