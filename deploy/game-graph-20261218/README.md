# Gators Game Graph: outside URLs removed, Dec. 18, 2026

Brenden, Dec. 18: nothing ever leaves the site. Embed `1261f2b9-3dbf-4a2b-96e7-a13063534398` ("GBM - Gators Game Graph v1 (homepage JSON-LD)", HEAD, enabled, `/` only) is machine-readable JSON-LD, not clickable, but it named outside hosts: 12 `sameAs` values on the schedule's `SportsEvent` nodes (ESPN game pages) and one `url` on the `SportsTeam` node (floridagators.com).

## What changed
- Live embed: rev 3 to rev 4, one PATCH, category ESSENTIAL re-sent from the same GET, `loadOnce` false, HEAD, no `pageFilter`, no site publish. 12,511 to 11,548 characters (djb2 767715425 to 343533907). Only those 13 fields were removed. The rest of the graph, the `location.pathname === '/'` gate and the homepage are untouched.
- Kept: our own YouTube channel, Facebook and X `sameAs` on the organization, our own pages, schema.org terms.
- Sources stay credited as text on the pages. The ESPN game id remains inside each event's own `@id` (`#game-<id>`), which is an identifier on our domain, not a link.
- Generator: `deploy/dept-ideas/seo/structured-data.mjs` no longer writes either field, and `validate()` fails on any host outside our own pages, schema.org, our media host and our own social profiles (new test). The Tuesday refresh (docs/jobs/game-week.md) therefore cannot put them back.

## Files
- `rev3-before.html`: byte-exact copy of the live embed before the change (length and djb2 checked against the live GET).
- `rev4-after.html`: byte-exact copy of the live embed after the change (length and djb2 checked on read-back).

## Rollback
Read the live embed, then PATCH it at its then-current revision with `rev3-before.html` as `embedData.html`, category ESSENTIAL, same name, `loadOnce` false, position HEAD. Never hand-write the revision.

## Not changed, flagged
- The graph content is the Sept. 30 snapshot (schedule status and six stories from Sept. 28 and 29, `dateModified` 2026-09-30). The weekly refresh has not run since. Refreshing it is a separate job and now produces clean output.
- `tools/check-no-outbound-links.mjs` scans links written in markup and code, not JSON-LD values, so it reported 0 findings on the old embed. The generator guard above covers this graph.
- The organization `sameAs` carries `https://x.com/buddyshow`; the checker's X keep-list prefixes are `gatorbaitmedia`, `thebuddymartinshow`, `buddymartinshow`. Brenden's call whether that handle is an official profile.
- `deploy/dept-ideas/seo/out/` (Sept. 30 pitch evidence) still contains the old fields; the next Tuesday run regenerates it.
- `deploy/dept-ideas/seo/structured-data.test.mjs` has 5 failures that predate this change (fixtures assume the Sept. 30 posts and scoreboard). The one test for this change passes.
