# Page transition v6 (embed e795bd67)

Brenden, Nov. 29, 2026: "I don't see the page transitions like we had them, I still jump from page to page."

- Live embed: `e795bd67-571b-4263-b947-259c682c37dd`, "GBM - Page Transition v5 (fade + hold, keep modules)". HEAD, loadOnce false, enabled, rev 1, category ESSENTIAL, 5,817 characters.
- `GBM-page-transition-v5-e795bd67.html` is the live v5, byte for byte. It was read from the embed JSON in the public homepage HTML on Nov. 30, 2026. It is the rollback.
- `GBM-page-transition-v6.html` is the candidate: 7,116 characters, under the 15,000 cap.
- QA evidence is in `qa-v6/` (see [QA](#qa)).

## Root cause

### 1. Safari never paints v5's fade-out

v5 does add `gbm-vt-out` from its window capture listener, but the navigation starts in the same click:

- The home core's document capture handler (`gbm-gazette-bootstrap-v4`) calls `preventDefault()`, `stopImmediatePropagation()` and `location.assign()` for every link that crosses the homepage/non-homepage line.
- On every other in-site link, the browser's default navigation starts as soon as the click finishes dispatching.

WebKit (Safari, and every browser on iPhone) stops updating the old page as soon as a navigation starts. The 140 ms fade therefore never renders:

- In WebKit with v5, `gbm-vt-out` is on `<html>` from the click, but body opacity stays 1 in every 50 ms sample until the old document is gone. In `qa-v6/before-webkit-390-home-article.json` that is 0 to 700 ms.
- With v6, the same route reads 1 at 100 ms and 0 at 200 ms, and only then navigates (`after-webkit-390-home-article.json`).
- Chromium keeps painting, which is why the fade shows partly on desktop Chrome (minimum opacity 0.0 to 0.9, depending on how quickly the next page answers).

On iPhone, then, the old page cuts straight to the next one. That cut is the jump Brenden sees.

Jarvis's sampler saw no class for two reasons:
- it sampled every 250 ms, and the whole window was shorter than that;
- the full reload ended his observer.

The click handler does fire.

### 2. Links answered by Wix's own router lose the fade almost at once

v5 checked only once, at `setTimeout(0)`, whether the URL had changed. A handler that calls `preventDefault()` and then calls `pushState` slightly later gets `show()` at 0 ms. The fade is cancelled, and the content swaps with no hold.

None of the tested routes used client navigation today: every captured run was a full page load. This failure is latent.

### 3. Content shifting after load

On most routes the new page's CLS after the click is 0 to 0.03, so the jump on those routes is the missing fade, not a layout shift. There are two exceptions:

- **Recruiting category page.** `main#gbm-recruit` mounts about 0.9 s into the load. About 145 ms later, Wix's native `PAGES_CONTAINER` is pushed 663 px down at 1366 (CLS 0.42) or collapses at 390 (CLS 0.70).
  - v5 releases its hold on non-story pages as soon as `readyState !== 'loading'`, so this shift happened after the reveal and was visible.
  - See fix 3 below.
- **`#schedule` / `#roster` links to the roster post.** The roster page scrolls itself to the anchor 3 to 4 times, 1 to 9 s after load (`scrollIntoView` from its own module, then Wix's anchor `scrollTo`). It also shifts `gbm-rosterpage` (CLS 0.48 to 1.0).
  - This happens well after the 1.5 s cap, so a transition embed cannot hide it without breaking the cap.
  - It is left for a separate fix to the roster page module. This change does not touch it. The fix is prepared in `deploy/roster-anchor-20261202/` (two embeds, not yet deployed).

## The fix (v6)

Three changes to the v5 script. The CSS, caps, ticker memo and `gbm-keep-js` are unchanged.

1. **Fade first, then let the site navigate.** On a trusted in-site link click (same rules as v5), v6:
   - adds `gbm-vt-out`;
   - calls `preventDefault()` + `stopImmediatePropagation()`;
   - once the 140 ms fade has finished (`transitionend` on body, capped at 400 ms), re-dispatches a synthetic click on the same `<a>`, with a bypass flag set. A fixed 160 ms timer was tried first, but in a busy WebKit page the fade had not started rendering by then.

   The site's own handlers then run exactly as before: the home core's `location.assign`, Wix's router, the shop handler, module handlers and the default link navigation. If the anchor has left the DOM, v6 calls `location.assign(href)` instead.

   Skipped as before:
   - modified clicks and middle clicks;
   - links with `target=_blank`, `download`, off-site or `/account` destinations;
   - same-page links;
   - clicks something else already prevented.

   With `prefers-reduced-motion: reduce`, there is no delay and no replay. The v5 path is used unchanged.
2. **Wait for a late client navigation.** If the replayed click was prevented and no navigation has started, v6 re-checks every 30 ms for up to 450 ms:
   - the path changes: hold the new view;
   - a cross-document navigation starts: keep the fade;
   - otherwise: fade back in.
3. **The hold on pages other than the homepage, stories and the Magazine waits for a settled layout.**
   - `ready()` also needs the page's custom main surface (`main[id^="gbm-"]` or `#gbm-np`). If the surface does not appear, it gives up waiting after 0.9 s, the same fallback the homepage already uses.
   - The hold then needs 250 ms with that surface present and 120 ms with `#PAGES_CONTAINER` unmoved. This is the stability check v5 already ran on the homepage lead.
   - The homepage, `/post/` and `/magazine` rules are unchanged.

The other caps are unchanged:
- the JS hold releases at 1.5 s;
- the CSS cap reveals the page at 1.6 s even if the JS never runs;
- the 8 s safety `show()` stays;
- `pageshow` from the bfcache clears every class.

## QA

Live site, Nov. 30, 2026. There were 72 recorded navigations: 9 route types × WebKit (the iPhone 13 profile at 390, and 1366) and Chromium (390, 1366) × v5 versus v6.

- **v5:** the live page, as served.
- **v6:** the same page with only the transition embed swapped in by a Playwright route, in both the head copy and the embed-JSON copy. No Wix writes.
- Each before/after pair ran back to back.
- For Chromium, the harness turns off the site's speculation-rules prefetch in both phases. Otherwise the prefetched destination document bypasses the swap. WebKit does not prefetch.
- Phones have no fixed bottom tab bar today: the only fixed or sticky elements are the top shell, the drawer and the cookie banner. The phone "bottom navigation" route is therefore the footer map (`#gbm-footer .gbf-map`).

### Files in `qa-v6/`

- `{before|after}-{engine}-{width}-{route}.json`:
  - `summary`, including whether the click handler fired, `defaultPrevented`, navigate events and the full/client navigation type;
  - `strip50ms`: the `<html>` `gbm-vt-*` classes, body opacity and running CLS, sampled every 50 ms from the click, across both documents.
- `….mp4`: the recording, about 2 s before the click to 4 s after.
- `…-strip100ms.jpg`: 40 frames, 100 ms apart, from about 1.5 s before the click. The numbers are frame indexes. Playwright's video clock drifts up to about 1 s from the page clock, so use the JSON samples for exact timing.
- `summary.json`: one row per run.
- `homepage-integrity.jsonl`: the homepage check, v5 against v6.
- `rec.mjs`: the recorder.
  - Usage: `node rec.mjs <outdir> <label> <390|1366> <startUrl> <route> [candidate.html]`.
  - Set `ENGINE=webkit` for WebKit.
  - With a candidate, the live embed is swapped in the HTML response only.

### Results

- **Fade-out actually painted** (old page reached opacity ≤ 0.1 before the next document):

  | Browser | v5 | v6 |
  |---|---|---|
  | WebKit | 4 of 17 (12 stayed at 1.0) | 17 of 18 (the 18th reached 0.54) |
  | Chromium | 7 of 18 | 18 of 18 |

  One v5 WebKit run (1366 article → article) did not capture samples.
- **Every v6 navigation landed on its intended URL** (36 of 36). Each was a full page load: none of the routes uses Wix client navigation today.
- **Click handling.**
  - v5's window capture listener fired on every route.
  - The home core's document capture handler then called `preventDefault` and `stopImmediatePropagation` and started the navigation in the same click. That is the WebKit freeze.
  - In v6, the replayed click reaches the site's handlers normally, including the document bubble phase on routes that do not cross the homepage line.
- **CLS on the new page.** Recruiting at 390 went from 0.71 to 0, and at 1366 from 0.42 (pilot run) or 0.004 to 0. Every other route stays at 0 to 0.03. The exception is the roster `#schedule` post, at about 1.0 in both v5 and v6: the page's own late anchor scrolling and Wix's background layer, after the cap. See root cause 3.
- **Time from click to a fully visible page**, v6 minus v5 for the same pair:
  - Chromium: median +0.8 s (range −0.6 to +2.0 s). This is the 140 ms fade, plus the hold on non-story pages now waiting for the custom surface and a settled layout instead of `DOMContentLoaded`.
    - v5 revealed Latest and Recruiting before their surface mounted, then popped it in.
    - The largest increase is Latest at 1366, whose `#gbm-np` mounts at about 2 s, so the hold runs to its cap.
  - WebKit: median −0.7 s (range −1.6 to +1.6 s).
  - The page is never held blank past the 1.5 s JS / 1.6 s CSS caps after its own script runs.
- **Console and page errors.**
  - No error mentions the transition code. Totals across all runs: 411 for v5, 472 for v6. The difference comes from intermittent Wix and third-party errors: CORS, Wix `SiteAssets`, `notifyEventToEditorApp`.
  - Wix's "There was an error in your script" appeared in 3 v6 WebKit runs, in the same window where the paired v5 run logged 71 errors. It did not recur in 8 targeted reruns (4 with v6, 4 with a byte-identical v5 swapped in the same way).
  - `ReferenceError: wixTagManager is not defined` appears at 1366 on live v5 as well.
- **Homepage ticker and modules are unchanged at 390 and 1366** (`homepage-integrity.jsonl`). The checks: `#gbm-live`, 1 hero, 2 lead links, 8 module rows, 12 sections, the sale band, mobile shell and footer, identical document height (6,321 / 4,602) and no horizontal overflow.
  - No ticker (`#gbm-live>.bc-tk`) is rendering on the live homepage today, under v5 or v6.
  - v6 does not touch the ticker memo or the `gbm-tk0` rule: those lines are byte-identical to v5.

| Route | Browser, width | Old page min. opacity, v5 → v6 | New page visible (ms), v5 → v6 | CLS, v5 → v6 |
|---|---|---|---|---|
| home-article | webkit 390 | 1 → 0 | 3172 → 1786 | n/a |
| home-article | chromium 390 | 0 → 0 | 2581 → 2005 | 0 → 0 |
| home-article | webkit 1366 | 1 → 0 | 3178 → 2311 | n/a |
| home-article | chromium 1366 | 0.26 → 0 | 1399 → 1828 | 0 → 0 |
| home-article-hash | webkit 390 | 1 → 0 | 5451 → 4258 | n/a |
| home-article-hash | chromium 390 | 0.43 → 0 | 1960 → 2869 | 1.01 → 1.01 |
| home-article-hash | webkit 1366 | 1 → 0 | 2968 → 1918 | n/a |
| home-article-hash | chromium 1366 | 0.08 → 0 | 2136 → 3467 | 0 → 1 |
| home-module | webkit 390 | 1 → 0 | 3544 → 1945 | n/a |
| home-module | chromium 390 | 0.82 → 0 | 1272 → 1735 | 0 → 0 |
| home-module | webkit 1366 | 1 → 0 | 1838 → 2795 | n/a |
| home-module | chromium 1366 | 0.43 → 0 | 1514 → 1707 | 0 → 0 |
| article-home-logo | webkit 390 | 0.01 → 0 | 1963 → 2097 | n/a |
| article-home-logo | chromium 390 | 0.42 → 0 | 1369 → 2259 | 0 → 0 |
| article-home-logo | webkit 1366 | 0 → 0 | 3227 → 4110 | n/a |
| article-home-logo | chromium 1366 | 0.58 → 0 | 1245 → 2366 | 0 → 0.02 |
| article-article | webkit 390 | 1 → 0.54 | 3820 → 3107 | n/a |
| article-article | chromium 390 | 0 → 0 | 1290 → 1858 | 0 → 0 |
| article-article | webkit 1366 | not captured → 0 | n/a → 4335 | n/a |
| article-article | chromium 1366 | 0 → 0 | 1266 → 2058 | 0 → 0 |
| menu-latest | webkit 390 | 1 → 0 | 1063 → 1800 | n/a |
| menu-latest | chromium 390 | 0.43 → 0 | 579 → 1824 | 0 → 0 |
| menu-latest | webkit 1366 | 1 → 0 | 3749 → 2176 | n/a |
| menu-latest | chromium 1366 | 0.71 → 0 | 608 → 2636 | 0 → 0 |
| recruiting | webkit 390 | 0 → 0 | 1066 → 2691 | n/a |
| recruiting | chromium 390 | 0 → 0 | 704 → 2152 | 0.71 → 0 |
| recruiting | webkit 1366 | 1 → 0 | 3663 → 2723 | n/a |
| recruiting | chromium 1366 | 0 → 0 | 2251 → 1747 | 0 → 0 |
| magazine | webkit 390 | 1 → 0 | 3285 → 2453 | n/a |
| magazine | chromium 390 | 0.58 → 0 | 1058 → 1486 | 0 → 0 |
| magazine | webkit 1366 | 1 → 0 | 1363 → 2009 | n/a |
| magazine | chromium 1366 | 0.26 → 0 | 1257 → 1944 | 0 → 0 |
| footer-nav | webkit 390 | 0.55 → 0 | 1847 → 2599 | n/a |
| footer-nav | chromium 390 | 0 → 0 | 1150 → 1734 | 0 → 0.03 |
| footer-nav | webkit 1366 | 0 → 0 | 3485 → 2807 | n/a |
| footer-nav | chromium 1366 | 0.43 → 0 | 1295 → 2284 | 0 → 0 |

WebKit has no layout-shift API, so its CLS reads n/a. The visible times come from the sandbox network and are only comparable within a pair.

## Deploy (Jarvis): guarded in-place PATCH of e795bd67

Site `18fb3a4e-d7f6-414a-aeb9-3047db3ea115`. No Editor publish is needed: custom embeds apply on save.

1. **Read.** `GET https://www.wixapis.com/embeds/v1/custom-embeds/e795bd67-571b-4263-b947-259c682c37dd`. Expect:
   - revision `1`, enabled, `position: HEAD`, `loadOnce: false`, `embedData.category: ESSENTIAL`, name "GBM - Page Transition v5 (fade + hold, keep modules)";
   - `embedData.html` byte-identical to `GBM-page-transition-v5-e795bd67.html`.
2. **Fingerprint guard.** Compute over `embedData.html` exactly as returned: no trim, JS string, UTF-16 code units. Proceed only if all of these match:
   - length `5817`;
   - djb2 (hex, `h = h*33 + c`, 32-bit unsigned) `48fb764a`;
   - djb2xor (decimal, `h = (h*33) ^ c`, 32-bit unsigned) `4247178804`.

   Guard string: `e795bd67 rev1 len5817 djb2 48fb764a djb2xor 4247178804`.

   If the revision, any fingerprint or the category differs, stop and re-read. Do not PATCH from this README.
3. **PATCH** `https://www.wixapis.com/embeds/v1/custom-embeds/e795bd67-571b-4263-b947-259c682c37dd`:
   - Send `revision` = the revision read in step 1.
   - Set `embedData.html` to `GBM-page-transition-v6.html` verbatim. Its expected fingerprint is length `7116`, djb2 `530dc05f`, djb2xor `2657787269`, sha256 `f8e01e14912694a1aef9e366c449fa97c7151e6bb18da3475c78058a5ce89f27`.
   - Re-send `embedData.category` exactly as read in step 1 (`ESSENTIAL`). Never hard-code `FUNCTIONAL`: Wix then defers the embed until consent (LESSONS #33).
   - Keep `position` HEAD, `loadOnce` false and `enabled` true.
   - Renaming to "GBM - Page Transition v6 (fade, replay, hold, keep modules)" is optional.
4. **Verify the provider.** GET again. Expect revision `2` and html length/djb2 equal to v6.
5. **Verify live, on a phone first.** Use `?cb=<n>` to bypass the cache.
   - The homepage head contains `GBM_PAGE_TRANSITION_V6` once.
   - Tap a homepage story. Sample with a 50 ms (not 250 ms) interval, or record the screen. The old page should fade to blank within 0.4 s, before the URL changes, and the story should fade in.
   - Repeat for: the logo back to home, the drawer (Latest, Recruiting, Magazine), the footer map and a homepage module row.
   - At 1366, check the Recruiting category page: no late push-down after the reveal.
   - The homepage ticker, the modules and the Rosters & numbers control still work.
6. Record the new revision and the live check on issue #3.

## Rollback

PATCH the same embed at its then-current revision with `embedData.html` = `GBM-page-transition-v5-e795bd67.html` (5,817 chars, djb2 `48fb764a`), or the exact HTML saved in step 1. Re-send the category as read. Nothing else is touched.

In an emergency, `enabled: false` removes all transitions. It also removes the module keeper (`gbm-keep-js`), so prefer restoring v5.
