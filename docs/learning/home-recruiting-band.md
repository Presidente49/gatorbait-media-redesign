# Learning loop: Home Recruiting Band (Nov. 29 to Dec. 3, 2026)

Owner request (Brenden, Nov. 29): "add that to the landing page so people know it's there as a new thing... let people know that we are tracking this all the time till December 2." December 2 is Signing Day.

Build: `deploy/home-recruiting-band-20261129/` (embed, live QA script, screenshots, deploy steps). Not deployed at the time of writing; Jarvis deploys.

## Hypothesis

A slim band on the homepage, below the first screen, sends readers to the Recruiting Desk (`/recruiting`) and the Transfer Portal tracker (`/transfer-portal`) who would not have found them from the menu. If it works, both links get clicks from the homepage before Signing Day, and the Recruiting section's visits rise over the same days.

## How to measure

- Both links carry `?src=home-band`: `/recruiting?src=home-band` and `/transfer-portal?src=home-band`. Both are 301 redirects to `/gatorbait-media-blogs/categories/gator-recruiting`, and the parameter survives (verified Nov. 29: `...gator-recruiting?src=home-band` and `...gator-recruiting?src=home-band&portal=`). So a band click lands on a URL that contains `src=home-band`.
- Daily read: Wix Analytics, traffic and page reports for the Recruiting section page. Look for landing URLs or page paths with `src=home-band`, and for sessions where the previous page is `/`. Assumption, not yet verified: that the Wix report shows the query string. If it does not, use the GA4 property's `page_location`, which keeps the full URL, and record which source was used.
- Weekly check (first one Dec. 6): band clicks by link, Recruiting section visits for the week compared with the week before, and whether clicks kept coming after the copy switched to evergreen on Dec. 4.
- Record each daily read in issue #34 as one line: date, band renders (yes/no), overflow, jump, clicks so far (by link), data source.

## Pass/fail criteria for Jarvis's daily check through Dec. 3

| Check | Pass | How |
|---|---|---|
| Band renders on live | exactly one `#gbm-rband` on `/` at 390 and 1366 px | `LIVE=1 ... qa.mjs` |
| No overflow | `scrollWidth - clientWidth` = 0 at 320, 390, 430, 1366, 1920 px; no clipped link label | same run |
| No jump | the band's insert moves the lead headline 0 px; no layout shift sourced from the band; band mounts at least below the visible screen | same run |
| Clicks | above zero by Dec. 1 (either link) | Wix Analytics or GA4, as above |
| Copy | Signing Day copy through Dec. 3 ET; evergreen copy from Dec. 4, 4:59 a.m. UTC | same run (expiry check) and a look at live on Dec. 4 |

A failed render, overflow or jump is a defect: disable the embed first, then fix. Zero clicks by Dec. 1 is a result, not a defect: change one thing, as below.

## What to change if it fails

- Zero or near-zero clicks by Dec. 1, band rendering fine: change one variable at a time and note it here.
  1. Placement: move it up one slot only if it can still mount below the visible screen (it cannot go above Follow GatorBait on phones without moving content the reader sees). On desktop at 1920 px it sits before Latest Stories; that is the first candidate to move.
  2. Copy: make the headline about what the reader gets (for example "Every Gators commitment, in one place") and keep the date line.
  3. Color: if it reads as an ad next to the navy sale band, switch to a white card with a navy border and keep the orange button. Check contrast.
- Render failure: the home markup changed (`#gbm-live #sh-main`, `.gl-follow`, `.bc-body`, `.sh-lower`). Re-map the sections with Playwright and update the slot list.
- Jump: disable the embed, then find the slot that was on screen when it mounted.

## Kill switch

Disable the Wix custom embed `GBM - Home Recruiting Band v1`. Nothing else depends on it, so the homepage returns to its prior state.

## Design rounds (self-review, Nov. 29)

All rounds ran on the real live homepage with the embed injected in the test browser only.

