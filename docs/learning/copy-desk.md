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
