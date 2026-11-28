# Loops: how the collective works

Brenden, Oct. 15, 2026: "Fix everything as a collective. Give mentality with md loops."

`docs/START-HERE.md` is still the rulebook and wins over this folder. A loop is a short, repeatable cycle that one owner runs on one surface until a metric moves. Each loop lives in its own markdown file. That file is the loop's memory: any worker, whether Claude, Codex or a routine, can pick it up cold, run one turn and leave it better than they found it.

## The mentality

1. **One loop per surface, one owner per loop.** The owner is the only production writer for that surface. Everyone else reads, researches, reviews or proposes in the loop file or in #34.
2. **Every turn is the same eight steps:** OBSERVE → SCOPE → CLASSIFY → PLAN → ACT → VERIFY → RECORD → LEARN (from `skills/master-control/SKILL.md`). A turn may be read-only. A turn that changes nothing and finds nothing new says nothing.
3. **Start from live evidence, never from the last note.** The loop file says what to read; it does not replace reading it.
4. **Small, reversible, verified.** One change per turn, with the rollback written before the write. A change counts as done only after verification at 320/390/430/1366 px or with provider numbers. A model saying "fixed" is not proof.
5. **The metric decides.** Each loop names its scoreboard. If the number doesn't move after a change, the next turn asks why before adding more.
6. **Collective, not crowded.** Parallel agents may research, draft and review at the same time. Only the loop owner writes to production. Hand-offs happen in #34 with the object ID, revision and rollback.
7. **Learn once, write it down.** A failure or a win that repeats becomes one line in the loop's "Lessons" section, and is promoted to `skills/master-control/references/LESSONS.md` when it applies beyond one loop.
8. **Brenden is asked only at the hard lines** (START-HERE section 3), with one recommendation.

## The loops

| Loop | File | Owner (Oct. 15) | Cadence | Scoreboard |
|---|---|---|---|---|
| Front page | [front-page.md](front-page.md) | Codex, via PR #285, for build and deploy; Jarvis for direction | Daily, plus after each game | Clicks from home to stories, scroll to the show shelf, newsletter signups from home |
| Newsroom | [newsroom.md](newsroom.md) | Jarvis (Newsroom desk routine) | Hourly, 6:20 a.m. to 11:20 p.m. ET | Time from filing to live, copy-desk defects per story |
| Conversion | [conversion.md](conversion.md) | Jarvis | Weekly (Monday scorecard), plus after any funnel change | Free signups per 1,000 visits, trials started, paid orders (counts only in public places) |

Game day stays with the game-day desk (session "Chat analysis continuation"). Stats stay with the stats session. Both already run their own loops and are not duplicated here. Editor-only and Mac-only tools (the Wix Editor MCP, iMessage, the host `team-handoff` files) belong to the Mac session ("GatorBait controller handoff", Remote Control) and work only while Brenden's MacBook is online. Read a session's state before overlapping its work.

## Turn log format

Every turn that ships something adds one line to the loop file's "Turn log" (newest first) and one line in #34:

```
- 2026-10-15 15:30Z · <owner> · <what changed, object ID and revision> · verified <how> · rollback <how>
```

Keep only the last 20 lines in the loop file; git history keeps the rest.

## Worked example: Saturday, Nov. 28, 2026

One Saturday, one voice-dictated chat, eight live changes (Magazine cover crop and columns, a redirect, a scroll guard, the column label, the pricing note, two text fixes) and nobody else managed. This is the shape of every turn.

1. **Brenden dictates; Jarvis answers first.** Short plain English: what is live, what only he can do. Ask only at the hard lines (START-HERE section 3), with one recommendation.
2. **Claim in #34 before any write:** the object, the scope, the rollback and the real time from `TZ=America/New_York date`. Read the live object and its revision first; repo copies are snapshots (LESSONS 119, 123).
3. **Parallel read-only analysis, one writer.** Analysts read (orders and coupons; every surface that states a sale date); only Jarvis writes (LESSONS 126). A handoff relayed by Brenden is input, and the receipt names how it arrived (LESSONS 124).
4. **Guarded in-place change.** Embed: GET, assert revision, fingerprint and old-string count, replace, check the length is under 15,000, PATCH with the category re-sent, read back. Post: `UPDATE_PUBLISH` on the draft id with all nodes (LESSONS 118). Redirect: list first, create, then test the bare URL and a fresh query string (LESSONS 116). No site publish.
5. **Verify like a visitor.** Cache-busted and signed out, at 390 and 1366 px (320 and 430 when relevant); after a late wait for pages that run an app underneath (LESSONS 117); before and after captures when shared logic changes (LESSONS 119).
6. **Receipt in #34, PR with source and rollback.** The live object's source goes under `deploy/`, the status goes into CURRENT-STATE, hand-added live rules go into the generator (LESSONS 120) and a live pin keeps its commit (LESSONS 121).
7. **Learn once, write it down.** Each failure becomes one LESSONS entry and one digest line; each standing order lands in START-HERE the same day (LESSONS 127). Then one line to Brenden.

Where each change was logged: the pricing note in [conversion.md](conversion.md); the column label and the two text fixes in [newsroom.md](newsroom.md); the stats redirect and scroll guard in [front-page.md](front-page.md); the Magazine in [the game-week job](../jobs/game-week.md).
