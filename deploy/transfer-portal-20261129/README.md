# Transfer Portal tracker (built Nov. 29, 2026; not deployed)

Brenden, Nov. 29: "Transfer portal as well, which is the next thing is a transfer portal tracker. It goes with recruiting… it's money."

This adds a **Transfer Portal** section to the existing Recruiting Desk tracker (`/recruiting`, embed `334a3a8d`). Nothing on Wix was created or changed to build it. No post, email or issue comment was made.

## What changed

- **Data: `recruiting/portal.json` (new).** Covers Florida football and men's and women's basketball for the 2026-27 cycle. As of Nov. 29: **0 leaving, 0 coming in, 0 targets**. Every window, note and row carries a source URL and read date.
  - **Window dates, primary source:** NCAA Division I Figure 13-1, "Notification of Transfer Windows" (PDF created Oct. 8, 2026), read Nov. 29.
    - Football (FBS): Jan. 4-13, 2027.
    - Men's basketball: April 6-20, 2027.
    - Women's basketball: April 5-19, 2027.
    - The NCAA's Oct. 7, 2026 release agrees for football ("a 10-day window beginning the first business day following Jan. 1").
    - The postseason and head-coach exceptions were not read from a primary source: the NCAA legislative database returned 403. They are not shown.
  - **Status notes:**
    - 247Sports' Florida 2027 football portal page showed 0 outgoing and 0 incoming (page updated Nov. 29, 10:04 a.m. CST).
    - In a Gainesville Sun story (Nov. 17), Sumrall said he wants to add 10 to 12 "difference makers" from the portal.
  - **No target is listed:** no outlet read names one. SI's Nov. 24 running-back piece says none of its names is a confirmed Florida target.
  - **Could not be read:** On3 (403), FloridaGators.com rosters (403), NCAA legislative database (403).
- **Validation: `tools/recruiting/validate-portal.mjs` (new).** It applies the same rule lists as `validate.mjs`, which now exports them.
  - Every row and note needs a source URL and read date, and dates must be real and not after `asOf`.
  - No Gator Country, and no private fields (the same private-key list as recruits).
  - No ranking in a note, and no "citing".
  - A row's `basis` decides `verified`: the player's own post (needs an X/Instagram/... URL), the school (needs FloridaGators.com), or two outlets (needs two different hosts) mean verified. One outlet means "Reported, unconfirmed".
  - Incoming `Signed`/`Enrolled` needs a FloridaGators.com source.
  - Window dates only from the NCAA or FloridaGators.com; otherwise null with a note.
  - `meta.counts` must match the rows.
  - A note marked `empty: true` cannot sit beside rows of its sport.
- **Page: `sports-live/src/recruiting-tracker.{js,css}`.** The tracker reads `portal.json` from GitHub Pages the same way it reads `recruits.json`. The validated snapshot is inlined as the fallback. Live data is refused if invalid, older than the snapshot, or flagged as a fixture.
  - **Section layout:** `<section id="portal">` holds:
    - the heading;
    - one summary line ("As of Nov. 29: 0 leaving · 0 coming in · 0 targets");
    - the window line, or "Window dates not yet confirmed.";
    - three closed groups: Leaving, Coming in, Targets. Each holds cards (name, position, eligibility, status/destination or previous school, ratings with service and read date, sources, read date) or its notes.
  - **Placement:** it sits under the class summary in the same stack, so it is the left column at 1180 px and up. A portal group that opens moves only what is under it.
  - **Deep link:** `/recruiting#portal` (or `?portal`) scrolls to the section once, after the tracker is drawn and Barlow has loaded, 8 px under any fixed site header. It opens nothing, and it leaves a reader who has already scrolled alone. The browser's own `#portal` scroll lands in the same place.
  - The first paint still waits at most 400 ms for both feeds and draws once.
- **Bundle:** `sports-live/recruiting-tracker.js`, rebuilt: 90,536 characters (cap 150,000), build `b9ff64d8`, ASCII. **The Wix loader is unchanged.**

## Height budgets (raised, measured)

The section is a heading, one summary line, two lines of window dates and three 44 px groups.

- **390 px:** the section measures 234 px plus a 14 px gap, so the tracker went from 1,128 to 1,376 px. The budget rises from 1,170 to **1,400**, and the first story now starts within about 1,830 px of the page top (was 1,600).
- **1366 px:** the section shares the left column, which becomes the taller one, so the tracker went from 530 to 663 px. The budget rises from 626 to **670**, and the first story now starts within about 1,144 px (was 1,100).

There was no layout that kept the spec'd summary line, window line and three groups inside the old budgets. The QA comment records the arithmetic.

## Tests and QA (all pass, Nov. 29)

- `node tools/recruiting/validate.mjs` and `node tools/recruiting/validate-portal.mjs`: ok.
- `node tools/recruiting/build-recruiting.mjs --check`: current.
- `node --test tools/recruiting/test-recruiting.mjs tools/recruiting/test-portal.mjs`: 20 of 20. Failure cases mutate `tools/recruiting/fixtures/portal-sample.json`. Those rows are fictional with example.com sources; the build and the page both refuse that file as data.
- `PLAYWRIGHT=/opt/node-tools/node_modules/playwright node tools/recruiting/qa-recruiting.mjs deploy/transfer-portal-20261129`: ok. It covers:
  - 320, 390, 430, 1366 and 1920 px: overflow 0, Barlow and Barlow Condensed only, all 18 groups closed, budgets at 390/1366.
  - Every group opened by keyboard: it moves only what is under it, straight down, and closes back exactly.
  - Open all touches no portal group.
  - The `#portal` deep link lands 8 px under the top at every width and scrolls once.
  - The fixture's rows draw at 320/390/1366 (3/2/1 cards, badges, newest first, empty-list notes hidden beside rows) without overflow or jumps.
