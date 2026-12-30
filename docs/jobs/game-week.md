# Job: game-week

Runs 7:10, 10:10 and 13:10 ET every day. Do only the jobs whose weekday and time window are due now and that #34 and the site do not already show done today; do nothing otherwise. Windows: Monday after 13:00 (presser); Tuesday after 7:00 (Morning After, Bloody Tuesday thread after 8:50, Game Graph after 9:20); Thursday after 7:00 (Morning After) and after 9:40 (preview + magazine draft); Friday after 7:00 (Morning After); Sunday after 10:00 (Game Week Card). Rules are in `docs/START-HERE.md` and win over anything below.

The sections below are the job specifications carried over verbatim from the retired routines (retired Oct. 9-10, 2026, `docs/STACK-V2.md`). Edit this file, not the routine prompt, to change the job.

---

## Monday presser + injury check

Old routine: `trig_01JKUBvRUZ3ptM5D3kr4V13T` (Game week: Monday presser + injury check)

Weekly Monday game-week check (Brenden: run the Stack in the cloud).
1. Find this week's opponent and kickoff from the homepage band data (deploy/wix-served/home-gameday.html) and Florida's schedule.
2. Watch for Jon Sumrall's Monday press conference. Sources:
   - UF's ASAP transcripts, forwarded by UF sports information to brenden@gatorbaitmedia.com (search Gmail for "ASAP transcript" newer_than:1d)
   - the ASAP index for the event
   - the Florida Gators Football YouTube channel, UCGy38_kQ5tV_e87Uhs3VCRQ
   Re-arm hourly until 22:00 ET if nothing has posted.
