# Home Recruiting Band (built Nov. 29, 2026; not deployed)

Brenden, Nov. 29: "add that to the landing page so people know it's there as a new thing... let people know that we are tracking this all the time till December 2." This is one slim promo band on the homepage that points to the Recruiting Desk and the Transfer Portal tracker. Nothing on Wix was created or changed to build it.

- `embed.html`: the whole embed (6,491 characters, ASCII only, limit 15,000). Live rev 2 is 6,485: same code, with the curly apostrophe typed literally and one blank line fewer. Barlow only, navy `#08143A`, orange `#FA4616`.
- `qa.mjs`: live browser check. It loads the real homepage and adds the embed inside the test browser only (route interception at `</body>`, the same place as BODY_END).
- `band-final-*.png`: band alone and in page context at 320, 390, 430, 1366 and 1920 px, plus the evergreen copy at 390.
- `qa-final.json`: the numbers from the final run.
- Learning file (hypothesis, measurement, daily pass/fail, design rounds, lessons): [`docs/learning/home-recruiting-band.md`](../../docs/learning/home-recruiting-band.md).

## What it does

- Runs on `/` only. On any other path it does nothing; if the reader comes back to `/` it mounts once. It listens to `popstate` and the site's `gbmroutechange`, and never inserts twice (one global guard, one element id `gbm-rband`).
- Waits until the page has settled (`load`, then `document.fonts.ready`, then two frames), because the home reflows by hundreds of pixels during startup. Then it inserts the band before the first of `.gl-follow`, `.bc-body`, `.sh-lower` inside `#gbm-live #sh-main` whose top is at least 120 px below the visible screen. Nothing the reader can see moves. If no slot is below the screen (the reader has already scrolled far down), it skips that view.
- Live placement in the final run: before Follow GatorBait at 320, 390, 430 and 1366 px; before Latest Stories at 1920 px, where Follow starts on the first screen.
- It watches for a home re-render for 20 seconds after it mounts, then stops. It has no permanent observer or interval.
- Copy switches by a date constant (`EXPIRE_UTC`, Dec. 4, 2026, 4:59 a.m. UTC, the end of Dec. 3 ET). Before then: "NEW" tag, the Signing Day headline and the "updated around the clock through Signing Day, Wednesday, Dec. 2" line. After then: a "RECRUITING" tag and "Track every Gators commitment and portal move." No redeploy is needed.
- Links: `/recruiting?src=home-band` and `/transfer-portal?src=home-band`. Both are live 301 redirects to the Recruiting section page, and the `src` parameter survives the redirect.

It does not touch `sports-live/homepage.js`, Home Code `622d8ece` or the game-day band `96ef5a04`.

## QA (final run, live homepage, Nov. 29)

`PLAYWRIGHT=/opt/node22/lib/node_modules/playwright node deploy/home-recruiting-band-20261129/qa.mjs deploy/home-recruiting-band-20261129 final` passed with 0 failures.

| Width | Band count | Overflow | Lead moved by band | Band height | Slot | Rendered fonts |
|---|---|---|---|---|---|---|
| 320 | 1 | 0 | 0 px | 271 px | before Follow | Barlow, Barlow Medium, Barlow ExtraBold |
| 390 | 1 | 0 | 0 px | 179 px | before Follow | same |
| 430 | 1 | 0 | 0 px | 179 px | before Follow | same |
| 1366 | 1 | 0 | 0 px | 101 px | before Follow | same |
| 1920 | 1 | 0 | 0 px | 101 px | before Latest Stories | same |

- "Lead moved by band" is the lead headline's position read just before and just after the band's own insert call. Both links are 44 px tall at every width, and no label is clipped.
- The live page moves its own lead after first paint, with or without the band. The cause is the home's startup reflow and the Cyber Weekend sale band at about 7 seconds: 45 to 63 px on phones and about 440 to 460 px on desktop. These totals were the same with and without the band (390: 45 and 45; 1920: 450 and 450). The page's own layout-shift score also varies from run to run (1366 baseline 0.13 to 0.67). The test fails if any layout shift comes from the band; none did.
- Links: both return 200 after one redirect.
- Off the homepage: `/post/bailey-stockton-plays-hurt-buddy-martin` and `/magazine` at 390 and 1366 px loaded the script and rendered nothing.
- Navigation: firing `gbmroutechange` and `popstate` three times on `/` kept one band. Going to `/magazine` showed none, and going back to `/` showed one again. A further `gbmroutechange` still showed one.
- Expiry: one minute before `EXPIRE_UTC` showed the Signing Day copy; one minute after showed the evergreen copy (`band-final-390-evergreen.png`).
- Limits: Chromium device emulation is not a physical iPhone. The consent banner was left untouched.

## Deploy steps (for Jarvis; none done)

1. Merge the PR.
2. Read the current custom embeds first. Confirm there is no other embed named "GBM - Home Recruiting Band" and that `96ef5a04` and `622d8ece` are untouched.
3. Create one custom embed from `embed.html`, verbatim:
   - name: `GBM - Home Recruiting Band v1`
   - position: **BODY_END**
   - category: **ESSENTIAL** (first-party layout, no tracking; Lesson: never copy a category from an API example)
   - `loadOnce`: **false**
   - pages: all pages (the script guards the route itself, so returning to `/` without a reload still works)
   - enabled: true
4. Publish only if Wix requires it for custom embeds on this site; read the response.
5. Verify:
   - `curl -s https://www.gatorbaitmedia.com/ | grep -c gbm-rband-css` prints 1 or more.
   - `LIVE=1 PLAYWRIGHT=/opt/node22/lib/node_modules/playwright node deploy/home-recruiting-band-20261129/qa.mjs /tmp/rband live` passes. This is the same check, run against the served embed with no injection.
   - Look at the band once at 390 px on a real phone.
6. Record the embed id and revision in issue #34.

## Rollback (kill switch)

Disable the embed `GBM - Home Recruiting Band v1` (set `enabled: false`), then publish if needed. The band is the only thing it adds, so the homepage returns to exactly what it is today. Do not edit any other embed to roll this back.
