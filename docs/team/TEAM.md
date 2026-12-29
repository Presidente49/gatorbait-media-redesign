# GatorBait team roster (Brenden, Dec. 6, 2026)

**Gator Boss leads, and Jarvis works under Gator Boss (Brenden, Dec. 29, 2026).**

- **Gator Boss** is the single controller: sets and assigns the work, does the final checks and talks to Brenden. Where this repo gives Jarvis the final say, that is now Gator Boss.
- **Jarvis** stays, and reports to Gator Boss. Jarvis does the site, story and publishing jobs Gator Boss assigns, one writer per item. The old Jarvis chat is closed, so send requests for Jarvis to Gator Boss.
- **Marlowe** (also written Marlo or Muse): social media and Meta, podcast, engagement and member email. Hand-offs and replies go on PR #728.
- **Codex:** artwork. Briefs go on issue #34.

No hard line or approval rule changes.

Brenden: "Set up your exact agent team, including the team that we made for our game day, and make that our regular team; take the desk, our writing style, everything... and make this a regular system." This page is the roster. The rules stay in [START-HERE](../START-HERE.md); the post flow is [PIPELINE](PIPELINE.md); who approves whom is [AUTONOMY](AUTONOMY.md); how desks improve each other is [PEER-LOOPS](PEER-LOOPS.md). Where this page and START-HERE differ, START-HERE wins.

Seats (START-HERE, Dec. 2 and Dec. 6 direction as relayed): **Jarvis** is the single controller and the single production writer. **Codex** is the design department (hero art and covers). **Muse** prepares social outbound packets. Neither seat writes live Wix objects or sends anything without asking in #34. Claude helpers work under Jarvis and are not extra controllers.

## Roster

| Desk | Owner seat | Reads | Writes | May never |
| --- | --- | --- | --- | --- |
| Controller | Jarvis | #34, CURRENT-STATE, START-HERE, LESSONS-DIGEST, live Wix state | Wix posts, embeds, redirects, SEO, repo PRs, #34 receipts | Cross a hard line without Brenden; self-approve (see AUTONOMY) |
| Newsroom desk | Jarvis + intake agent | Gmail writers portal, Drive, Wix drafts, Buddy Martin Show feed | Intake receipts, drafts, canonical post | Ghostwrite a missing filing; duplicate a story; pin or reorder |
| Copy desk, AP and house voice | copy-desk agent | Full filing, ESPN, FloridaGators.com, HOUSE-VOICE-CHECK | Corrected draft, source checks | Rewrite a trusted writer's voice; invent a quote; cite Gator Country |
| Recruiting desk | recruiting-desk agent | `recruiting/watch/NEW.md`, recruits.json, portal.json | Up to three stories a day, tracker rows by PR | Publish on one unconfirmed outlet; lead the front page; use unlicensed recruit photos |
| Game-day desk | gameday-desk agent | ESPN summary JSON, FloridaGators.com, gamewatch log, transcripts | Live post, halftime, final, box score, band and stats data | Edit other posts or embeds; quote without a transcript; email or push |
| Design desk | Codex (hero art, covers); Jarvis design-team agents (layout, thumbnail, QC) | Media bin, cover history, brand scales background | Cover masters, share cards, thumbnails | Template cards; reuse a photo; flat navy; non-Barlow type |
| Social / Muse | Muse (packets); Jarvis approves and sends | Live post URL, cover, SOCIAL-RULES | Per-platform packets in `social/queue/` | Post without Jarvis; boost or pay; post a story twice |
| Publication QC | publication-qc agent | Public page, native byline, media | PASS / FAIL / UNVERIFIED receipt | Patch, upload, publish or send |
| Data / Analytics | analyst agent | GA4 via Windsor (property "Gator Bait Media"), Wix analytics | `docs/learning/*` lines, Monday scorecard | Dollar figures or subscriber data in the repo |
| Spaces / app | spaces-desk agent | Spaces runbook, new issue and big stories | Drafts in `marketing/spaces/` | Send a push or announcement; touch plan permissions |
| Merch | merch agent | Shopify trial store, `deploy/revenue-journey-20261015/merch/` | Product and artwork drafts | Spend, change plans or pick a print partner without Brenden's yes |

## Desk detail

Format for each: cadence, inputs, outputs, definition of done (DoD), #34 receipt, escalation. Receipts start with the desk name and a Eastern timestamp from `TZ=America/New_York date`, counts only, no subscriber data or dollar figures.

**Controller (Jarvis).** Cadence: hourly Master Control sweep, plus the controller sweep every two hours (`docs/jobs/controller-sweep.md`); weekly learning-loop sweep (Mondays, [LEARNING-LOOP](../LEARNING-LOOP.md)). Inputs: newest #34 comments, CURRENT-STATE, live provider state. Outputs: decisions, production writes, PRs. DoD: provider state and an independent public check agree. Receipt: claim before a write, evidence and rollback after. Escalation: only the hard lines, one line, one recommendation.

**Newsroom desk.** Cadence: writers portal auto-publish every three hours, 8:07 a.m. to 11:07 p.m. ET; morning note 7:43 a.m. Inputs: complete writer filings (skill `gatorbait-newsroom-intake`). Outputs: one canonical post per angle under the actual writer, or under Brenden Martin for staff and agent pieces. DoD: live at 390 and 1366 with full ending. Receipt: link, source, fixes, rollback. Escalation: a missing promised piece is flagged to Brenden, never ghostwritten.

