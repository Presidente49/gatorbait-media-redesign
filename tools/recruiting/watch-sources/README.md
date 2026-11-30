# Recruiting Watch: sources and operation

The Recruiting Watch is a frequent, read-only sweep of public Florida recruiting and transfer-portal sources. It flags changes for the Recruiting Desk. The desk's rules for using it are in [RECRUITING-DESK.md](../../../skills/gatorbait-writer/references/RECRUITING-DESK.md#recruiting-watch). This file is for whoever maintains it.

| File | Job |
|---|---|
| `tools/recruiting/watch.mjs` | Reads every source, builds the snapshot, diffs it, writes the outputs |
| `tools/recruiting/watch-branch.mjs` | `restore` / `publish` the outputs on the bot-only branch `data/recruiting-watch` |
| `tools/recruiting/watch-sources/*.mjs` | One module per source family, plus the HTTP client and text helpers |
| `.github/workflows/recruiting-watch.yml` | Every 20 minutes: tests, restore, run, publish |
| `tools/recruiting/watch.test.mjs`, `watch-sources/x.test.mjs` | `node --test`, mocked fetch only, fixtures in `tools/recruiting/fixtures/watch/` |

Outputs, all on `data/recruiting-watch` under `recruiting/watch/`:

- `NEW.md` is what the desk reads first.
- `latest.json` holds the snapshot and per-source status.
- `events.ndjson` is the append-only, deduped log.
- `portal.json` is the transfer-portal section on its own, for the portal tracker.
- `x-state.json` holds the X since_id values and spend ledger.

Main never receives them: `recruiting/watch/.gitignore` keeps local runs out of main's commits.

## Sources (status from the run on Nov. 29, 2026, from a Claude cloud session)

