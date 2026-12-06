# Homepage Magazine cover, Signing Day (Dec. 6, 2026). Prepared, NOT deployed.

No Wix write, no merge, no email. Branch `jarvis/home-magazine-cover-20261206`.

## Finding that changes the plan
The live `/` does not run `sports-live/homepage.js` (Front Page 2026, class `fp-mag`): the built `.fp-mag` module is text-only
and not in the live DOM. Live `/` is Home Code `622d8ece` (Gazette body) + skin `0c13f955` (`broadcast-home-light.js` at
`dc6ecddd`). Its Magazine block (`.sh-magazine`, `magazinePreview()`) reads `window.__GBM_MAG_EDITION__`, which nothing sets on `/`,
so it shows the text fallback "Read the current edition." with no cover. So `magazine-card.json` and `current.json` do not reach the live page.

## What is here
- `sports-live/magazine-card.json` + rebuilt `sports-live/{homepage,share,fan-modules}.js`, `frame.html`: Signing Day data (issue file facts only).
- `embed.html`: 739-char data script (plus one contrast style) that fills the existing live block. Tested against the real live page.
