# Basketball on the Recruiting Desk tracker, Nov. 30, 2026 (not deployed)

Brenden, Nov. 29: "Yes add basketball to the recruiting tracker." Then: "You can't have recruiting without transfer portal."

Nothing on Wix was changed. No post, email or GitHub comment was made. Rules: `skills/gatorbait-writer/references/RECRUITING-DESK.md`. Every read below was made Nov. 30, 2026.

## What was added

- **Data:** a `basketball` block in `recruiting/recruits.json` with its own `asOf` (2026-11-30) and one team each for men's and women's basketball: class ranks by service, six signees, `sourceLog` on every row (the Nov. 29 audit schema) and what was and was not read. The football rows, counts and "as of" date are untouched, so the bundle pinned today ignores the block.
- **Validator:** `validate.mjs` applies the same row and rank rules to the block (source URLs, service and read date on every rating, Signed needs a FloridaGators.com source and a signed date, no private fields, no banned outlet). The block is optional.
- **Page:** one closed "Basketball" group with a count badge, after the football groups and stories and before Sources and method. Inside, per team: class rank with the service named, the same player cards, then that team's transfer portal.
- **Transfer portal:** each basketball team shows its NCAA window from `portal.json` and "No Florida moves yet." Portal rows for a basketball team will list there once they exist. The Transfer Portal section next to the football lists is now football's: "Football portal window: Jan. 4-13, per the NCAA. No Florida moves yet; every entry and commitment will be listed here." The basketball windows moved from that section's second line into the Basketball group.
- `recruiting/portal.json` is unchanged: no Florida basketball portal move was found for this cycle.

## Rows

| Player | Team | Pos | Ht/Wt | School | Status | Ratings (service) |
|---|---|---|---|---|---|---|
| Kamsi Awaka | Men | C | 6-10, 250 | Blair Academy, Blairstown, N.J. | Committed Oct. 7; signed Nov. 13 | 247Sports 92, No. 42; Composite 0.9858, No. 37; ESPN 86, No. 50 |
| Ian Condon | Men | PF | 6-7, 220 | Sidwell Friends School, Washington, D.C. | Committed Sept. 29; signed Nov. 11 | 247Sports 90, No. 79; Composite 0.9456, No. 105; ESPN 81, No. 122 |
| Bella Owumi | Women | G | 6-0 | Tilton School; from Lynn, Mass. | Signed Nov. 11 | ESPN No. 26 |
| Madi Mignery | Women | G | 6-0 | Not stored (outlets disagree); Florida | Signed Nov. 11 | ESPN No. 48 |
| Aila Courtenay | Women | F | 6-3 | St. Francis High School, Marietta, Ga. | Signed Nov. 11 | ESPN No. 61 |
| Anna Moser | Women | PG | 5-8 | Hoosac School; from Rutland, Vt. | Signed Nov. 11 | ESPN No. 70 |

Class ranks: men, 247Sports Composite No. 29 and 247Sports No. 30 (both pages updated Nov. 29, 10:15 a.m. CST), Rivals Industry No. 21 as reported by SI on Nov. 13. Women, ESPN No. 8 (ESPN class rankings, Nov. 22).

## Sources read