3. When the transcript arrives:
   - Write and publish a Monday presser story: verified quotes, injury updates, and UF's video embedded (never downloaded).
   - Use a distinct layered cover (LESSONS #40).
   - No email unless Brenden says so.
4. Update the homepage band/Up Next with any rank or TV changes, through the fingerprinted process.
5. Record it, commit, push, and give Brenden a 2-line summary.

---

## Tuesday: GatorBot Bloody Tuesday thread

Old routine: `trig_018SriiQdez4Wzg5YaiDGZXs` (GatorBot Bloody Tuesday thread (generate and hand off))

GatorBot Bloody Tuesday (Brenden, Oct. 3: full control of the automations). Generate this week's Game Day Threads post and Buddy's Porch call with deploy/dept-ideas/community/gatorbot.mjs (see PITCH.md), facts from ESPN only (TinyFish fetch_content; verify the next game, ranks, records, kickoff and TV), story links only to canonical gatorbaitmedia.com /post/ URLs from the newest stories. Wix has no API to post into a group feed, so deliver both texts as one Control Room ask (https://claude.ai/artifact/3X5Caw5wg8q3xbvtbjNDvx, collection asks): "Paste into Game Day Threads and pin; Porch call into the Gold VIP Lounge", yesLabel "Posted". Never email, never post to social. Bye week or no next game: NOOP. If the last three threads were marked posted and drew no replies, say so once on the hub so Brenden can decide whether to keep it.

---

## Tuesday: Gators Game Graph refresh

Old routine: `trig_01E2Kx6UiT8C54bKKKvnWfp9` (Jarvis: Gators Game Graph refresh (Tuesday))

Gators Game Graph weekly refresh. Brenden approved on Sept. 30.

1. In the repo on main: `node deploy/dept-ideas/seo/structured-data.mjs` (reads gazette-live/posts.json and sports-live/scoreboard.json, writes deploy/dept-ideas/seo/out/). Then rebuild the homepage-only embed HTML the same way deploy/seo-2026/home-game-graph-v1.html was built: take the JSON from out/homepage-embed.html, apply AP month abbreviations in descriptions (Oct., Nov., Sept., Dec., Jan., Feb., Aug.; a.m./p.m.), and wrap it in the `location.pathname === '/'` injector. Save as deploy/seo-2026/home-game-graph-<YYYY-MM-DD>.html; it must be under 15,000 chars. Since Dec. 18 the graph carries no outside URL (no ESPN `sameAs`, no floridagators.com `url`): the generator no longer writes them and `validate()` fails on any host outside our own pages, schema.org, our media host and our own social profiles. Credit ESPN as text on pages, never as a link. Current live copy: deploy/game-graph-20261218/rev4-after.html.
2. Claim in #34 in one line (embed 1261f2b9-3dbf-4a2b-96e7-a13063534398, Jarvis), then via mcp__Wix__ExecuteWixAPI (site 18fb3a4e-d7f6-414a-aeb9-3047db3ea115): GET the embed, check its html still starts with the GBM_SEO_GAME_GRAPH marker, then PATCH with the current revision, embedData.category ESSENTIAL and the new html. Verify length and djb2 after. Rollback: PATCH the previous file's html.
3. Commit the new file and a README line on a branch, open and merge a PR. Post the evidence in #34 (id, revision, length, hash). No site publish, no other embed, no dollar figures. If nothing changed in the graph, say so and skip the PATCH.

---

## Thursday preview + magazine draft

Old routine: `trig_011cSGMQcch48p2wpjaBrWGp` (Game week: Thursday preview + magazine draft)

Weekly Thursday game-week package.
1. Preview story for Saturday's opponent:
   - matchups, injury report (SEC availability report when out), key numbers from ESPN/team stats, and the verified line
   - Loren Meadows or GatorBait Staff byline, per Brenden
   - a distinct layered cover (LESSONS #40)
   - publish, no email
2. GatorBait Magazine weekly edition:
   - Build from newsletter/templates/gatorbait-magazine-colorlib-v1.mjml with this week's best stories: Buddy Martin leads, Franz, Carlton, Eddie, and our pieces.
   - Exactly two distinct photos. Run the repo gates (check-links, validate-unique-images, run-stack-qc).
   - Upload as a Wix DRAFT and post in #34 marked "@Jarvis — needs Brenden" for a yes to send (not automatic).
   - Before sending (even after Brenden's yes): paste automation/newsletter/send-governor.js into ExecuteWixAPI (hasMutations false; until PR #37 merges, read it via `git show origin/claude/tender-wozniak-rmp60e:automation/newsletter/send-governor.js`) and send only if it returns ok:true. If ok:false, hold the send and post the reasons in #34 marked "@Jarvis — needs Brenden" instead of sending.
3. Refresh the Magazine page fallback list (deploy/wix-served/magazine-embed.html D={...}; source automation/site-design/magazine.js) to this week's columns if it has headroom. Use the fingerprinted PATCH on 1dd74333, ESSENTIAL.
4. Record it, commit, push, and post a short summary in #34 (include the governor's result if a send was attempted).

---

## Friday/Tuesday/Thursday: The Morning After column draft

Old routine: `trig_01YMmshPUh1hcRtGoSqqYU1C` (Jarvis: The Morning After (post-show column draft))

The Morning After: draft Buddy Martin's post-show column the morning after The Buddy Martin Show (Mon., Wed., Thu. 9 p.m. ET). Brenden, Sept. 30: "I would like to not make any decisions. I would like for this now to run autonomously... I would like for us to be operational" (recorded in #34). This is deploy/dept-ideas/writing (The Morning After). DRAFT ONLY: never publish, never email, never post to social.

1. Find last night's show with mcp__Descript__list_projects (drive from get_drive_info): the newest project for yesterday's show. If none is newer than the last one in scratchpad/morning-after/seen.json (create it), stop silently.
2. Export the transcript (export_transcript, markdown; wait_for_job). Florida facts come from sports-live/scoreboard.json on main (ESPN-sourced); no stat from memory.
3. Write the column with mcp__Idiolect__write using Buddy Martin's profile (profileId 54e40516-0e40-4eec-bada-3adda6be0ea2; see deploy/dept-ideas/writing/voice-samples.md and column-draft.md): 600-800 words, Buddy's first person, built on what he said on the show, quotes verbatim from the transcript, AP style. Copy-desk it: names, facts vs. ESPN, no invented quotes.
4. Create a Wix Blog DRAFT (site 18fb3a4e-d7f6-414a-aeb9-3047db3ea115, POST /blog/v3/draft-posts; memberId ae876af8-9478-4613-8f0b-5218ad33fdc9 = Buddy Martin; category Buddy's Blog d87d6b50-11d3-494d-97cd-aad63680bc49; title prefixed "DRAFT: "), excerpt, existing tags only. Record the draft id and show project id in seen.json; commit the markdown to deploy/dept-ideas/writing/drafts/<date>.md on a branch and open a PR.
5. Tell Brenden in one line: the headline and that the draft is waiting in Wix Blog drafts for Buddy's read. Add one Control Room log row (ArtifactData, https://claude.ai/artifact/3X5Caw5wg8q3xbvtbjNDvx, collection "log"). If Descript or Idiolect refuses, say so in one line and stop.

---

## Sunday: Game Week Card

Old routine: `trig_015krynckrsUzzwTh5iXQzRz` (Game Week Card (Sunday, Canva autofill))

Game Week Card (Brenden, Oct. 3: full control of the automations). Build this week's matchup card per deploy/dept-ideas/design/PITCH.md.
1. Facts first: read the next Florida game from ESPN (TinyFish fetch_content, site.api.espn.com college-football team 57 schedule and the AP Top 25 rankings). If sports-live/scoreboard.json on main disagrees with ESPN on opponent, date, kickoff, TV, ranks or records, use ESPN and note it. No game this week (bye or season over): end with NOOP.
2. node deploy/dept-ideas/design/make-cards.mjs --write with the verified facts, then Canva autofill-design into the tagged design DAHWqVhJoqU's template, export-design PNG. AP style, Barlow Condensed only. Long opponent names: check the headline does not wrap badly; if it does, stop and flag rather than ship.
3. Deliver as a Control Room ask (https://claude.ai/artifact/3X5Caw5wg8q3xbvtbjNDvx, collection asks) with the PNG link, the facts and their ESPN sources, yesLabel "Use it". Never post to social, never email. One line in #34.

---

## Standing rule: members download on every magazine issue (Brenden, Oct. 15)

Every Friday Pregame and postgame issue carries a download at the bottom of the magazine: the `pdf` slot in the issue JSON links to the existing members-only utility post holding the print-edition PDF. Build it with `tools/magazine-pdf/` from the same frozen issue JSON after the final article is included. Upload and verify the final PDF in the canonical Wix Media issue folder, then update the utility attachment and page count while preserving its existing paid reader profiles, cover, byline and first publication date. Reuse the utility; an attachment replacement does not require a new blog announcement or a replay of distribution. The regular edition is what the email links; the PDF is members-only.

## Native issue source gate — every issue ship (owner direction, Nov. 27)

The client reader and native/indexable page must describe the same current issue. A correct browser-rendered reader or metadata-only fix is not proof that Wix has removed the old native issue.

1. Freeze the final issue JSON after every writer is included. Preserve complete source text, bylines, original dates, owner-directed order and dated factual corrections. Build the web reader and matching PDF from that same freeze.
2. Generate the native Editor handoff with `node tools/magazine-native-snapshot.mjs --issue ISSUE.json --seo-json APPROVED-SEO.json --out-dir OUTPUT`. It produces a complete document, body fragment and source manifest; generated files are prepared, not published. Use an approved share image, not an inferred crop of a portrait cover.
3. Replace the old native page component through a supported native page/Editor route. Use indexable native text, images and links. Do not conceal old article text with JavaScript/CSS, use an iframe as the snapshot, or retag/pin/change publication dates on current articles to satisfy a historical widget filter. Preserve the live reader loader.
4. Publish only the current page SEO tags and scoped native page changes. Then run `node tools/check-magazine-native-source.mjs --issue ISSUE.json --seo-json APPROVED-SEO.json --url https://www.gatorbaitmedia.com/magazine --out RECEIPT.json --save-html SERVED.html`. This gate excludes JavaScript, JSON, templates and textareas. Every current title must occur once in native story order with its correct byline/canonical link; old native article headings must be gone and current cover/date/title/OG metadata must match. Only an ordinary public HTTP pass may report `releaseReady:true`; `--html` captures are offline diagnostics.
5. Before a new issue announcement, require this source gate, ordinary responsive reader/links/widgets checks and exact matching PDF proof. If the native Editor route is unavailable, keep the working reader and record the precise native-source blocker; do not announce that the old source is fixed.
6. After native source passes, request the exact `/magazine` URL in Search Console and re-scrape it in Facebook Sharing Debugger through verified supported access. A sitemap submission or homepage-only indexing method does not prove either requested action. Record actual receipts and do not retry a send to compensate for indexing lag.

The Nov. 27 current artifacts and remaining native UI work are in [the issue status](../../deploy/magazine-2026/pregame-fsu/NATIVE-SOURCE-STATUS.md). No new announcement or magazine email is authorized by that handoff; the owner paused further distribution during the overhaul.

## Postgame magazine (added Oct. 11)

Build and release the postgame magazine with the recipe in LESSONS 95 (web issue, then a separate email draft behind the send governor). Read the live Magazine embed first (Lesson 92). Rankings are set after the Sunday polls.

Nov. 28 update: the generator kit for the postgame edition is `deploy/magazine-2026/postgame-fsu/` (copy file, `build_issue.py`, `make-loader.py`, `qa.mjs`; its README has the steps; PR #632 until merged). Rules learned on the Florida at Florida State issue: house style bans en dashes and curly quotes in kit copy; the bundle cap is 217,088 bytes; every hand-added live rule goes into `make-loader.py` (`COVER_RULE`, LESSONS 120); the live loader pins a commit, so never rebase or force-push that branch (LESSONS 121); the columns section lists Buddy Martin first and Franz Beard second, from posts already live (one canonical URL, one primary editorial home); a sale line in an issue's JSON is a sale surface, and the members PDF built from it must be rebuilt when the sale date changes (LESSONS 122).
