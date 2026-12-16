# Homepage Magazine block: moved up and restyled (Dec. 6, 2026)

Embed 7ca45db7 (GBM - Home Magazine Edition), rev 2. CSS order places the block after the lead story and Recruiting band, above Follow GatorBait; scales-look restyle. Rollback: PATCH to the rev 1 body (data script + contrast style, branch jarvis/home-magazine-cover-20261206, deploy/home-magazine-cover-20261206/embed.html) or set enabled:false.

## Headline readable again (Dec. 15, 2026): live rev 5

Found in the Dec. 15 public QC: the card headline rendered near-black (`rgb(17, 24, 39)`) on the dark-blue card. The embed's own rule sets it white, but the light theme's rule `html.gb-light #gbm-live.gbm-gazette.gbm-sports-home .sh-magazine h2{color:var(--tx)!important}` (from `broadcast-home-light.js`) has one more class and won. The Dec. 6 capture in this folder (`live-390.png`) already shows the dark headline.

Fix: one added rule with a longer selector, color only, so font and size rules are untouched:

`html body #gbm-live.gbm-gazette.gbm-sports-home .sh-magazine .sh-mcover .sh-mcopy h2{color:#fff!important}`

- `embed-v4-live-r4.html`: the live rev 4 body as read on Dec. 15 before the change (7,154 characters, FNV-1a 3052375137). The repo did not hold this revision; `embed-v3.html` is older.
- `embed-v5.html`: the live rev 5 body (7,311 characters, FNV-1a 3107491788).
- Checked live with local Chromium at 390, 430 and 1366 px: headline `rgb(255, 255, 255)`, 34px on phones and 50px on desktop as before; kicker, summary, button and credit colors unchanged. `headline-fix-20261215-phone-before-after.png` shows before (390), after (390) and after (430).
- Rollback: PATCH embed 7ca45db7 back to `embed-v4-live-r4.html` with the current revision, re-sending category ESSENTIAL. No site publish is needed either way.
- Not changed: the orange offset line inside the card is `a.sh-mcover{box-shadow:5px 5px 0 rgb(232,75,16)}` from the base theme. It is in the Dec. 6 capture too, so it stays until Brenden says otherwise.