| Source | How | Nov. 29 |
|---|---|---|
| ESPN recruiting API, Florida 2027 and 2028 | `sports.core.api.espn.com` team class list (about 3 KB) plus each recruit's record (about 5 KB each, about 30 a run). The full roughly 2,900-athlete database is never paged. | Loaded: 27 and 3 commits, matching recruits.json |
| ESPN school class page | `www.espn.com/.../school/_/id/57/class/{year}`, for commit dates only | HTTP 202 to scripts (bot manager); curl gets it, the watch does not fight it |
| 247Sports Florida commits, 2027 and 2028 | HTML, `ri-page__list-item` rows | Intermittent: the first 247Sports page of a run usually loads (27 commits), the next gets a "Client Challenge" page |
| 247Sports team rankings (247Sports' own) | HTML, `rankings-page__list-item` rows | Loaded when asked first: Florida No. 10, 261.24 points, as in recruits.json |
| 247Sports Composite rankings, targets, transfer portal | HTML | Bot check on Nov. 29. Composite is assumed to share the rankings template. The targets and portal parsers are conservative: an unrecognized layout yields no rows and no events. |
| ESPN team news JSON (football, men's and women's basketball) | `site.api.espn.com/.../news?team=57` | Loaded |
| FloridaGators.com RSS (football, `mbball`, `wbball`) | RSS | Incapsula: 403 or an empty 200 here and from Actions (see `sports-live/rss-digest.json`) |
| Google News RSS (recruiting, transfer portal) | RSS search, last 2 days, **tips only** | Loaded |
| X recent search | See below | Not run (key not saved yet) |

Because 247Sports usually serves only the first page a client asks for, the page asked first rotates with the 20-minute tick. The 2027 commits go first every other run; each other 247Sports page gets a turn about every 3 hours. The request volume stays the same. A host that answers with a bot check, a refusal or a rate limit is not asked again in the same run. Nothing solves a challenge, logs in or retries around a block. A source that fails keeps its last good data, marked stale, so a run where every source fails wipes nothing. More guards:

- A page that suddenly loses more than 20 percent of its players (at least four) is treated as a read error.
- A player who drops off ESPN's list is checked against his own ESPN record before any decommit or flip is reported.
- Outputs are rewritten only on a material change, or every 3 hours as a heartbeat.

Gator Country is never fetched, stored or linked: the HTTP client refuses its URLs, and every feed item that names it is dropped. Only football facts are kept for recruits: never photos, addresses, social accounts or personal details.

## Running it

From the repo root:

```
node tools/recruiting/watch-branch.mjs restore    # previous snapshot from data/recruiting-watch into recruiting/watch/
node tools/recruiting/watch.mjs                   # read, diff, write recruiting/watch/*
node tools/recruiting/watch-branch.mjs publish    # commit on top of the branch tip and push; no-op when nothing changed
```

`watch.mjs --no-x` skips X, and `--write` forces a rewrite. If two writers race, `publish` merges file by file: events by id, the X ledger by run id. To pause the scheduled watch, disable the "Recruiting Watch" workflow in the Actions tab. Turning an automation on or off is Brenden's call (docs/START-HERE.md, section 3).

## X source

`watch-sources/x.mjs` searches X's recent posts (last 7 days) for Florida recruiting and portal news. Brenden approved it on Nov. 29, 2026, with a $50 monthly cap set in the X console.

**What it watches.** Each query stays under 512 characters and leaves out retweets and replies. There are three:

1. Posts that tag `@GatorsFB`, `@GatorsMBK` or `@GatorsWBK`, or use `#GoGators`, and that contain commitment, flip, decommit or portal terms. Offer and visit posts are left out.
   - These accounts and the hashtag are taken from FloridaGators.com pages, listed in `OFFICIAL` and `HASHTAGS` with the URL each was seen on.
   - The site's Incapsula wall blocks direct reads, so the text was read through the search index. Re-check them in a browser when convenient.
2. Florida beat reporters' posts with recruiting or portal terms. Each handle comes from the reporter's own bio page (in `REPORTERS`):
   - On3 Gators Online: @Corey_Bender, @Blake_Alderman, @NiebuhrOn3, @ZachAbolverdi, @delatorre.
   - Florida Gators On SI: @camparker25.
3. National On3/Rivals reporters' posts that mention Florida with those terms: @Hayesfawcett3 and @swiltfong_. Posts about Florida State and other schools are dropped locally.

Two outlets are not in the queries yet (`PENDING`):

- 247Sports (Swamp247): its bio pages answered with a bot check on Nov. 29.
- ESPN: contributor pages show no X account.

Add a handle only from the reporter's own bio page.

**How it runs.** Jarvis runs it from the Recruiting Desk sweeps in the Claude cloud session: the 12 p.m. story check and the 1:51 p.m. and 7:51 p.m. ET breaking-news sweeps. The commands are the same three as above. The session's HTTPS proxy injects the X key for `api.x.com`; no key is in code, config or tests. Requests carry `Authorization: Bearer proxy-injected` as a placeholder and go through curl, because Node's fetch ignores `HTTPS_PROXY`. Run `publish` after every X run: `x-state.json` on the data branch holds the since_id values and the spend ledger. GitHub Actions has no proxy and no key, so X always skips there, and the workflow also sets `RECRUITING_WATCH_X=off`.

**Each query per run:**

- `max_results` 25, at most 2 pages.
- since_id per query, so each post is fetched once. The first run looks back 6 hours with `start_time`; since_id and start_time are never combined.

**Output.** Each post becomes an `x_lead` event: post URL, author handle, `created_at`, matched query, an excerpt of up to 280 characters, `needs_verification: true` and confirmation `tip`. No follower counts, locations, photos or profile details are requested or stored. A lead is never a fact. A post from a player's own account counts as his announcement only after the desk confirms the account is his.

**Cost.** X bills $0.005 per post returned, only for successful responses, and does not bill the same post twice in one UTC day.

| | Posts | Cost |
|---|---|---|
| Monthly guard (hard stop) | 8,000 | $40 |
| Most one run can return (3 queries × 2 pages × 25 posts) | 150 | $0.75 |
| Expected per day | 100 to 300 | $0.50 to $1.50 |
| Expected per month | 3,000 to 9,000 | $15 to $45 |

The guard checks the ledger before every request and stops X for the rest of the calendar month (UTC) at 8,000 posts. A month at the high end of the estimate reaches the guard around day 27. That leaves $10 of headroom under the $50 console cap. Every run logs one line:

```
x: month-to-date 1,234 posts ($6.17) of the 8,000-post guard ($40.00); console cap $50
```

**Skipping and pausing.** Any of these ends X for the run with one line, for example `x: unavailable (401)`, and never fails the watch:

- a 401, 402 or 403 response
- any other error status
- a network error
- a missing proxy

To pause X, set `RECRUITING_WATCH_X=off` in the cloud session, or run `watch.mjs --no-x`.