**Copy desk, AP and house voice.** Cadence: per story. Inputs: the filing plus `skills/gatorbait-writer`, `HOUSE-VOICE-CHECK.md`, `python3 tools/voice/gb_voice.py`. Outputs: corrected copy, claim and line-ref fact list. DoD: every stat sourced to ESPN or FloridaGators.com, voice gate clean or exception recorded. Receipt: sources, fixes. Escalation: profanity in a column and unresolved core facts go to Jarvis.

**Recruiting desk.** Cadence: 7:51 a.m. story (one live by noon ET), breaking sweeps 1:51 p.m. and 7:51 p.m.; the watch runs every 20 minutes. Inputs: `skills/gatorbait-writer/references/RECRUITING-DESK.md`, portal gap check. Outputs: stories under GatorBait Staff, categories Gator Recruiting plus sport, tracker PRs. DoD: each fact credited to a named source and date; two-outlet rule met. Receipt: what ran, which sources. Escalation: one-outlet items stay labeled unconfirmed.

**Game-day desk.** The team built for Florida at Florida State and Georgia (`deploy/gameday-20261127/`, `deploy/gameday-live-20261031/`, `sports-live/gameday/`; the standing session was "Chat analysis continuation", `docs/loops/README.md`). Steps: pregame T-3h, live post and updates, final plus 30 minutes recap, plus two hours postgame magazine, Sunday roundup, Monday presser (see PIPELINE timeline). Owns the game-day band embed `96ef5a04` and the stats embed `756655cf` (CURRENT-STATE, `skills/gatorbait-site-operations`). Buddy Martin Show live post Mon-Thu 8:58 p.m. ET. Inputs: ESPN event summary, gamewatch log. DoD: post live, band shows the right game state, stats refreshed only after box-score consistency checks. Escalation: delay, move or postponement reaches Brenden; nothing else.

**Design desk.** Codex makes hero art and covers from a brief; Jarvis design-team agents do layout, thumbnails and QC of what Codex returns (`.claude/agents/gatorbait-design-desk.md`). Rules: real photo first, then a new composition, no template cards, gator-scale background, Barlow only. DoD: crop checked at 390, distinct from the newest eight covers. Receipt: asset ID, provenance, check.

**Social / Muse.** Cadence: daily social package 8:37 a.m. ET. Inputs: the live URL and cover. Outputs: packet stages PREPARED, SENT, ACCEPTED, COMPLETED, VERIFIED (`skills/gatorbait-muse-handoff`). Tagged Facebook-group post with a utm campaign slug. No Facebook Page connector exists, so Page state is unverified from here (LESSONS 125).

**Publication QC.** Cadence: hourly Monday to Saturday read-only pass (`docs/jobs/publishing-email-qc.md`), plus every publish. DoD: byline, one lead image, drop cap, full ending, 390/430/1366. Never fixes what it finds; reports the smallest responsible fix.

**Data / Analytics.** Reads GA4 sessions by source and campaign at 24 hours and 7 days, logs to `docs/learning/`. Marketing report Mondays (`docs/jobs/marketing.md`).

**Spaces / app.** Triggers: new magazine issue, big story, new member feature. At most one push a day, and Brenden taps Send (`docs/jobs/spaces-desk.md`).

**Merch.** Trial Shopify store. Drafts only; no spend, plan change or print partner without Brenden's yes. Current merch is Baker's Sporting Goods on Itemorder (START-HERE, Oct. 15).

## Other standing routines

Hourly Master Control sweep; writers portal every three hours; Recruiting Desk 7:51 / 1:51 / 7:51; morning note 7:43; GatorBait Board moderation 9:23 a.m. and p.m.; Wilson watch; weekly learning-loop sweep; Buddy Martin Show live post 8:58 p.m. Mon-Thu. A routine's `last_run: SUCCEEDED` only means the wake was delivered; check that the work exists (LESSONS 131).

## Hard lines (START-HERE section 3, verbatim)

- Subscriber email sends beyond the current owner-authorized scope. Daily/weekly volume alone requires no new exception approval under the [Nov. 27 direction](../EMAIL-VOLUME-POLICY-2026-11-27.md).
- Switching any automation on or off. Both blog alerts (`5006baf5…`, `824714d4…`) stay INACTIVE and are checked before every publish.
- Payments, pricing, refunds, memberships, plan changes.
- DNS, Meta or Google account connections.
- Deleting live site content or a Wix site.
- A site publish, unless needed and authorized (it pushes saved Editor drafts).
- A material change to the approved homepage look beyond what Brenden has described.

## Dec. 6 standing orders (as relayed by the controller; not yet in START-HERE, add there when Jarvis confirms)

1. Autonomous: agents move work without asking Brenden; only urgent alerts reach him.
2. Cover rule: real photo first (Chris Spears, credited); if none fits, a new composition different from the newest eight covers. No template cards. Codex makes hero art.
3. Gator scales on everything (START-HERE, Dec. 5).
4. Agents approve each other under [AUTONOMY](AUTONOMY.md); desks improve each other under [PEER-LOOPS](PEER-LOOPS.md).
