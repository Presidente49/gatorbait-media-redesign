# Post pipeline v2

Builds on the single post pipeline in `docs/jobs/post-pipeline.md` (Jarvis, PR #718, branch `jarvis/post-pipeline-20261206`; not yet on main) and on what the desks ran from Oct. to Dec. Roster: [TEAM](TEAM.md). Approvals: [AUTONOMY](AUTONOMY.md). Improvement loops: [PEER-LOOPS](PEER-LOOPS.md).

## What worked (keep), with source

| Step | What | Source |
| --- | --- | --- |
| 1 Intake | Find the filing (Gmail, Drive, staff request); already on the site means do nothing; one canonical post per angle | `skills/gatorbait-newsroom-intake`, `docs/jobs/newsroom-desk.md`, post-pipeline.md |
| 2 Facts | Every stat from ESPN JSON or FloridaGators.com; on-the-record coach and player quotes are sources; record each fix | `skills/gatorbait-writer` Steps 1-2, START-HERE standing order 4 |
| 3 Voice | HOUSE-VOICE-CHECK tells table plus `gb_voice.py` on headline, deck, body, excerpt, captions | `skills/gatorbait-writer/references/HOUSE-VOICE-CHECK.md` |
| 4 Cover | Media-bin photo first (Chris Spears, credited), else a new composition; crop checked at 390 | START-HERE "Brand look", standing order 5, post-pipeline.md |
| 5 SEO | Title, description, OG and Twitter, alt with credit, keyword in title, slug, first paragraph | `skills/gatorbait-writer/references/SEO-ROUTINE.md`, `automation/after_action.py` |
| 6 Publish | Under the writer, or Brenden Martin for staff pieces; the new-post automation `e4ff0da9` fires the email; never toggle it | writer skill Step 7, newsroom-desk.md |
| 7 Verify live | Cache-busted public page: byline, one lead image, drop cap, full ending | `skills/gatorbait-publication-qc`, LESSONS-DIGEST "Publishing and Wix" |
| 8 Receipt | Link, sources, fixes, checks, rollback in #34 | START-HERE section 6 |
| 9 Social handoff | Exact title, URL, cover, tagged Facebook-group post with utm slug; PREPARED to VERIFIED | `skills/gatorbait-muse-handoff` |
| 10 Measure and learn | GA4 at 24 hours; one "learned:" line; repeats become a LESSONS-DIGEST line | `docs/LEARNING-LOOP.md`, `docs/learning/` |

## What changes in v2

1. **Parallel, not serial.** At intake Jarvis starts three read-only agents at once: research (facts and line-ref fact list), design (cover brief), and a QC pre-check of the template. Only Jarvis writes to production.
2. **Cover decided at the start.** The design desk picks the cover during intake, against the newest eight covers and the shot list, so the cover never blocks publish at the end. Today's misses (template cards on the bowl story, a Duke photo on a Vermont cover, FSU colors on a Nebraska cover) all came from picking the cover last.
3. **Pre-built shot lists.** Before each game or event the design desk lists cleared photos from the media bin by event (Chris Spears folder first) with credit lines and "used on" notes, so a cover is a lookup. Re-list the folder before locking a pick; he keeps adding.
4. **Fact-check list with line refs.** The copy desk returns a table: paragraph and line, claim, source URL, value, status. QC and Jarvis check the table, not the whole story again. A stale "As of" date is a table row.
5. **Cover and SEO gate before publish** (section above), then **QC gate at 390, 430 and 1366** (320 when relevant) on the public page, cache-busted, before the receipt. A different agent than the one that published runs it.
6. **GA4 read at 24 hours and 7 days** (Windsor, property "Gator Bait Media") by the data desk, logged to `docs/learning/<desk>.md`, feeding the next cover and headline choice.
7. **The "one more" retro.** After every story each desk adds one line, "one more: the single thing the next story does differently". Two of the same line is promoted per LEARNING-LOOP section 4 and checked by [PEER-LOOPS](PEER-LOOPS.md).
8. **Unblocked publishing.** A publishing agent stuck on a permission prompt is reported once to Brenden and not worked around (AUTONOMY section 7). Posts left unpublished for hours is a tracked miss.

## Pre-publish cover and SEO gate (Dec. 18, 2026)

Owner direction, Brenden, Dec. 18: a story ran the wrong game's photo (Dec. 14 Bethune-Cookman on the Dec. 17 Norfolk State recap), a column cover cut the head off, and "these are things we should be checking before we post." Nothing publishes, and no email-firing publish happens, until every line below is PASS or carries a written reason. An in-place fix afterward is an `UPDATE_PUBLISH` (no new email, `firstPublishedDate` unchanged), but it is a miss to log.

Run `python3 tools/cover-gate/cover_gate.py <slug>` on the live post (add `--draft FILE` with the draft JSON for alt text, credit, excerpt and tags). It checks the public page and the public feed; it cannot replace looking at the cover.

1. **Right game.** The cover shows the game, player or subject of this story: same date, opponent and venue as the story. Check the photo's own caption or filename and the jersey number against the ESPN roster. A press-conference frame or a photo from another game is not a cover for this recap.
2. **Not repeated.** The cover is not among the newest 22 published covers, by media id and by the underlying photograph. A new media id, a different crop or a re-export of the same frame is the same photo. Compare visually when the script is unavailable.
3. **Head room.** Look at the cover at the 16:9 card and post crop (object-position center 30%), at the Latest strip thumbnail, and at the 1:1 and 4:5 share crops. Heads and faces are fully in frame with space above them. A portrait photo (taller than 4:3) gets a pre-cropped 16:9 derivative with the head placed first; never upload a tall frame and rely on the center crop. A subject at the far edge of a wide frame may clip in the square and 4:5 crops: pick a more centered frame or record the exception.
4. **Alt text and credit.** Alt text names who and what, the game and date, and the credit ("Photo by Chris Spears, GatorBait Media" or "Photo courtesy of the University of Florida (UAA)"). The credit also rides in the first line of the body as on sibling posts. Never a headline copied into alt.
5. **Native cover.** `media` set with id, width, height and `displayed: true`; no `heroImage` (Lesson 129); the file is `READY` in the Media Manager. `og:image` and `twitter:image` on the public page point at the cover (Lesson 108).
6. **SEO fields.** SEO title 60 characters or fewer (the text before " | GatorBait"; keep the headline's personality but put the focus keyword near the front, `SEO-ROUTINE.md`); meta description and excerpt 120 to 160 characters with one concrete fact and no ellipsis; slug lowercase words and hyphens, set before first publish; category and 3 to 5 tags; internal links per `SEO-ROUTINE.md`.
7. **Structured data.** The public page carries `NewsArticle` JSON-LD with an `image` and a `datePublished` (Wix emits it from the post; empty image means the cover is not attached properly).
8. **Publish date honest.** The date is the real first-publish time. A metadata or cover edit never re-dates a post; an update goes through `UPDATE_PUBLISH` on the existing post, not a new post, and a duplicate-title query runs right before any create (Lesson 132).
9. **Public check.** Cache-busted page at 390, 430 and 1366: cover visible once, head in frame, no duplicate opening photo, byline separate from the photo credit, full ending present.

What the script does and does not prove: it proves what the public page and feed serve (ids, tags, lengths, structured-data presence, photo repeats and detected faces). It does not prove who is in a photo, that the caption is right, Google News inclusion, indexing, or how the Wix app looks.

## Step order in v2

Intake -> (parallel: facts + fact list, cover, QC pre-check) -> copy desk and voice -> SEO -> **cover and SEO gate** -> second-key check (QC approves, AUTONOMY) -> Jarvis publishes -> live QC at 390/430/1366 -> #34 receipt -> social packet -> GA4 at 24 hours and 7 days -> one more.

## Game-day timeline

| When | Step | Desk |
| --- | --- | --- |
| T-48h | Preview story, injury and availability report, shot list, matchup card | Newsroom + copy desk; design desk (cover, shot list) |
| T-3h | Pregame post with confirmed kickoff, Watch link on show video, band to game-day mode, weather module | Game-day desk; Jarvis writes the band |
| Live | Band with live score; no live blog unless asked; Buddy Martin Show 8:58 p.m. post when it is a show night | Game-day desk |
| Final + 30 min | Quick recap from ESPN, score and stats; editor's note that fuller coverage is coming | Game-day desk, copy desk checks |
| Final + 2 h | Postgame magazine (web issue and members PDF from the same frozen JSON, send governor before any email) | Newsroom + design desk; Jarvis |
| Sunday | Roundup, Game Week Card, poll-based rankings only after the polls post | Newsroom, design desk |
| Monday | Presser story from the UF transcript (verified quotes, UF video embedded), injury check, band update | Newsroom + copy desk |

Sources: START-HERE section 5, `docs/jobs/game-week.md`, `deploy/gameday-20261127/README.md`. Postgame target is within 45 minutes of the final.

## Writing style card

- **Voice:** reporting first, GatorBait personality, wordplay in headlines ("Baugh Game"). Lede carries the result and the reason; the closer never restates the score (next opponent, date, TV, or a sourced quote). Cut the tells in [HOUSE-VOICE-CHECK](../../skills/gatorbait-writer/references/HOUSE-VOICE-CHECK.md): throat-clearing, stakes inflation, empty intensifiers, three-short-sentence points, "not X but Y", dash splices, ellipses, restating closers.
- **AP style:** "Sept. 12", "5:30 p.m. ET", numerals, "said", "No. 20 Florida". Straight quotes. Real rich formatting. Barlow only.
- **Facts:** ESPN or FloridaGators.com; recruiting may credit On3, 247Sports, Rivals by name ([RECRUITING-DESK](../../skills/gatorbait-writer/references/RECRUITING-DESK.md)). Fresh numbers only. Never cite or link Gator Country.
- **Bylines:** writers publish under themselves; staff and agent pieces under Brenden Martin's member, never member `16433bab`; Chad Ritch is not staff; recruiting is GatorBait Staff.
- **Covers:** real photo first, credited "Photo by Chris Spears"; otherwise a new composition on the gator-scale background; no repeated photo; nothing celebratory on a loss; no Ole Miss (Sept. 26) photos.
- **What Brenden hates:** machine-sounding copy, ellipses, template cards, flat navy, stale numbers, a story that is wrong after he asked, being asked for routine OKs, agents blocked waiting for him. Read on a phone: short, plain, action first. Never say "fixed" until verified.
- Full text: [START-HERE section 4](../START-HERE.md), [LESSONS-DIGEST](../LESSONS-DIGEST.md), [LEARNINGS](../../skills/gatorbait-writer/references/LEARNINGS.md).
