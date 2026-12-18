# Peer loop: Copy desk (reviewer: Publication QC)

First cycle, Dec. 11, 2026. Baseline set here; no numbers invented. Sample: the five Dec. 11 outputs (Franz "Thoughts of the Day", Jayden Woods story, Recruiting Notebook 6e3ad8cc, volleyball recap, Buddy Martin Show live post).

## Log

- 2026-12-11 MISS: duplicate Franz post. The writers portal auto-published at 12:45:18Z; the copy desk published its own copy at 12:46:18Z after a 12:40Z check. Two story emails went out. Cause: no re-check between "not on the site" and publish.
- 2026-12-11 MISS: Franz copy carried errors a desk check caught (Georgia Tech 6-4 should be 7-4, Florida No. 3 should be No. 9, "12 noon", "HBC"). Fixed in the kept copy. The schedule block still has AP ranks that do not match ESPN; flagged, not changed.
- 2026-12-11 MISS: Woods cover showed the wrong player (it did not show Woods). Swapped to the Chris Spears FSU photo with credit line.
- 2026-12-11 MISS: volleyball recap named the arena for a Thursday match and carried an editor's note. Both removed; Saturday final time and venue checked against ESPN.
- 2026-12-11 WIN: Recruiting Notebook stayed to two-outlet facts; where heights conflicted (Braden Smith 6-3 vs 6-4) the story left height out.

## Change one thing (this cycle)

Copy desk run prompt: **re-query the blog for the same title or slug immediately before every create and every publish; if a post exists, edit it instead.** (Already in the routine text as of Dec. 11; the record is here.)

## Next cycle

Re-sample the next five outputs. Score: duplicates (target 0), stat errors found by QC after publish (target 0), cover mismatch (target 0). Close the loop after two clean cycles.

## Log (Dec. 13)

- Dec. 13 sample: duplicates 0 (every create re-queried the blog first). Stat errors found by QC after publish: 1 (Franz column halftime score 45-37 should be 45-38, plus a "kenpo" typo; fixed in place, no email). Cover mismatch 0 after the cover swaps. Georgia Tech recap: ESPN and FloridaGators.com disagreed on four numbers; we used ESPN's box score or dropped the number.
- Dec. 13 rule added: when sources disagree, prefer the official box score and name the source in the #34 receipt (Brenden, Dec. 13: FloridaGators.com and other established sources count; never Gator Country). Cycle not clean (one post-publish error), so the loop stays open.

## Log (Dec. 14)

- Dec. 14 sample: duplicates 0 (blog re-queried by title before the Notebook create). Stat errors found by QC after publish: 0 (every number read from ESPN or FloridaGators.com the same morning and named in the receipt). Cover mismatch 0. Writers-portal sweep found nothing new in Gmail or Drive, so nothing was held. Clean cycle 1 of 2; the loop stays open until a second clean cycle.

## Log (Dec. 15)

- Dec. 15 sample: duplicates 0 (Buddy Martin's playoff column `b7d12040` was checked against the blog twice in the publish call; the 2:07, 5:07 and 8:07 p.m. ET sweeps found nothing filed). Stat errors found after publish: 0. Style errors found after publish: 3, all on the women's basketball recap `923a97cf` ("Coach Reiss" on first reference, a stray space inside a quotation mark, "three-point"), fixed in place with no email after a full fact check against FloridaGators.com, the Bethune-Cookman box score and ESPN. That recap went up from the owner account at 7:33 a.m. ET with no scope or receipt on #34, so the desk met it only after it was live.
- Dec. 15 MISS: the desk filed Buddy's column "as on his last column", and his last column was filed wrong. The afternoon public QC found his eight columns since Dec. 10 under "Franz Beard - Blog". All eight moved to Buddy's Blog plus Gator Football. Rule: set a columnist's category by its id (Buddy's Blog is `d87d6b50-11d3-494d-97cd-aad63680bc49`), never by copying the previous post.
- Dec. 15 open: the owner account re-published `b7d12040` at 1:18 p.m. ET, two hours after the desk's publish. What changed has not been read. Read it at the next sweep and note it here.
- Cycle not clean (one desk miss, three post-publish style fixes on a post the desk did not handle), so the clean count goes back to 0 and the loop stays open. Change one thing: before any publish, read the category ids on the draft against the writer's own category, in the same call that checks for duplicates.

