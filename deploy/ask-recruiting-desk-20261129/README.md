# Ask the Recruiting Desk (built Nov. 29, 2026; not deployed)

A question box for gatorbaitmedia.com/recruiting. Fans ask about Florida Gators recruiting and the transfer portal; the answer comes only from the GatorBait Recruiting Desk tracker and GatorBait's own recruiting stories, with a link behind every claim. Approved by Brenden on Nov. 29 for Signing Day week.

Nothing was deployed, nothing on Wix was created or changed, and no Claude API call was made to build this. The Worker is closed by default (`ASK_ENABLED` is `"false"`).

## What it does

- **Widget** (`apps/ask-recruiting-desk/widget/ask-recruiting-desk.js`, pasted into Wix as `embed.template.html`, 13,494 of 15,000 characters): a navy (#08143A) panel with an orange (#FA4616) rule, Barlow only. It has an input, an Ask button, three suggested questions ("Who has Florida signed so far?", "Where does the 2027 class rank?", "Who has decommitted or flipped?"), a fixed-height answer area with numbered source links, and the disclaimer "Answers come from the GatorBait Recruiting Desk tracker and stories. Verify before you quote." It mounts directly under the tracker (`#gbm-recruit`) in the same frame the tracker is drawn, and its height never changes (452 px at phone widths, 400 px from 900 px up). Long answers scroll inside the answer box. `?mock=1` (or `window.__GBM_ASKRD__.mock`) answers from canned replies, so QA needs no backend.
- **Worker** (`apps/ask-recruiting-desk/`, TypeScript, ES modules, `wrangler.jsonc`): `POST /ask {question}` returns `{status, answer, sources:[{label,url}], asOf}`. `GET /health` returns the model, the pinned SHA and whether the desk is open.
- **Grounding (strict).** The Worker reads `recruiting/recruits.json`, and `recruiting/portal.json` once it exists (a 404 means "no portal data yet"), from jsDelivr pinned to `DATA_SHA`. It also reads the newest GatorBait recruiting and portal stories from `https://www.gatorbaitmedia.com/blog-feed.xml` (the "Gator Recruiting" category, or recruiting words in the title or summary; up to eight). All three are cached for 10 minutes (isolate cache plus the Cloudflare edge cache). If a refresh fails, the last good copy is used for up to six hours. With no data at all, the desk answers "closed".
- **What the model sees.** One deterministic text block, placed in the system prompt behind a prompt-cache breakpoint. Each fact line carries a source id (`[S12]`). The block uses the same rules as the tracker page: working `note`s, star counts, null fields and the unconfirmed signing dates (`reportedUnverified`) are left out. A ranking that was not read gets "not read; do not give a rank". Rows that are not fully confirmed are labelled. Gator Country URLs are dropped. The question and the date go in the user turn, so the cached prefix is byte-identical across questions.
- **Rules the model follows** (`src/answer.ts` `INSTRUCTIONS`, from `skills/gatorbait-writer/references/RECRUITING-DESK.md`): answer only from the data; cite every claim with an id; when the data doesn't cover the question, say so and point to /recruiting; never predict a commitment, signing, flip or transfer; never give private details about recruits (many are minors); name the service and read date with every ranking; never call a verbal commitment a signing; refuse off-topic questions in one sentence; never mention Gator Country. The output is JSON (structured outputs): `{status, answer, citations}`.
- **Citation enforcement** (`formatAnswer`): only ids that exist in the data survive. They are renumbered `[1]`, `[2]` in order of first use and returned as `{label, url}`. Any URL the model writes is stripped. An "answered" reply with no valid citation becomes "not in our data" plus a link to /recruiting. A reply cut off by the token cap is never shown half-finished.
- **Refusals before the model** (`src/guard.ts`, which costs nothing): prediction questions ("Where will X sign?"), private details (address, GPA, family, health or injuries), plainly off-topic requests and Gator Country. These refusals don't count against the daily ceiling.
- **Limits.** 10 questions per IP per hour (KV, fixed window, salted SHA-256 IP hash, raw IP never stored). A global `DAILY_QUESTION_CEILING` (150) is checked before every model call. When it is reached, the desk fails closed with "The Recruiting Desk has answered all the questions it can today...". A missing key, missing KV, a KV error, a grounding failure or an Anthropic error (a spent credit balance included) also fail closed with a friendly message that points to /recruiting.
- **Usage log.** Each request writes one JSON line with model, servedBy, stop reason, `input_tokens`, `cache_read_input_tokens`, `cache_creation_input_tokens`, `output_tokens`, estimated `usd`, latency and question length. The line holds no IP and no question text. Read it with `wrangler tail` or Workers Logs.

## Model and cost

- Model: `claude-sonnet-5-5`, the current mid-tier Sonnet. Output is capped at 400 tokens (`MAX_OUTPUT_TOKENS`), effort is `low` and thinking is off (`between_tools`), so thinking tokens can't use up the cap. The server-side refusal fallback is on (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`).
- Low-cost switch: set `MODEL` to `claude-haiku-5-5`. The Worker then sends `thinking: disabled` and no fallback, since Haiku 5.5 has none. Run the live eval on Haiku before switching for real.

Prices are list prices from the claude-api skill (cached Nov. 3, 2026), in USD per million tokens. Cache writes are 1.25 times input at the 5-minute TTL. Haiku 5.5's cache-read rate is assumed at 0.1 times input, so check the pricing page.

| Model | Input | Output | Cache read | Cache write (5 min) |
|---|---|---|---|---|
| Sonnet 5.5 | $2.00 | $10.00 | $0.10 | $2.50 |
| Haiku 5.5 | $0.10 | $0.50 | $0.01 (assumed) | $0.125 |

Per question, the estimate is about 6,500 cached system tokens (instructions plus data; 22,900 characters / 3.5, so recount with `count_tokens` once a key exists), about 70 uncached question tokens and about 250 output tokens:

| | Warm cache (a question within 5 min of the last) | Cold cache | Cold, full 400-token answer |
|---|---|---|---|
| Sonnet 5.5 | 6,400 x $0.10 + 70 x $2 + 250 x $10 = **$0.0033** | 6,400 x $2.50 + 70 x $2 + 250 x $10 = **$0.0186** | **$0.0201** |
| Haiku 5.5 | **$0.0002** | **$0.0009** | **$0.0010** |

Questions per $100 (Brenden's Max plan includes $100 a month in API credits; requests stop when the credits run out, with no card charge):

- Sonnet 5.5: about 30,000 warm, 5,400 cold. A realistic mix of 80% warm and 20% cold is about $0.0063 per question, or **about 15,700 questions per $100**.
- Haiku 5.5: about 500,000 warm, 107,000 cold. A mix of 80% warm and 20% cold is about 290,000 questions.
- Worst case at the ceiling: 150 questions a day x 30 days x $0.0205 (every question cold, every answer at the cap) = **about $92 a month**, under $100. Prompt-cache writes happen at most once per 5 minutes of activity, so real spend at the ceiling should be closer to 150 x 30 x $0.006 = about $27.
- Guard refusals and rate-limited requests cost nothing.

Read the real numbers from the usage log after launch: the sum of `usd`, and the share of requests with `cache_read_input_tokens > 0`.

## Tests, eval and QA (run Nov. 29)

From `apps/ask-recruiting-desk` (`npm ci` first):

- `npm test` runs 53 unit tests, all passing, with mocked fetch and mocked Anthropic responses and no network. They cover grounding assembly (pinned URLs, a source id on every line, unread ranks, no working notes or unconfirmed dates, Gator Country filtered, portal 404 and portal present, RSS filtering, byte-identical output, the 10-minute cache, stale-on-error, the real `recruits.json`), citation formatting (renumbering, unknown ids and URLs dropped, an uncited answer downgraded, not-covered linking to /recruiting), rate limiting (the 11th question gets 429), the daily ceiling (fails closed, guard refusals don't spend it), KV failure, refusal paths (10 guard cases, a model refusal, an API `refusal` stop reason, truncated JSON, an API error), the request shape (Sonnet 5.5, 400 tokens, cache breakpoint on the data block, nothing volatile in system, between_tools, fallbacks), the Haiku switch, CORS and the usage log (no IP, no question text).
- `npm run typecheck`: clean.
- `npm run eval` runs `evals/questions.json`: 23 questions (13 that expect a cited answer, three of which may instead correctly say "not covered"; 4 that must say "not in our data" or decline as off-topic; 6 refusals). Offline, 23/23 pass: guard routing is correct and every expected fact is present in the grounding data. Once a key exists, run `ANTHROPIC_API_KEY=... node evals/run-evals.ts --live` (about $0.10 to $0.15) to grade real answers. Add `--model claude-haiku-5-5` to grade the low-cost switch. The live grades have not been run, because no key exists yet.
- `node tools/build-embed.mjs` regenerates `embed.template.html` and refuses output over 15,000 characters.
- `PLAYWRIGHT_BROWSERS_PATH=... PLAYWRIGHT=/path/to/playwright npm run qa` opens `harness.html` (the real tracker in keep mode, the widget in mock mode, a stand-in story list) at 320, 390, 430 and 1366 px. It passes: no horizontal overflow, Barlow only, navy and orange, the widget directly under the tracker, three suggestions with https source links, the disclaimer unclipped, the same widget height in all nine states (idle, loading, answered, refused, not covered), and the story list never moving.
- `wrangler deploy --dry-run` bundles cleanly (1,178 KiB, 203 KiB gzipped).

Screenshots (mock mode): `ask-desk-390-answer.png`, `ask-desk-390-page.png`, `ask-desk-1366-answer.png`, `ask-desk-1366-page.png`.

## Layout cost (for the controller)

The tracker README budgets the section's first story within about 1,600 px of the top on a phone and 1,100 px on desktop. The widget sits between the tracker and the story list, so it moves the first story down by its fixed height. In the harness, the story list starts at 1,634 px (390 wide) and 984 px (1366 wide) with the widget in place, against about 1,180 px and 584 px without it. That is over the phone budget and close to the desktop one. This is a layout decision for the controller and Brenden. To keep the story list where it is, set `window.__GBM_ASKRD__.anchor` to a selector below the stories, or to a `#gbm-ask-recruiting` slot; the widget mounts inside any element that matches.

## Deploy steps (for Jarvis; none done)

Jarvis or Brenden must supply:

1. A **Cloudflare API token** for the GatorBait account (the account has no Workers today), with Account > Workers Scripts: Edit, Account > Workers KV Storage: Edit and Account > Account Settings: Read. Use it as `CLOUDFLARE_API_TOKEN`, plus `CLOUDFLARE_ACCOUNT_ID`.
2. An **Anthropic API key** from the Console organization linked to Brenden's Max plan, where the $100 monthly API credit lives. Create a key named `ask-recruiting-desk` and, if the Console allows, a workspace spend limit of $100 a month. It goes in only as a Worker secret; never paste it in chat, a commit or a log.

Steps, from `apps/ask-recruiting-desk`:

1. Merge the PR. Take the merge commit SHA on `main` and check that `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@<SHA>/recruiting/recruits.json` returns 200.
2. `npm ci`, then `export CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=...` and `npx wrangler whoami` (it should name the GatorBait account).
3. `npx wrangler kv namespace create ASK_KV`. Paste the id into `wrangler.jsonc` and set `DATA_SHA` to the SHA from step 1. Leave `ASK_ENABLED` at `"false"`.
4. `npx wrangler deploy`. Note the URL (`https://ask-recruiting-desk.<subdomain>.workers.dev`).
5. `npx wrangler secret put ANTHROPIC_API_KEY` and paste the key at the prompt.
6. Check the deployed Worker: `curl <URL>/health` should show `"enabled": false`, and `POST /ask` should answer `closed`.
7. Set `ASK_ENABLED` to `"true"` and run `npx wrangler deploy` again. Then, from an allowed origin or with no Origin header: `curl -s -X POST <URL>/ask -H 'Content-Type: application/json' -d '{"question":"Who has Florida signed so far?"}'`. Expect `status: answered`, the count of 27 verbal commitments with none signed, and a source link. Ask a second question within 5 minutes and confirm, in `npx wrangler tail`, that it logs `cache_read_input_tokens` above 0. Optionally run the live eval.
8. **Guarded Wix embed** on site 18fb3a4e-d7f6-414a-aeb9-3047db3ea115, only with the controller's go-ahead:
   - List the custom embeds first. Confirm that "GBM - Recruiting Tracker v1" exists and is enabled (this widget mounts under it), and that no "Ask the Recruiting Desk" embed exists yet.
   - Replace `__WORKER_URL__` in `embed.template.html` with the URL from step 4. Create one custom embed named "GBM - Ask the Recruiting Desk v1": position HEAD (so it is waiting when the tracker draws), `loadOnce` false, enabled, limited to the Recruiting section page if the embed API allows page targeting. Its own route check also limits it to `/recruiting` and `/gatorbait-media-blogs/categories/gator-recruiting`.
   - No site publish is needed for a custom embed.
9. Verify live at 390 and 1366 px: `/recruiting` shows the tracker, then the desk, then the story list. `scrollWidth` equals `clientWidth`. Asking a suggested question changes nothing outside the answer box. Other pages have no `#gbm-askrd`.

## Rollback

- Fastest: disable the "GBM - Ask the Recruiting Desk v1" embed. The page returns to tracker plus stories.
- Close the desk without touching Wix: set `ASK_ENABLED` to `"false"` and run `npx wrangler deploy`. The widget then shows the "closed" message.
- Remove everything: `npx wrangler delete ask-recruiting-desk`, delete the KV namespace and revoke the Anthropic key in the Console.

## KV and Cloudflare plan notes

Each question that reaches the model writes to KV twice (the IP counter and the day counter), and a guard refusal writes once. The free plan allows 1,000 KV writes a day, which covers the 150-question ceiling plus refusals. A busy Signing Day could pass that limit; when it does, KV writes fail and the desk fails closed. Workers Paid ($5 a month) lifts the limit. KV is eventually consistent, so one IP hitting several edge locations in a burst can get a question or two past its hourly limit; the daily ceiling is the money stop.

## Files

- `apps/ask-recruiting-desk/src/`: `index.ts` (routes, CORS, limits order, logging), `grounding.ts` (fetch, cache, render), `rss.ts`, `sources.ts` (source ids, Gator Country block), `guard.ts`, `limits.ts`, `answer.ts` (prompt, request, citation formatting, cost).
- `apps/ask-recruiting-desk/test/`: unit tests, `helpers.ts` (fixtures and mocks), `qa-widget.mjs` (Playwright).
- `apps/ask-recruiting-desk/evals/`: `questions.json`, `run-evals.ts`.
- `apps/ask-recruiting-desk/tools/`: `build-embed.mjs`, `print-grounding.ts` (prints the exact data block the model sees, plus a size estimate).
- `deploy/ask-recruiting-desk-20261129/`: this README, `embed.template.html`, `harness.html`, screenshots.

The tracker files (`sports-live/src/recruiting-tracker.*`), `recruiting/portal.json`, `tools/recruiting/watch*` and `.github/workflows/recruiting-watch.yml` were not touched.
