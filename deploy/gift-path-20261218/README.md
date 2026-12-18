# Gift path, Dec. 18, 2026

Brenden, Dec. 18: the holiday gift path we promote is: the buyer signs up with the gift person's email, uses MEMBER49 at checkout, and the recipient gets All Access at $49 (renews at $49), live the same day. Walkthrough post: `/post/give-gator-fan-all-access-49-gift-how-to`. The separate Gift Membership product (`adfc8f2e-1722-4f25-a787-5dd794bb5fe4`, emails a code later, renews at $99) is not pushed. It is not removed or hidden.

## What changed
| Where | Before | After |
|---|---|---|
| Holiday sale band `ded7c5e3` (rev 3 to 4): /magazine band and end of every story | "Give a Year of GatorBait, $49" to the product page | "Gifting it? Sign up with their email" to the how-to post |
| Holiday sale bar `f967b6b5` (rev 4 to 5): fixed bottom bar on stories | "Give a year as a gift" to the product page | "How to gift it" to the how-to post (shorter than the old label, so the 390 px bar does not wrap) |
| Subscribe page note `78528a4b` (rev 22 to 23) | "Give a Year of GatorBait, $49" to the product page | "Giving All Access? Sign up with your gift person's email, then use MEMBER49 at checkout." to the how-to post |
| Magazine bundle (loader `1dd74333`, pin in `pins.json`) | Join card "Gift membership / Give a Year of GatorBait, $49 / Give a year" to the product page | "Gift All Access / Gift a Gator fan All Access, $49 / How to gift it" to the how-to post. Same card, same layout. `bundles/magazine-basketball.js` is the previously pinned file plus `patch_gift.py`, nothing else |

All three inline embeds were patched in place (guarded PATCH at the current revision, ESSENTIAL re-sent, under 15,000 characters, no site publish). The homepage does not carry the band (its code removes the home card), so nothing on `/` changed.

## Not changed, on purpose
- The Gift Membership product (visible, indexed, in the store sitemap), coupons, plans, prices, orders, automations.
- The `/gift-card` redirect (301 to the product page). One step to retarget in Settings, Redirects.
- Two published stories that link the product (counts only here; not bulk edited): the Dec. 10 holiday-sale story and the Buddy Martin "a year of GatorBait is $49" story.
- PR #788 and its source copy: `sports-live/magazine-basketball.js`, `sports-live/magazine-issue-basketball.json`, `deploy/magazine-2026/basketball/copy.json` and the unsent email teaser (`email-teaser.html`, `make_email_teaser.py`) still carry the product card. Run `patch_gift.py` on the two magazine files before #788 merges, and fix the teaser before Muse sends it.
- The daily "Gift membership orders daily check" routine stays: orders for the product can still arrive.

## Rollback
- Inline embeds: `embed-patches.json`, each pair backwards.
- Magazine: put the old pin back in loader `1dd74333` (`pins.json` has both). The old commit stays on the CDN.
