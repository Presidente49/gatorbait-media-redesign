---
name: gatorbait-recruiting-desk
description: Run the GatorBait Recruiting Desk: daily Recruiting Notebook, breaking sweeps, the portal tracker, Recruiting Watch feed and the two-outlet rule. Recruiting is the profit lane.
---

# Recruiting Desk

Rules live in `skills/gatorbait-writer/references/RECRUITING-DESK.md`; the project agent is `gatorbait-recruiting-desk`. This skill is the operating loop.

## Runs (ET)
- **7:51 a.m.** daily story, live by noon (a "Recruiting Notebook" built only from the last 24 hours; no recycling).
- **1:51 and 7:51 p.m.** breaking sweeps. Publish only a commitment, flip, decommitment, signing, portal move or major NIL item; otherwise stay silent.

## Each run
1. Read `recruiting/watch/NEW.md` on branch `data/recruiting-watch`. Events are leads, not facts.
2. `git fetch origin data/recruiting-watch` then `node tools/recruiting/portal-gap-check.mjs` (names Florida players the watch saw who are not on `recruiting/portal.json`; writes nothing).
3. Two-outlet rule: a move counts only from the player's own post, the school, or two named outlets. One outlet is "that outlet's unconfirmed report." Never Gator Country. Verbal is not signed. Minors: football facts only. Rankings name the service and read date.
4. Portal rows: edit `recruiting/portal.json`, run `node tools/recruiting/validate-portal.mjs`, open a PR, merge when green (standing order, Dec. 8). Covers follow the Dec. 13 cover photo order in docs/START-HERE.md (game action first; the Notebook card is a last resort). Class changes: `recruiting/recruits.json` via PR, then repin tracker embed `334a3a8d` with the guarded SHA swap (see gatorbait-embeds).
5. Publish as GatorBait Staff, categories Gator Recruiting `52b068b4-b238-4c80-96f9-75ed52db5a2e` plus Football `a4577921-a2e9-41bb-8a5d-4a9c56f2eb5b` or Basketball `e5f927a8-5d6a-412b-a144-f48c84003ab3`. Re-query the blog for the same title first.
6. Verify live at 390 and 1366, post one #34 receipt, one line to Brenden.

## Open watch
Dallas Wilson portal watch (routine). Delete the routine after Jan. 13 or when resolved, with Brenden's yes.

## Not live yet
"Ask the Recruiting Desk" (PR #741) is deployed switched off; it waits for Brenden's Anthropic key and his yes. The X API key for sweeps is also his.

Every job runs the loop in `docs/learning/AGENT-LOOP.md`: read your desk's notes first, attack your own work before handing it over, and end with one `Learned:` line.
