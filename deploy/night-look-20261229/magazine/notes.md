# GatorBait Magazine, "night issue" (private demo, Dec. 29, 2026)

Nothing was changed on Wix or GitHub. No commit, push, comment or upload. The repo checkout and PR #890 are untouched.

## What it is

The ReliaQuest Bowl issue from PR #890, laid out in the approved near-black look as a magazine: a cover, a numbered contents page, one spread per story with a page number and a running foot (Contents, "03 / 06", Next), and glass cards for numbers. Same issue file, same stories, links, credits and offer line.

## Started from, and what changed

- Started from: `sports-live/src/magazine-rulebook.{js,css}` (the "New Rules. Same Swamp." edition, the best current Magazine) on PR #890's branch, and the cover model in `docs/DESIGN-INDEX.md` ("one full photo and flat words").
- Royal-blue page and scales panels became the near-black base (#040b1f, #07122e); orange and blue are accents only.
- Cover: the photo runs whole and at full strength with nothing over it but two small labels; the words sit on a glass plate under it (date line, title at 40px, two buttons, credit). The long cover sentence moved down to the contents page.
- Titles are flat Barlow Condensed 800 (34px page titles, 26px secondary on a phone). No 3D edges, no gradients on letters, no long capitals.
- Photos are larger: each page opens on an edge-to-edge photo (4:5 for the lead pages).
- Contents rows are numbered 01 to 06 with a thumbnail. Tapping a row grows the thumbnail into that page's opening photo (about half a second, transform and opacity only). Back returns to where the reader was. With reduced motion it is a plain jump.
- Orange buttons carry dark text (white on #fa4616 fails 4.5:1).
- New "Gameday guide" inside page 01, fed by the content file the Magazine chat added (`sports-live/magazine-bowl-guide-20261231.json`): How to watch, Going to the game, Florida in and out, Nebraska in and out, Portal tracker, Bowl roster (117 players by position), On the sideline. Long lists fold; the short answer shows. Four jump chips sit on the contents page.
- No sample rows anywhere. The demo runs the same bundle that would ship.

Left out of the guide on purpose (controller's call to add back): the betting line row, the "Game" and "Bowl" rows (already on the cover), the "readMore" links (they would put a third link to posts the page already links twice, which QA rejects), and the announced dates in the portal lists. "Unconfirmed" rows print as "Not confirmed".

## Blue (round 2, Brenden: "splashes of blue")

The site designer's `modern/notes.md` had no blue tokens when checked, so these are mine; match either way.

| Token | Value | Use |
|---|---|---|
| `--bl` | #0021a5 | Florida blue as a fill under white text (about 12:1) |
| `--sky` | #8aa8ff | blue as text or a line on near-black (about 8:1 on #040b1f) |
| `--or` | #fa4616 | main button (dark text), short rules |
| `--hot` | #ff8a5c | orange as text on near-black |
| base | #040b1f, #07122e | unchanged |

Where the blue is: the "Bowl issue" pill, the cover plate's top edge and glow, contents numerals and jump chips, the page-number tab on every opening photo, the running foot's rule and page count, Florida's column rule in the matchup table, guide card top edges and their small labels, the stat card edge, and one soft glow per spread. Orange keeps the main button, kickers and short rules, so both show on the cover screen and on each spread. No words or space were added. `sheet-v1.png` is the look before blue.

## Files

- `/tmp/claude-0/s/887497477134/scratchpad/magazine-new/magazine.html` self-contained demo (2.0 MB, embedded JPEGs and Barlow).
- `/tmp/claude-0/s/887497477134/scratchpad/magazine-new/sheet.png` five phone moments and one desktop.
- `/tmp/claude-0/s/887497477134/scratchpad/magazine-new/magazine.webm` 14 s flow at 390.
- `/tmp/claude-0/s/887497477134/scratchpad/magazine-new/wix-magazine-390.png` the live /magazine page in my browser only, with the bundle request answered by this build.
- `/tmp/claude-0/s/887497477134/scratchpad/magazine-new/wix-magazine-390-with-site-layer.png` the same, plus the other designer's site layer (`modern/layer/night.css` and `night.js`, read only).
- `/tmp/claude-0/s/887497477134/scratchpad/magazine-new/ship/night-issue.patch` and the six changed files beside it, against PR #890 head `8971ebef2c83860fde2bbda12c65eb1cc0bf724a`.

## Install (controller only, after Brenden's yes)

The Magazine goes live the way it does today: loader embed `1dd74333` pulls `sports-live/magazine-rulebook.js` from jsDelivr at a pinned commit.

1. On PR #890's branch at `8971ebef`, apply `ship/night-issue.patch` (`patch -p1`; dry run passed). It changes: `sports-live/src/magazine-rulebook.js`, `sports-live/src/magazine-rulebook.css`, `sports-live/build-magazine.mjs` (three lines: reads `guideFile`), `sports-live/magazine-issue-rulebook.json` (one line: `"guideFile"`), `deploy/magazine-20261228/qa.mjs` (two lines, see below), and the built `sports-live/magazine-rulebook.js`.
2. Rebuild and check: `MAG_VARIANT=rulebook node sports-live/build-magazine.mjs`, then `node deploy/magazine-20261228/qa.mjs <outdir>`. Expect "PASS ... at 320, 390, 430, 820 and 1366" and about 82.8 KB (cap 216 KB).
3. Publish the preview post first (Wix draft `74b34882-fcf9-4e58-9729-8f05ad9fbd43`); the main button links to it.
4. Commit and push; note the new commit id.
5. In loader embed `1dd74333`, change the bundle commit from `38a55b3f33905559649f460542601c862f7f5e84` to the new id and point the cover preload at the bowl cover. That is the one live change for the page.
6. Homepage card `7ca45db7` and the /magazine share tags: as PR #890 already planned. This work does not touch them.

## Undo

Put loader embed `1dd74333` back on `38a55b3f33905559649f460542601c862f7f5e84` with its old preload; restore the Christmas card and share tags if they were changed. The Christmas issue returns as it was.

## What could break for members

- Members lock, sign-in and plans: not touched. The Magazine prints only titles, decks and data; every story still opens its Wix Blog post, where the lock lives. Exactly one link to `/pricing-plans`, same address and tracking, same offer line.
- The offer line says "through Dec. 31". It goes stale Jan. 1.
- Page-turn taps add a history step each (same as any in-page link). Back walks through them before leaving the page.
- The page is long (about 18,000px on a phone with the guide). Folded lists keep it thumbable; nothing loads late except photos.
- If the bundle fails to load, the loader's existing fallback shows the native page, as today.

## QA change to know about

`qa.mjs` now skips the six contents thumbnails in the "no alt" and "a photo repeats" checks. They are the same photo as the page they open (that is the move) and carry empty alt text as decoration. Every other photo is still checked and none repeats.

## Checks run

- House QA: PASS at 320, 390, 430, 820, 1366 (one h1, Barlow only, no text under 14px, links 44px, one subscribe link, offer line exact, no outside links, images load).
- Own checks at 360, 390, 1366: no sideways scroll, no clipped text, no heading-level jumps, all taps 44px or more, no script errors, reduced motion jumps without animation.
- Mid-move frames at 90, 200, 300, 420, 560 ms: photo grows without stretching, text rises after.
- Live page in my browser: mounts at the same spot, native page hidden, latest strip and footer present, one h1, no sideways scroll. With the site layer added, cards and buttons keep their fills (the page root carries class `gbn`, which that layer leaves alone).

## Known gaps

- Not tested on a real iPhone. Chromium only. Safari has no scroll-linked photo settle (it is skipped there by design).
- On the live page today, the white header and the bright blue holiday box (`#gbm-hol-mag`) sit above the Magazine and still jar. They belong to other embeds. The second screenshot shows the fix arriving with the site layer.
- Cover photo is the PR's stand-in: Emmanuel Oyebadejo at Florida State, Nov. 27 (Chris Spears). The crowd behind him is Florida State's, not Nebraska's. Folder re-list was not possible (Wix connector not signed in). Cover QC: UNVERIFIED. Smallest fix: re-list Spears' cleared folder for media `16b519_a28b697c950f41acabc690ac8a36b7e8`, then lock or swap.
- Two issue photos to look at before release: the Buddy Martin opener (UAA) shows a fan's "OK Boomer" sign at the 1:1 crop; the Sumrall photo has a black-and-white background as supplied. Neither was altered.
- The "Latest from GatorBait" strip is toned down by two CSS rules; not reviewed closely.
- Content chat's list of things that go stale (`recheckBeforeRelease`) still applies: Ugorji, Dippre, Coleman, Griffin, new portal news, the parade row after Wednesday evening, bowls already played.
- The bowls page is still named "Bowl guide" in the issue file; the new block is titled "Gameday guide" to avoid two of them.
