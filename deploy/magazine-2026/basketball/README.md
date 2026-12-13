# GatorBait Magazine: Gators Basketball, Dec. 13, 2026 (season issue)

A season-so-far Magazine edition for Florida men's basketball (2026-27): record and every result, five full columns, team leaders, the schedule ahead, the roster and two promo cards. Built on a branch, **not released**. **Nothing here touches Wix, sends mail or posts.** Every Wix call made while building was a read (blog query, media listing, embed GET). Jarvis releases it.

## What is in the issue (page order)

Ticker, masthead, cover (interim photo, see Cover), jump strip, **The season so far** (record tiles), **Every result** (11 games), **The columns** (5 full articles), **More from Franz Beard and Buddy Martin** (12 one-link cards), **Team leaders**, **Schedule ahead** (21 games), **The roster** (15 players), two promo cards (holiday sale, Keep GatorBait alive), reference desk footer. No football strip and no "Gators Football" label anywhere (the build refuses the word outside the writers' own columns).

Files:
- `sports-live/src/magazine-basketball.{js,css}`: the page. `sports-live/build-magazine.mjs` gained a `BASKETBALL` branch (variant `basketball`), wired like the Duke and Signing Day editions (their dark shell and skin, the pregame-standards roster table). Other variants build byte for byte as before (see QA).
- `sports-live/magazine-issue-basketball.json`: the issue (written by `build_issue.py`, never by hand).
- `sports-live/magazine-basketball.js` (the bundle, 206,122 bytes, sha256 `64e1c9e0...20f9`, cap in the build script 248 KB) and `sports-live/magazine-basketball-frame.html` (QA fixture).
- Here: `build_issue.py`, `copy.json` (the desk's words and photo picks), `fetch_posts.py` and `posts.json` (the writers' columns frozen from the published posts), `receipt.json` (read time, URLs, photo ids), `make-loader.py`, `qa.mjs`, `COVER-BRIEF.md`, `rollback/`.

## Build (from the repository root, branch `claude/basketball-magazine-20261213`)

```sh
python3 deploy/magazine-2026/basketball/fetch_posts.py            # optional: re-freeze the five columns from gatorbaitmedia.com (read-only GET)
python3 deploy/magazine-2026/basketball/build_issue.py             # reads ESPN and FloridaGators.com, writes the issue JSON and receipt.json
MAG_VARIANT=basketball node sports-live/build-magazine.mjs         # bundle + fixture; add --check to verify parity
node deploy/magazine-2026/basketball/qa.mjs /tmp/basketball-qa    # Chromium at 320, 390, 430, 1366
```

`build_issue.py` stops (lists the reason) if ESPN's record does not equal the results it lists, if points for and against do not match the scores, if any FloridaGators.com box score does not total Florida's score, if a column is subscriber-only or looks truncated, if a photo repeats, or if "Gator Country", the word football (outside the columns), dashes or curly quotes appear in the desk's copy. `--save DIR` stores every fetched file and `--dir DIR` rebuilds offline. Re-run it right before release: it re-reads ESPN and rewrites the read stamp, the record, the schedule and the AP rank, and it warns (does not stop) if the AP rank is no longer No. 9, because the cover chip and the issue week line say No. 9.

## Numbers and sources (read Dec. 13, 2026, 6:48 p.m. ET)

| Item | Source |
|---|---|
| Record 9-2, home 4-1, road 1-0, points for 894 and against 751 (81.3 and 68.3 a game, +13.0), streak W2 | ESPN `teams/57` and `teams/57/schedule`; the builder recomputes all of it from the 11 scores. Neutral-site record 4-1 is the remainder. |
| All 11 scores, dates (ET), networks, event names | ESPN schedule. Every score matches the official FloridaGators.com box score (`floridagators.com/sports/mens-basketball/stats/2026-27/<team>/boxscore/<id>`). Box score links are in the results table. |
| High scorer per game | FloridaGators.com box scores (ESPN's box scores give the same top scorer in every game). |
| Team leaders (Haugh 15.4 ppg, Chinyelu rebounds, Condon 4.5 apg; Klavzar 2.6 threes, Condon 1.5 blocks and 0.9 steals) | ESPN season leaders (`sports.core.api.espn.com/.../teams/57/leaders`), checked player by player against the box scores. Points, assists, threes, blocks, steals and double-doubles match. |
| AP No. 9, Coaches No. 6 | ESPN rankings, week 6, updated Dec. 7. |
| ESPN standing line "1st in SEC" | ESPN `teams/57` (`standingSummary`). No SEC game has been played (first one is Jan. 2 at Texas), so the page says it is a placeholder. |
| Schedule ahead (3 before SEC play, 18 in the SEC) | ESPN schedule. Times are ET from ESPN's own status text. Jan. 30, Feb. 2 and March 6 are marked "Time to be announced"; games ESPN lists with no network read "TV to be announced". Nothing was filled in from memory. Ranks are ESPN's rank for that opponent today. |
| Roster (15, head coach Todd Golden) | ESPN `teams/57/roster`, same row format as the Duke and FSU issues. |

**Source conflicts**
1. **Rueben Chinyelu rebounds:** ESPN lists 9.6 a game (106). The FloridaGators.com box scores total 104 in 11 games (9.5). The difference is the Florida State game: ESPN gives him 8 rebounds, the official box score 6 (and gives Boogie Fland 5 to ESPN's 4). The page shows 9.5 and says so on the card (official box score preferred).
2. **Georgia Tech recap and the Dec. 8 staff piece are older text.** The staff piece says "8-2 ... scoring 80.2 points a game"; it is kept as published and dated, with a note that it was written through 10 games. The cover and tiles carry the current numbers (9-2, 81.3).
3. **The brief called post `89dd4742` the "Duke recap".** It is "Florida is 8-2 and No. 9: What 10 games say about the Gators" (staff, Dec. 8), which fits the season-so-far spot, so it runs. Buddy Martin's Duke column (`94276efe`, Dec. 2) is the Duke piece in the issue; Franz Beard's Duke postgame (`dcfa2312`) and the staff Duke recap (`fa385f76`) are not in the issue (the first is a link card).

## Columns

Frozen by `fetch_posts.py` from each public post page's server-rendered body: paragraphs, subheads, quotes, bold, italics and site links only; photos, captions and the opening photo-credit line left out (the issue prints its own credits). Writer voice, bylines and original dates kept. Straight quotes (curly ones straightened). Posts run in full:

| Post | Byline | Date |
|---|---|---|
| `132684db` Aberdeen Comes Home: No. 9 Florida rolls past Georgia Tech in Orlando | GatorBait Staff (Wix author "GatorBait Staff") | Dec. 12 |
| `5255b7f9` Eight-minute barrage shows Gators how good they can be | Franz Beard | Dec. 13 |
| `d9ecfd2b` Golden: "We're further along than we were last year" | Franz Beard | Dec. 10 |
| `89dd4742` Florida is 8-2 and No. 9: What 10 games say about the Gators | GatorBait Staff | Dec. 8 |
| `94276efe` Let's Hope It's Another 89 Years Before Duke Comes Back to Gainesville | Buddy Martin | Dec. 2 |

None is subscriber-only (no pricing plan on any of them; the public page served the whole body without a sign-in), so none needed the excerpt-and-link treatment. If one is gated later, `fetch_posts.py` marks `paid` and `build_issue.py` refuses to run it in full. Twelve more Franz Beard and Buddy Martin basketball columns from Nov. 17 on run as one-link cards with the post's own excerpt (Buddy: pizza, Hunted; Franz: Vermont, perimeter rotation, Duke postgame, Duke preview x2, Milwaukee x2, West Virginia, Houston, Klavzar). "Thoughts of the Day" posts are left out because they mix football.

House-voice checker (`python3 tools/voice/gb_voice.py`): the desk's copy passes; the five columns pass except two published dateline dashes ("ORLANDO — Denzel Aberdeen came home" in the staff recap, "ORLANDO – It took..." in Franz's column). They are left as published (copy-desk fixes only, no rewrite); change both to a plain "ORLANDO" dateline only if Brenden wants the dash gone. Advisory markers (rule of three, twice, in desk copy) reviewed and left.

## Photos (all Chris Spears, credit "Photo by Chris Spears / GatorBait"; each used once)

Wix media bin, folder "2026.12.12 Fla Bball vs Ga Tech" (`a6ea1dcd661e4f76959d3d375ef203d7`, 38 images listed; frame numbers are Chris's "N of 40"), one frame from "2026.12.1 Fla Bball vs Duke" (`9abd874760a24f6b83d3f53fcf290917`). Players are named only where the jersey number matches the FloridaGators.com box score; the sideline coach frame is captioned "A Florida coach" because nothing in the file names him. Crops are chosen in the renderer (Wix fill with a focal point), so no face is cut. Duke-folder frames are small (914 x 1024 here), so that one runs only as a card photo.

| Slot | Frame | Media id |
|---|---|---|
| Cover, interim (shown whole) | GT 2, Aberdeen No. 1 | `16b519_2b22d9a62d53450781a4d960b046b05c~mv2.jpg` |
| Georgia Tech recap | GT 14, Aberdeen No. 1 | `16b519_8566e7cf675c470f9b53d0f969a66e54~mv2.jpg` |
| Franz Beard, barrage | GT 18, Klavzar No. 7 | `16b519_918e97ed9c8a4dedb5d2a29e6eaf275b~mv2.jpg` |
| Franz Beard, Golden | GT 13, a Florida coach | `16b519_17dffc892fbf4c15b84e8617d71cc3bb~mv2.jpg` |
| Staff, 8-2 and No. 9 | GT 12, Condon No. 21 | `16b519_71280387583b4fa3b2173e4d948e4166~mv2.jpg` |
| Buddy Martin, Duke column | Duke 12, Haugh No. 10 | `d3cfa5_63a0aa1341f543128a37892e6ed81ac0~mv2.jpg` |
| Leader, points | GT 15, Haugh No. 10 | `16b519_c37714d89b5d442dad11cf1927b79281~mv2.jpg` |
| Leader, rebounds | GT 32, Chinyelu No. 9 | `16b519_737e71d9998a48fdb6dc3acf1a5a5400~mv2.jpg` |
| Leader, assists | GT 38, Condon No. 21 | `16b519_eb257c3258bf4166b550f4a935e67cb8~mv2.jpg` |
| Results, Hall of Fame Series board | GT 29 | `16b519_2799fbc6bb7842579acc301319d38d89~mv2.jpg` |

None is a Sept. 26 Ole Miss frame. The cover brief names two more frames (GT 2 as the cut-out, GT 20 as the glass-panel photo); GT 2 is the interim cover, GT 20 is used nowhere in the issue.

## Cover

`COVER-BRIEF.md` is the brief for Codex (AP Mode art seat), modeled on the Florida State cover and the story-alert card. No art was made. Until it arrives the cover shows frame GT 2 whole with the headline, dek, two buttons and four chips under it (record, AP rank, last game, next game), all live text. To swap in the finished cover: upload it, then set `cover.image` in `copy.json` to its Wix id (`id`, `ext`, `width`, `height`, `alt`, `credit`; the renderer shows a portrait whole, max 520 px wide), re-run `build_issue.py` and the build. If the art carries the headline, copy the Duke edition's approach (hide the live headline) in `magazine-basketball.css`; ask before doing it.

## Promo cards

The renderer supports a promo slot (two cards, `issue.promo`), in the same dark card style as the rest. Copy is as supplied: holiday card "All Access is $49 your first year" with code HOLIDAY49, renews at $99 a year, ends Dec. 31; support card "Family-run Gators coverage since 1979", a gift of any size keeps the GatorBait name alive, details on the pricing page. Both link to `/pricing-plans` (the pricing page path used across the repo's docs). No Venmo, Zelle or other payment detail appears. **Not verified:** that coupon HOLIDAY49 and the $49 and $99 prices are live and current. Jarvis should confirm the coupon and the prices on the live pricing page before release, and the sale copy is dated Dec. 31 only (no weekday).

## QA

- `MAG_VARIANT=basketball node sports-live/build-magazine.mjs --check`: current.
- **Other variants unchanged:** `vanderbilt`, `kentucky`, `fsu` and `duke` built before and after the script change give identical sha256 for the bundle and the fixture (compared, then the rebuilt copies were reverted; the committed older bundles of those editions are already stale against the current script on `main`, as the Duke README notes, and were not touched). `python3 sports-live/check-magazine-parity.py` passes (6 of 6); `test-magazine-contracts.mjs` and `test-magazine-topic-guard.mjs` pass.
- `qa.mjs` (Chromium, real Wix photos and Google Fonts): at 320, 390, 430 and 1366 px: no horizontal scroll or overflow, all sections present, one h1 ("Gators Basketball"), 10 of 10 photos loaded and none repeated, story and leader crops fill their boxes exactly, fonts are Barlow and Barlow Condensed only (no other family on any text node), no dead anchors, tap targets 40 px or taller (the shared masthead home link excluded; it is the same component as every edition), body text 15.5 px or larger, 11 result rows, 21 schedule rows, 15 roster rows, each column's rendered length equals its frozen text, every article link once, no football or Gator Country text, no console errors.
- Not done: no check on a real phone, no live check (nothing is live), no Game Center check (this edition carries none of the Game Center mount ids; the build refuses them).

## Release (Jarvis only). Do not release without the controller's go

Target: existing Magazine embed `1dd74333-ee02-40da-9c93-cf8fd787c129` (read Dec. 13: revision 197, name "GBM - Magazine Live Issue v9 (rotating edition: Florida-FSU postgame)", enabled, HEAD, `loadOnce` false, category `ESSENTIAL`, currently the National Signing Day edition pinned at `3c478e6c6137974c790a8862c1daac129aeb8e57`, bundle `sports-live/magazine-signing.js`). The GET showed no `scope` or `pageFilter` field; re-send exactly what the GET returns for every field except `embedData.html`.

1. Land the work on `main` with a **merge commit** (never rebase or force-push a branch that holds a live pin; LESSONS). Take the full 40-hex SHA of a commit that contains `sports-live/magazine-basketball.js`.
2. Optional but best: swap the Codex cover into `copy.json`, re-run `build_issue.py` and the build, commit, and pin that commit (see Cover). Re-running `build_issue.py` also refreshes the numbers; if it warns that the AP rank changed, update the cover chip and week line copy first.
3. `python3 deploy/magazine-2026/basketball/make-loader.py <sha> > /tmp/basketball-loader.html`. It prints the loader (dark splash, eight-second fallback; only the two pins, bundle name and marker comment differ from the live shape, about 2,780 characters; the cap is 15,000) and on stderr its length, fingerprints, the bundle's size and sha256 at that commit, and the CDN check. It refuses a commit that lacks the bundle (`--no-git-check` skips that). If `cdn.jsdelivr.net` answers 403 "Package size exceeded", re-run with `--host fastly.jsdelivr.net` (or `gcore.jsdelivr.net`, `rawcdn.githack.com`) and check the bytes on that host.
4. `curl -sS <URL printed in step 3> | sha256sum` must equal the printed sha256.
5. GET the embed again and save the live HTML as the real rollback (`rollback/1dd74333-rev<N>.html`); `rollback/1dd74333-rev197.html` only records what was live when this was prepared (the Signing Day loader). Abort if the revision is no longer 197 and you did not expect it, or if the HTML fingerprint is not the saved one.
6. Guarded in-place PATCH at the current revision, changing only `embedData.html`, category `ESSENTIAL` re-sent, name and everything else as read; no site publish.
7. Verify live at 390 and 1366 (and 320): `#gbm-magazine-page.pg[data-issue="2026-12-13-gators-basketball"]` exactly once, one h1 "Gators Basketball", the ticker reads Florida 9-2, 11 result rows, 21 schedule rows, 15 roster rows, five full columns, ten photos, no horizontal scroll, the splash and eight-second fallback still present in the loader. A rendered check of the page the way a phone sees it is the receipt; "fixed" is not.
8. Rollback: PATCH the saved pre-release HTML back at the then-current revision (same guard, `ESSENTIAL` re-sent). The Signing Day bundle at `3c478e6c` stays on the CDN.
9. Post the receipt in #34. Counts only; no dollar figures or subscriber data in public places. After the swap, also update anything that names the live edition: the `/magazine` page SEO and share card (see `deploy/story-alert-magazine-card-20261203/README.md`, "When the Magazine edition changes") and the story-email Magazine card. This build did not touch either.

## Limits and open items

- Cover art is a brief, not art; the interim cover is the photo with live text.
- Dashes in two published datelines (above) are the writers'.
- The Houston-game "Players Era 8" and other event names are ESPN's event labels.
- Opponent ranks come from ESPN's `curatedRank` and are labeled "as ESPN shows". They can move before the games.
- Firecrawl was called once by mistake early on (one ESPN schedule fetch) before it was clear that plain `curl` reaches ESPN, FloridaGators.com and gatorbaitmedia.com from this container; no more were made. Standing order (Nov. 8): do not use Firecrawl.
