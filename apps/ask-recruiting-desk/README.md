# Ask the Recruiting Desk

A question box for gatorbaitmedia.com/recruiting. A fan asks about Florida Gators recruiting or the transfer portal. The answer comes only from GatorBait's own recruiting trackers and published stories, with a numbered source link behind every claim. If the data does not cover the question, the desk says so and points to /recruiting.

Status: built, tested, not deployed. The Worker ships closed (`ASK_ENABLED` is `"false"`). Longer build notes, screenshots and the Wix embed checklist are in `deploy/ask-recruiting-desk-20261129/README.md`.

## How grounding works

1. The Worker loads `recruiting/recruits.json` and `recruiting/portal.json` from jsDelivr, pinned to the commit in `DATA_SHA`. It also reads recruiting and portal stories from the GatorBait blog feed (`RSS_URL`, newest eight). All of it is cached 10 minutes; a failed refresh serves the last good copy for up to six hours.
2. `src/grounding.ts` renders one deterministic text block. Every line carries a source id (`[S12]`) that maps to one URL in a registry. The block sits in the system prompt behind a prompt-cache breakpoint. The question and date go in the user turn.
3. Portal rows (`leaving`, `coming`, `targets`, each with `name, position, status, basis, verified, publicNote, sources`) are labelled by section. A row that is `one-outlet` or not `verified` is rendered as `UNCONFIRMED`, and the prompt requires the model to call it an unconfirmed report from one outlet, never a fact. A portal plan is not an entry.
4. The model returns JSON `{status, answer, citations}`. `formatAnswer` keeps only ids that exist in the registry, renumbers them `[1]`, `[2]`, strips any URL the model wrote, and downgrades an uncited "answered" reply to "not in our data".
5. The system prompt (`INSTRUCTIONS` in `src/answer.ts`) forbids answering from memory or training data, forbids predicting commitments, signings or transfers, limits recruits (many are minors) to football facts, refuses legal, medical and politics questions and anything off-topic, and never mentions, links or credits Gator Country (those URLs are also dropped from the data). `src/guard.ts` refuses prediction, private-detail and off-topic questions before any model call, at no cost.

## Limits

- 150 model questions per UTC day (`DAILY_QUESTION_CEILING`), checked before every model call. At the cap the desk fails closed.
- 10 questions per hashed IP per hour (`RATE_LIMIT_PER_HOUR`). Raw IPs are never stored.
- Answers are capped at 400 output tokens and about 120 words.
- A missing key or KV binding, a KV error, a data failure or an Anthropic error all fail closed with a message that points to /recruiting.
- CORS allows only `ALLOWED_ORIGINS` (gatorbaitmedia.com).
- Model: `claude-sonnet-5-5`. Low-cost switch: `MODEL` = `claude-haiku-5-5`.

## Secrets

The Anthropic key is read only from `env.ANTHROPIC_API_KEY`, a Worker secret. It is never in `wrangler.jsonc`, source, tests, logs or git. Tests mock `fetch`; no test or script calls api.anthropic.com.

## Check locally

From this folder:

```
npm ci
npm test            # 54 tests, mocked fetch, no network
npm run typecheck
npm run eval        # offline: 23/23 (live grading needs a key)
```

`npx wrangler deploy --dry-run` bundles cleanly.

## Deploy (Jarvis; needs a Cloudflare token and an Anthropic key)

1. Merge to `main`. Note the merge commit SHA and confirm `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@<SHA>/recruiting/portal.json` returns 200.
2. `export CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=...`, then `npx wrangler whoami`.
3. `npx wrangler kv namespace create ASK_KV`. Paste the id into `wrangler.jsonc` and set `DATA_SHA` to the SHA from step 1. Leave `ASK_ENABLED` as `"false"`.
4. `npx wrangler deploy`. Note the `*.workers.dev` URL.
5. `npx wrangler secret put ANTHROPIC_API_KEY` and paste the key at the prompt. Never put it in chat or a file.
6. `curl <URL>/health` should show `enabled: false`.
7. Set `ASK_ENABLED` to `"true"` and run `npx wrangler deploy` again. Test with `curl -s -X POST <URL>/ask -H 'Content-Type: application/json' -d '{"question":"Who has Florida signed so far?"}'`. Check `npx wrangler tail` for `cache_read_input_tokens` above 0 on a second question within 5 minutes.

## Embed on Wix

```
node tools/build-embed.mjs
```

This writes `deploy/ask-recruiting-desk-20261129/embed.template.html` and refuses output of 15,000 characters or more (the Wix custom embed limit). Current size: 13,494 characters (1,506 of headroom). Replace `__WORKER_URL__` with the URL from deploy step 4, then create one custom embed named "GBM - Ask the Recruiting Desk v1" in the HEAD, with the controller's go-ahead. It mounts under the recruiting tracker (`#gbm-recruit`) and limits itself to /recruiting. No site publish is needed. `?mock=1` answers from canned replies for QA without a backend.

## Cost estimate

List prices per million tokens: Sonnet 5.5 is $2.00 input, $10.00 output, $0.10 cache read, $2.50 cache write. Haiku 5.5 is $0.10, $0.50, $0.01, $0.125. These are in `PRICES` in `src/answer.ts`; confirm them on the pricing page before launch.

Per question on Sonnet 5.5, with about 6,500 cached system tokens and about 250 output tokens (estimates, to be re-counted once a key exists):

| Case | Cost |
|---|---|
| Warm cache | about $0.0033 |
| Cold cache | about $0.0186 |
| Cold, full 400-token answer | about $0.0201 |

Worst case at the cap: 150 a day x 30 days x about $0.0205 = about $92 a month. A realistic mix (80% warm) is about $0.006 a question, so 150 a day is about $27 a month. Haiku 5.5 is roughly 20 times cheaper. The Worker logs one JSON line per request (token counts, estimated `usd`, no IP, no question text); sum `usd` after launch for real numbers.

## Rollback

- Fastest: disable the "GBM - Ask the Recruiting Desk v1" embed in Wix. The page returns to tracker plus stories.
- Close the desk without touching Wix: set `ASK_ENABLED` to `"false"` and run `npx wrangler deploy`.
- Remove everything: `npx wrangler delete ask-recruiting-desk`, delete the KV namespace and revoke the Anthropic key in the Console.
