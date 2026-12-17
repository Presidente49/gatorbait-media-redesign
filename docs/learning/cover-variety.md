# Loop: post covers and art (from Dec. 6, 2026)

**Hypothesis.** Real media-bin photos first, graphics that do not look alike, and recurring art only for real series make the site look current and make shared stories get clicked.
**Metric.** Of the newest 12 post covers: share that are real credited photos, number of distinct graphic templates, and any resolution or crop problems. Baseline: the competitor look audit (Dec. 6).
**Pass/fail.** Pass: at least 8 of 12 covers are real photos, no more than 2 graphics share a template, zero cropped faces or text. Reviewed every Sunday.
**Change one thing.** 1) cover rule enforced before publish; 2) retire the tired template; 3) one recurring series look (Recruiting Notebook, GatorBait News); 4) Chris Spears photo requests for gaps.
**Cover specs (from the Dec. 6 competitor audit).** 16:9, 1600x900 or larger; no pillarbox or blurred fill (reframe portraits with the face in the upper third); no more than one press-room shot in any six covers (ask Chris Spears for action, sideline, tunnel frames); no photographer watermarks; keep the score card, Recruiting Notebook and Buddy Martin Show art as recurring series and retire generic text-on-blue graphics that duplicate them.
**Next site fixes (need a design pass and a homepage/post-template change):** desktop hero photo fills the card width (near-square photos show as a narrow strip); trim the ticker and tab row on mobile story pages so the cover shows on the first screen.
## Log
- Dec. 6 audit (SI, Hail Florida Hail, Alligator, ESPN loaded; 247Sports and On3 blocked): our brand graphics are more distinctive than any peer; the gap is photo handling. Of our newest 12 covers: 3 graphics (3 different templates), 9 photos, 3 reuse one UFHealth press-room backdrop, 2 portraits on blurred pillarbox, 1 near-square, 1 photographer watermark; all 1280x720 or larger.
- Dec. 6: rule recorded (PR 716); competitor audit started.

## Log (Dec. 6, evening)

- Dec. 6: the ReliaQuest Bowl story first shipped with a template card, which Brenden rejected ("worst graphic I've ever seen"). Swapped to a Chris Spears game photo, then a photo plus the official bowl logo. Rule reinforced: news covers are real cleared photography or Codex art with a new composition, never a repeated template card. Opponent-colors check: every frame in the bin is Florida vs. Florida State, so say so and do not caption it as a Nebraska photo.
- Dec. 6: both cover swaps set the media url but not the id, so the feed item lost its image and the homepage lead rendered blank until the id and url were set together (render-qc caught it). Always set id AND url, then check the homepage lead at 320 and 390 after any cover change.
- Dec. 6: an art request without a follow-up check sat unseen. Every art request now goes in docs/team/art-requests.md and is checked each hourly sweep; Codex wakes Jarvis through PR #723.

## Log (Dec. 13)

- Dec. 13 weekly read: newest 12 live covers are 12 of 12 real credited photos (Chris Spears, UAA, game action), 0 template cards, 0 cropped faces or text. Pass line (8 of 12 real photos, 2 or fewer same-template graphics, zero bad crops) met. First clean cycle; one more clean cycle closes the loop.
- Dec. 13: new standing order recorded in docs/START-HERE.md (cover photo order): game action first, coach sideline second, podium or press-conference only for press-conference stories, Notebook card last. Eight covers swapped to game photos today; both id and url set on each.
- Dec. 13 watch item: the FSU bin (88 frames) now carries five covers. Frames are all different, but pull Georgia Tech and Duke frames for basketball stories and rotate football frames so no two football stories share one.
- Dec. 13 open template issue: basketball stories still show the "Gators Football" label and football strip. Needs the Wix Editor; Brenden's yes not needed, a Mac-session item.

- Dec. 14 read (newest 12 live posts): 12 of 12 real credited photos, 0 template cards, 12 different image files, no bad crops seen in alt text or renders. Today's Notebook cover is a Chris Spears FSU game-action frame (41 of 88), not the Notebook card. Pass line met for a second cycle in a row: loop closed. Keep the standing cover order and the watch item (rotate football frames, pull Georgia Tech and Duke frames for basketball).

## Log (Dec. 16)

- Dec. 16: first run of the owner's rule that the desks recommend the picture, Wix media bin first. For the Morning Column the copy desk recommended frame 25 of the Chris Spears Florida State set (Nos. 13 and 12 set before a snap, a ReliaQuest board behind them) and the intake desk recommended frame 29 (the kicker). Both named frame 64 (an interception return) as the other action choice. Jarvis took 25 because it shows the player the column ends on, Jadan Baugh, and the bowl sponsor's board. Known cost: it is a pre-snap frame, like the Dec. 14 cover (frame 41).
- Dec. 16: the day's other cover is frame 38 on the Recruiting Notebook (Nos. 85 and 9 in the end zone). Two covers, two different frames, both real credited photos. The Florida State set now has 26 of its 88 frames used as covers.
- Dec. 16 near miss: ESPN's roster lists one No. 3 (a cornerback), but ESPN's box score for the game shows a receiver wearing 3 returning punts. The roster also has two No. 6s, two No. 12s and two No. 13s. Rule: name a player in a cover from the jersey, the side of the ball and that game's box score together. The roster alone is not proof.
- Dec. 16 change one thing: the picture brief sent to the desks carries the game's box score beside the roster, so a shared number is settled before a name goes in the alt text.
- Dec. 16, 8:10 p.m.: Eddie Gilley's playoff column moved off the Signing Day podium frame (a press shot on a column that is not about a press conference) to Florida State frame 64. The player is named from the jersey (No. 6), the side of the ball and ESPN's box score together: J'Vari Flowers had two interceptions; the other No. 6 is a receiver. 27 of the 88 frames are now used as covers.
- Dec. 17: the Notebook cover is Florida State frame 31, a gang tackle, with no player named. Two Jacksons wear No. 7: the white "JACKSON 7" in frame 45 is on an offensive play, so it is tight end Amir Jackson, not linebacker Ty Jackson. No unused frame shows Ty Jackson or Aaron Chiles (No. 8) clearly on defense. 28 of the 88 frames are now used as covers.
- Dec. 17 miss, caught by Brenden at 8:02 a.m.: Franz Beard's Thoughts of the Day went up at 7:33 a.m. (not by Jarvis) with a portrait cover, 2656 x 3984. The front page draws the lead in a 16:9 box, so it showed two basketball players from the neck down. His words: "I can't even see the players heads. Look at the front page. It's a 16 x 9 crop." Fixed at 8:07 a.m. with a 16:9 cut of the same photo (`deploy/cover-crops/`).
- Dec. 17 rule: a cover is 16:9, or cut to 16:9, before it goes on a post. The front page uses four boxes: a 16:9 lead on phones, a wider lead on desktop, a "From the desk" strip about 2.7 times as wide as tall, and a small 16:9 thumbnail. Heads kept between about 19% and 80% of the crop's height show in all four. Simulate the four boxes before the upload.
- Dec. 17 change one thing: every publish and every cover swap ends with a look at the front-page lead on a phone, as a picture, not as a list of fields. A check that only reads "cover drawn, no overflow" passes a headless photo.