## Log (Dec. 16)

- Dec. 16 sample: duplicates 0 (the Notebook create and the Morning Column create each re-queried the blog and the drafts in the publish call). Stat errors found after publish: 0 at the time of writing. The 8:07 a.m. ET sweep found nothing filed by a writer.
- Dec. 16, first Morning Column (agent-written, so the full claim check): the desk checked every row of the writer's fact list against ESPN read that morning and changed ten things before publish. The ones that would have been errors in print: a report dated Tuesday that ESPN first posted Monday night; sourcing credited to the wrong ESPN reporter; a 24-team playoff described as coming when ESPN had reported it as official on Nov. 9; "Washington moved" for an act of Congress. It trimmed three opinion lines and kept one. Voice check passed.
- Dec. 16 UNCONFIRMED by the desk, closed by Jarvis: the three internal links. The live site answered curl with a bot check, so the desk could not load them. Jarvis opened each in the installed browser before publishing.
- Dec. 16 FLAG: the desk found two byline rules. `docs/START-HERE.md` and `docs/team/PIPELINE.md` say agent-written pieces run under Brenden Martin's member; `docs/jobs/post-pipeline.md` and every staff post since late November use GatorBait Staff. The column ran under GatorBait Staff, as the Notebook does. The files need one answer.
- Dec. 16 one more (the desk's own line): open the full ESPN story behind every feed headline before filing, and date the claim by when the story was first posted.
- Clean cycle 1 of 2, if the 24-hour read finds no error on today's two posts. Change one thing: the desk brief names the installed browser as the way to read our own site, because curl is now challenged.
- Dec. 16, 8:07 p.m. pass: Eddie Gilley's "The CFP is here!" went up through the site owner's login at 4:28 p.m., seven minutes after he filed and before the desk saw it. The desk held at 5:07 p.m. because the draft showed unsaved changes. At 8:10 p.m., with the draft equal to the live post, it applied 17 AP-style fixes, the photo credit and a new cover in one guarded update. His rankings, his argument and his source line were not touched. Two questions stay with the writer: his rankings differ from ESPN's public tables, and the last line promises a UF comparison that is not in his file.
- Dec. 16 one thing learned: a page check that reads the byline as "by <name>" from the page text picks up the photo credit once the credit says "Photo by". Read the byline from the post's member id, or from the byline element.
- Dec. 17, 8:07 a.m.: a writer's column was live with a portrait cover before the desk's first pass of the day. The desk's check of a writer-published post now starts with the cover: its width divided by its height must be between 1.6 and 1.9, and the front-page lead is viewed on a phone. A cover outside that range is cut to 16:9 and swapped in with a guarded update; the writer's words are not touched.

## Log (Dec. 17)

- Dec. 17, 8:07 a.m. pass: Franz Beard's "Thoughts of the Day" went live at 7:33 a.m. from another desk, 10 minutes after he filed and word for word from his Doc. The desk's pass at 8:22 a.m. made 45 fixes in one guarded update and turned his five day labels into subheads. The ones that were errors in print: 15 team records in the weekend game lists that were one game out of date (two contradicted his own Wednesday scores), a Florida portal line with eight names where our tracker has 10, a Mississippi State player listed twice, "Karl Hesse", "PTSA" and "diffuse". Every score, stat line and ranking he wrote matched ESPN. His wording was not touched.
- Dec. 17 one thing learned: in a schedule list, check each team's record against the column's own scores and against ESPN's scoreboard for the two days before. A list typed early in the week is stale by midweek. One ESPN scoreboard call per day covers every team in it.
- Dec. 17 caution: ESPN's record field can disagree with its own schedule (LSU read 10-0 with 11 wins listed). When the writer's number matches the game-by-game count, leave it and say so in the receipt.
- Dec. 17 caution on the page check: a case-blind search for old strings reports "adidas" and "Federal court" as still there after they became "Adidas" and "federal court". Match case when the fix is a capital letter.
- The clean count does not move: the desk did not see this post before it was live. The open item is the same as Dec. 15 and 16. Writer columns go up before the desk's pass, with no scope line on #34.
