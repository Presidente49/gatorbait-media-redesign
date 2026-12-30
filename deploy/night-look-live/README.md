# Night look (live layer)

Brenden approved this for the whole site on Dec. 30, 2026: "yes, install the blue version."

One Wix custom embed, "GBM - Night Look v1", loads `night.css` and `night.js` pinned to a commit. It recolors the existing pages; Wix still runs members, paywall, plans, checkout and email.

- **Undo everything:** set that embed to `enabled: false`. The old look returns; nothing was removed.
- **One browser only:** add `?gbn=off` to any address, `?gbn=on` to bring it back.
- **Off by design:** checkout, thank-you and account pages keep the old look until tested signed in. Checkout opens inside the plans page, so `night.js` removes itself there.
- **Settings** in the embed, `window.GBN_CFG`: `only` (path pattern, for a staged install), `lead` and `leadUntil` (pin a front page story), `game` (`last`, `next`, `lead`, same shape as `G` in `night.js`).
- The game card hides 4.5 hours after kickoff until `game` is updated. The $49 box ends itself at midnight ET after Dec. 31.
- Not yet proven: a real iPhone, signed-in members.
