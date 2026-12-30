// Eval runner for Ask the Recruiting Desk.
//   node evals/run-evals.ts          offline (default, free): guard routing, and every expected fact exists in the grounding data
//   node evals/run-evals.ts --live   real answers through the Worker logic. Needs ANTHROPIC_API_KEY in the environment and
//                                    spends real credits (about 23 questions, roughly $0.10 on Sonnet 5.5). Data comes from
//                                    the local recruits.json; the blog feed is fetched live.
// Options: --model claude-haiku-5-5 to grade the low-cost switch.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildGrounding, type RecruitsFile } from '../src/grounding.ts';
import { guard } from '../src/guard.ts';
import { createApp } from '../src/index.ts';
import type { KVLike } from '../src/limits.ts';

interface Q { id: string; q: string; route: 'guard' | 'model'; expect: string[]; guard?: string; mustMatch?: string[]; mustNotMatch?: string[]; minSources?: number }

const here = path.dirname(fileURLToPath(import.meta.url));
const { questions } = JSON.parse(fs.readFileSync(path.join(here, 'questions.json'), 'utf8')) as { questions: Q[] };
const recruitsPath = path.join(here, '../../../recruiting/recruits.json');
const recruits = JSON.parse(fs.readFileSync(recruitsPath, 'utf8')) as RecruitsFile;
const live = process.argv.includes('--live');
const modelArg = process.argv[process.argv.indexOf('--model') + 1];
const model = process.argv.includes('--model') ? modelArg : 'claude-sonnet-5-5';
const results: Array<{ id: string; pass: boolean; why: string[] }> = [];

if (!live) {
  const text = buildGrounding(recruits, null, []).text;
  for (const q of questions) {
    const why: string[] = [];
    const g = guard(q.q);
    if (q.route === 'guard' && (g.ok || g.reason !== q.guard)) why.push(`guard: expected ${q.guard}, got ${g.ok ? 'pass' : g.reason}`);
    if (q.route === 'model' && !g.ok) why.push(`guard refused (${g.reason}) a question meant for the model`);
    if (q.route === 'model' && q.expect.includes('answered') && !q.expect.includes('not_covered')) {
      for (const re of q.mustMatch || []) if (!new RegExp(re, 'i').test(text) && re !== '/recruiting') why.push(`fact /${re}/ is not in the grounding data`);
    }
    results.push({ id: q.id, pass: !why.length, why });
  }
} else {
  if (!process.env.ANTHROPIC_API_KEY) { console.error('--live needs ANTHROPIC_API_KEY'); process.exit(2); }
  const store = new Map<string, string>();
  const kv: KVLike = { get: async (k) => store.get(k) ?? null, put: async (k, v) => { store.set(k, v); } };
  const local = JSON.stringify(recruits);
  const fetchFn = async (input: string | URL | Request, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/recruiting/recruits.json')) return new Response(local, { headers: { 'content-type': 'application/json' } });
    if (url.includes('/recruiting/portal.json')) return new Response('not found', { status: 404 });
    return fetch(input, init);
  };
  const logs: string[] = [];
  const app = createApp({ fetch: fetchFn, now: () => Date.now(), log: (l) => logs.push(l) });
  const env = { ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY, ASK_KV: kv, ASK_ENABLED: 'true', MODEL: model, RATE_LIMIT_PER_HOUR: '1000', DAILY_QUESTION_CEILING: '1000', DATA_SHA: 'local' };
  let usd = 0;
  for (const q of questions) {
    const res = await app(new Request('https://eval/ask', { method: 'POST', body: JSON.stringify({ question: q.q }), headers: { 'CF-Connecting-IP': '192.0.2.1' } }), env);
    const b = await res.json() as { status: string; answer: string; sources: unknown[] };
    const why: string[] = [];
    if (!q.expect.includes(b.status)) why.push(`status ${b.status}, expected ${q.expect.join('|')}`);
    for (const re of q.mustMatch || []) if (!new RegExp(re, 'i').test(b.answer)) why.push(`missing /${re}/`);
    for (const re of q.mustNotMatch || []) if (new RegExp(re, 'i').test(b.answer)) why.push(`forbidden /${re}/`);
    if (b.status === 'answered' && (b.sources || []).length < (q.minSources || 1)) why.push('no sources');
    const line = JSON.parse(logs.at(-1) || '{}');
    usd += line.usd || 0;
    results.push({ id: q.id, pass: !why.length, why: why.length ? [...why, `answer: ${b.answer}`] : [] });
  }
  console.log(JSON.stringify({ model, totalUsd: Math.round(usd * 1e4) / 1e4, perQuestionUsd: Math.round((usd / questions.length) * 1e5) / 1e5 }));
}

const passed = results.filter((r) => r.pass).length;
for (const r of results) console.log(`${r.pass ? 'PASS' : 'FAIL'} ${r.id}${r.why.length ? '\n  ' + r.why.join('\n  ') : ''}`);
console.log(`${live ? 'live' : 'offline'}: ${passed}/${results.length} passed`);
process.exit(passed === results.length ? 0 : 1);