- Also checked once outside the suite: the bundle injected after `load` under a fixed 94 px header lands the section at 102 px and stays.
- Screenshots (real data) in this folder:
  - `tracker-390-top.png` and `tracker-1366-top.png`;
  - `tracker-390-full.png` and `tracker-1366-full.png` (the tracker element);
  - `portal-390.png` and `portal-1366.png` (after the deep link);
  - `portal-390-open.png` and `portal-1366-open.png` (Targets open).

## Updating portal.json

1. **Read first.** Read the sources that day. A move is listed only on:
   - the player's own post (`basis: "player"`, with the post URL in `sources`);
   - Florida (`"school"`, a FloridaGators.com URL);
   - two named outlets (`"two-outlets"`).

   One outlet's report may be listed as `"one-outlet"` with `verified: false`, so it shows "Reported, unconfirmed". Never Gator Country. Football and basketball facts only, no private detail.
2. **Write the row.**
   - Fields common to every row: `sport`, `name`, `position`, `eligibility`, `status`, `statusDate`, `basis`, `verified`, `sources`, `readDate`, optional `publicNote` and `ratings` (`service`, `rating`/`transferRank`/`positionRank`, `readDate`, `url`).
   - `leaving`: status `Announced` | `Entered` | `Committed` | `Signed` | `Enrolled` | `Withdrew`, plus `enteredDate` and `destination`.
   - `coming`: status `Committed` | `Signed` | `Enrolled`, plus `previousSchool` and `commitDate`. `Signed`/`Enrolled` need a FloridaGators.com source.
   - `targets`: the target's own `status` (`Announced`/`Entered`), plus `currentSchool` and `floridaInterest` (what the source reported).
   - Working notes go in `note`, which never reaches the page.
3. **Update the meta.** Set `meta.asOf` and `meta.counts`. Remove or update any `meta.status` note marked `empty: true` for a list that now has rows; the validator fails until you do. Add to `meta.sourcesRead`, including what could not be read (`ok: false`).
4. **Check and ship.** Run `node tools/recruiting/validate-portal.mjs`, `node tools/recruiting/build-recruiting.mjs`, the tests, and open a PR.
   - A data-only merge shows live without touching Wix: the page re-fetches `portal.json` from GitHub Pages, cached at most about 10 minutes.
   - Rebuilding keeps the fallback snapshot current. The embed only needs moving when the page code changes.

## Deploy steps (for Jarvis; none done)

1. **Merge the PR** and take the merge commit SHA on `main` (`NEW`).
2. **Check the files serve.**
   - `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@NEW/sports-live/recruiting-tracker.js` returns 200, and its sha256 matches `git show NEW:sports-live/recruiting-tracker.js`.
   - After the Pages build, `https://presidente49.github.io/gatorbait-media-redesign/recruiting/portal.json` returns 200. Until then the page uses the snapshot.
3. **Repin embed `334a3a8d` (guarded swap).**
   1. Read the embed and its current revision.
   2. Guard: its HTML must equal `deploy/recruiting-20261129/loader.template.html` with both `__SHA__` set to `82098fb6cb5458cad054420b88252d8752f4a828`. The public page served exactly that block on Nov. 29, 12:10 p.m. ET: 1,751 characters, byte-identical.
   3. If it matches, PATCH in place at that revision with both occurrences replaced by `NEW`. Keep category `ESSENTIAL`, position HEAD, `loadOnce` false, enabled.
   4. If it does not match, stop: someone else changed it.
   5. Rollback is the same swap back to `82098fb6…`.
4. **Optional redirect.**
   1. List redirects first.
   2. Create one exact redirect from `/transfer-portal` to `/gatorbait-media-blogs/categories/gator-recruiting#portal`. Point it at the section page, not `/recruiting`, to avoid a double hop.
   3. Confirm with `curl -sI` that `Location` keeps `#portal`. If Wix drops or refuses the fragment, use `/gatorbait-media-blogs/categories/gator-recruiting?portal`; the page treats `?portal` the same.
   4. `/recruiting#portal` already works: `/recruiting` answers 301 to the section page, and browsers carry the fragment through the redirect.
   5. Rollback: delete the redirect.
5. **Verify on the live site at 390 and 1366 px (320 and 430 too).**
   - The tracker mounts with every group closed and the Transfer Portal section shows its summary and window lines.
   - `scrollWidth` equals `clientWidth`.
   - Fonts are Barlow only.
   - The first story starts within about 1,830 / 1,144 px.
   - `/recruiting#portal` lands on the section below the site header.
   - Opening Leaving / Coming in / Targets moves nothing above or beside it.
   - Other section pages are unchanged.
   - If jsDelivr serves a stale copy, purge that exact file and commit (Lesson from issue #3, Sept. 26).