- 247Sports: Florida 2027 basketball commit list (247Sports and Composite views), both team-ranking pages, and the Florida basketball portal page (0 in, 0 out; updated Nov. 18).
- ESPN: recruiting database for the 2027 men (405 records) and women (112); the Nov. 22 women's class rankings; the men's and women's team news feeds.
- SI (Florida Gators On SI), Nov. 13: both men's signees, commit dates, the Rivals figure.
- WRUF, Oct. 7 (men's commitments) and Nov. 12 (women's signing class).
- Saturday Down South, Oct. 7 (Awaka's commitment).
- WCJB, Nov. 11 (women's signing class).
- FloridaGators.com: three signing releases, headline and URL date only (see below).

## Unverifiable or in conflict

- **FloridaGators.com release text.** The three release URLs resolve and their headlines were read ("Men's Basketball Inks Kamsi Awaka," Nov. 13; "Men's Basketball Signs Ian Condon to 2027 Class," Nov. 11; "Women's Basketball Signs Sixth-Ranked Recruiting Class in Nation," Nov. 11). The bodies returned a bot block. Each signing also stands on two named outlets: 247Sports and ESPN show both men Signed and SI reports both; WRUF and WCJB report the four women.
- **Gainesville Sun** (402) and **On3/Rivals** (403) could not be read. No Rivals or On3 rating is stored.
- **ESPN's women's records** still show the four as verbal commitments and carry no rank; the ranks come from ESPN's Nov. 22 story.
- **Women's class rank:** the school headline and WCJB say sixth, WRUF says No. 7, ESPN's own Nov. 22 list says No. 8. The page shows ESPN's No. 8.
- **Bella Owumi's ESPN rank:** WRUF and WCJB say 29; ESPN's Nov. 22 list says 26, which is what the page shows.
- **Madi Mignery's school:** ESPN says Tilton School (N.H.), WRUF says IMG Academy, WCJB mentions Cardinal Mooney. School and city are left empty and the card says so.
- **Anna Moser:** WRUF and WCJB say Hoosac School and 5-8; ESPN's record says Hoosac Valley High School, Cheshire, Mass., and 6-0. The card shows the two outlets' version and notes ESPN's.
- **Awaka's commit date:** WRUF and Saturday Down South reported it Oct. 7; SI says Oct. 8. The card shows Oct. 7 and notes SI.
- **Condon's signing date:** the release URL is dated Wednesday, Nov. 11; SI's Nov. 13 story says "He signed on Thursday." The card shows Nov. 11.
- **Women's commit dates and weights** were not found and are not shown.
- **Portal:** no Florida basketball move for this cycle was found in any source read.

## Height budgets (closed state)

| Width | Before | After | Budget |
|---|---|---|---|
| 390 px | 1,394 | 1,397 | 1,400 |
| 1366 px | 666 | 639 | 670 |

The new closed group adds 45 px. At 390 it is paid for by moving the basketball window line (19 px net) and by 20 px of padding and margins: page bottom 16 to 10, portal top 14 to 10, list heading top 12 to 8, lower groups top 10 to 6, hero bottom 8 to 6, counts top 10 to 8. No content was removed. Other widths: 1,495 at 320, 1,352 at 430, 1,002 at 1024, 639 at 1920.

## Checks run

- `node tools/recruiting/validate.mjs` and `validate-portal.mjs`: ok.
- `node --test tools/recruiting/test-recruiting.mjs tools/recruiting/test-portal.mjs`: 23 pass, 0 fail (`watch.test.mjs`, untouched, also passes: 46 in all).
- `node tools/recruiting/build-recruiting.mjs --check`: current, 124,914 characters (cap 150,000).
- `PLAYWRIGHT=/opt/node-tools/node_modules/playwright node tools/recruiting/qa-recruiting.mjs deploy/basketball-recruiting-20261130`: ok at 320, 390, 430, 1024, 1366 and 1920 px and on the portal fixture at 320, 390 and 1366. Every group, Basketball included, opens and closes from the keyboard with the no-jump rule held; no overflow; Barlow only; both deep links land. The screenshots here come from that run.

## Repin (for Jarvis; nothing done)

1. Merge the PR and take the merge commit SHA on `main`.
2. Check that `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@<SHA>/sports-live/recruiting-tracker.js` returns 200 and contains `rt-g-basketball`.
3. Guarded SHA swap on embed 334a3a8d: re-read it and proceed only if it still pins `6167efa631e4d8975fc16a8188c36cc4d05fc4e6` in both `__SHA__` positions. Replace both with the merge SHA and change nothing else. Rollback is the same swap back.
4. Verify on `/recruiting` at 390 and 1366: Basketball is closed, sits right above Sources and method and shows 6; it opens without moving anything above it; the Transfer Portal line reads "Football portal window: Jan. 4-13, per the NCAA..."; `scrollWidth` equals `clientWidth`.
5. Until the swap, the live page (old bundle) reads the new JSON and shows no basketball. Football is unchanged either way.