**Round 1.** Navy band, orange left rule, "NEW" tag, headline, sub-line, two buttons (orange solid and orange outline) with a text arrow.
- Phone, 320 px: both button labels spilled past their buttons. A reader would see broken buttons. The overflow check missed it, because the anchors stayed inside the band while their text did not.
- Phone, 390 px: 218 px tall, a heavy second navy block after the sale band.
- Desktop: good as a divider; it did not compete with the lead.
- Test: "lead moves 0 px" and the CLS comparison failed, but the same movement happened without the band (the sale band at about 7 s, desktop startup reflow). The test was measuring the page, not the band.

**Round 2.** Buttons wrap to full width when they do not fit; smaller phone type and padding; per-link clipped-label check; the arrow drawn in CSS.
- The live font check found one glyph in Liberation Sans: the `→` arrow, which Barlow does not have. Replaced with a CSS chevron; rendered fonts are now Barlow, Barlow Medium and Barlow ExtraBold only.
- The QA now reads the lead headline's position just before and just after the band's own `insertBefore` call. That isolates the band from the page's own startup movement.
- Phone, 390 px: the buttons now stacked full width (231 px tall). Taller than round 1 and form-like: worse.

**Round 3.** Phone buttons share one row (`flex:1 1 0`, 15 px, 10 px padding) and stack only when both labels cannot fit (320 px). Desktop buttons 16 px.
- 390 and 430 px: 179 px, side by side, readable, obvious tap targets (44 px tall).
- 320 px: stacked, 271 px. Accepted: both labels cannot fit at a legible size.
- Desktop: 101 px, one line of headline and one of date, sits between sections and does not compete with the lead.
- Verdict: ship.

**Post-round fix found by the final run (not a design round).** At 1920 px the band mounted at 1.2 seconds, while the home was still mid-startup. The Follow slot was off screen then, but after the reflow it was on screen, and the band added layout shift (0.122 against 0.100). A startup timeline showed the home moving by 250 to 450 px until fonts and `load` finish, and by about 44 px more at about 7 seconds. Fix: judge placement only after `load` and `document.fonts.ready`, and require the slot to start at least 120 px below the screen. The final run passed at all five widths, and a repeat run matched it.

## Lessons (reusable)

1. **Test the band, not the page.** On the live homepage the lead moves after first paint without any change from us (startup reflow, sale band). A before/after total confuses that with the new element. Measure the element's own effect: read the anchor element's position synchronously around the insert call, and fail on any layout shift whose source is the new element.
2. **"Below the first screen" must be judged after the page settles.** The home reflows by hundreds of pixels until `load` and fonts finish. A slot that is off screen at 1 second can be on screen at 2. Wait for `load` plus `document.fonts.ready`, and keep a margin (120 px) for late moves such as the sale band.
3. **"Barlow only" includes glyphs.** Computed `font-family` said Barlow everywhere while the engine drew the arrow in Liberation Sans. Check rendered fonts (`CSS.getPlatformFontsForNode`) and draw arrows and icons in CSS or SVG.
4. **An element inside the box can still clip its text.** Check `scrollWidth > clientWidth` on each button, not only the button's box against the viewport.
5. **The site's runtime owns route changes.** Firing `popstate` toward a non-home path makes the home runtime do a full navigation, so a test cannot fake an in-page route change; test home events in place and real navigation away and back.
6. **A promo below the fold costs nothing in jump but needs a click check.** Placement that cannot move content is safe by construction; whether readers see it is a separate question, answered by the `src=home-band` clicks, not by the build.

## Daily log

- **Nov. 30, 10:45 a.m. ET (live run).** The band renders once at 320, 390, 430, 1366 and 1920 px. No overflow, no label clipped, every link is 44 px tall, Barlow only, and no layout shift came from the band. Change today (Brenden's request): a third link, Message Board (`/group/the-gatorbait-board/discussion?src=home-band`), and one sentence added to both copy modes (embed rev 2, 6,485 characters). The QA script still expected two links and the old evergreen sentence, so it reported six failures that were stale expectations, not page faults. `qa.mjs` now expects three links and the new evergreen sentence. Clicks: not read today (Wix Analytics and GA4 not queried this run); first click read is due Dec. 1.
