# Checkout fix, Dec. 29, 2026 (controller task, Gator Boss)

Site 18fb3a4e-d7f6-414a-aeb9-3047db3ea115. No site publish. No price, plan, coupon, visibility or checkout setting changed.

## What was wrong
- Plans page said the $49 "applies automatically." On phones it did not: checkout opened at $99.00.
- Cause: an auto-apply helper already existed (second script in embed 5981cf39 "Support GatorBait v1", rev 6). It only acts when it can read the line item on the page. On phones Wix folds the item list ("Show items (1)"), so it quit. On desktop it worked (verified before any change: 1366 opened at $49.00, 390 at $99.00).

## Part 1: plans page wording (LIVE)
Embed 78528a4b-6bf4-4642-9a76-5c05226a270f "GBM - Pricing Terms Note v1", rev 26 -> 27, 12,976 -> 12,952 chars, ESSENTIAL, BODY_END, loadOnce false. Patched in place, four string swaps.
Hashes (djb2): before 2938349260, after 890039103. Live page serves rev 27 (byte match).

Blue sale box
- Before: HOLIDAY SALE: All Access Annual is $49 per year through Dec. 31. The offer applies automatically at eligible checkouts and renews at $49 per year until canceled. One per customer. If checkout shows $99, enter MEMBER49 under "Enter a promo code" before paying.
- After: HOLIDAY SALE: All Access Annual is $49 a year through Dec. 31 with code MEMBER49. At checkout, tap "Enter a promo code," type MEMBER49 and tap Apply. The total drops from $99 to $49. If it already shows $49, the code is in. It renews at $49 a year until canceled. One per customer.
- Gift line unchanged. Button: "Copy fallback code" -> "Copy code" (still copies MEMBER49; tested).

Note on the All Access Annual card
- Before: $49 per year at checkout / Applied automatically through Dec. 31. The $99 on this card is the list price. With MEMBER49 it renews at $49 per year until canceled. If you see $99 at checkout, enter MEMBER49 before paying.
- After: $49 a year with code MEMBER49 / Through Dec. 31. At checkout, tap "Enter a promo code," type MEMBER49 and tap Apply. The total drops from $99 to $49 and renews at $49 a year until canceled.

"How billing works" parenthesis
- Before: (through Dec. 31, eligible annual checkouts automatically receive the $49 yearly rate and renew at $49. If checkout shows $99, enter MEMBER49 before paying)
- After: (through Dec. 31, code MEMBER49 makes All Access Annual $49 a year, and it renews at $49. At checkout, tap "Enter a promo code," type MEMBER49 and tap Apply.)

Not changed: page order. The first phone screen is still rejoin instructions; the sale box starts about 700 px down and JOIN NOW about 1,985 px down at 390. No new block was added at the top (house rule).

## Part 2: code applies itself (LIVE)
Research: no supported URL parameter or dashboard setting pre-applies a coupon at Pricing Plans checkout. Automatic discounts do not cover Pricing Plans (Wix help center). Supported routes need site code or a new commerce object: eCom Create Checkout with a coupon code from backend code, a Pricing Plans custom purchase flow, or a checkout template link. Each needs a site publish or new commerce setup, so none was used.

Installed: new embed b28a52c3-fc53-4553-ad1e-b3d0e0dda5a0 "GBM - Sale code helper v1 (checkout, MEMBER49, ends Dec. 31)", rev 1, 6,850 chars, hash 3049933967, ESSENTIAL, BODY_END, loadOnce false, enabled.
What it does: on /checkout only, total exactly $99.00, no code applied, one item. If the item list is folded it opens it, reads the name, and folds it again. Acts only if the item is ALL ACCESS ANNUAL, per year, $99. Then opens "Enter a promo code," fills MEMBER49, presses Apply once. One attempt per checkout (shares the old helper's localStorage key, so the two never both act). Stops if the buyer touches the promo box. Off after Dec. 31, 2026, 11:59 p.m. ET. Does not touch name, email, card fields or the pay button.
The old helper in 5981cf39 was left alone.

## Tests (Chromium via Playwright, logged out, real plans page -> JOIN NOW -> real checkout; no personal or card data, pay never pressed)
Before any change: 390 -> Total $99.00. 1366 -> Total $49.00.
Injected (before install): 390 x3 -> $49.00, summary folded again. 1366 x3 -> $49.00. Second injection each run: no change. All Access Monthly at 390: stays $9.99, promo box untouched. No new console or page errors (same site errors with and without the helper).
Live, no injection (after install): 1366 -> $49.00. 390 -> $49.00 three times. Monthly 390 -> $9.99 untouched.
About 15 anonymous checkouts were opened and abandoned, none with an email.

## Not proven
- Real iPhone Safari and real Android Chrome. Tested in Chromium with an iPhone profile only.
- A signed-in member, or a buyer who already used MEMBER49 (one per customer): Wix should refuse the code and show its own message.
- In 3 of about 17 test runs the JOIN NOW tap did not open checkout at all (two before the helper was installed, one after). Cause not found; could be the test browser or Wix rate limits (429s on this IP). Worth one real-phone check.
- The Dec. 26 note in #34 says the coupon itself runs through Jan. 15. Page copy and both helpers stop at Dec. 31.

## Rollback
- Helper: PATCH embed b28a52c3-fc53-4553-ad1e-b3d0e0dda5a0 with enabled false (current revision, category ESSENTIAL re-sent, loadOnce false), or switch it off in Settings > Custom Code. No publish needed.
- Wording: re-send backup/78528a4b-rev26.html as embed 78528a4b html at the current revision (ESSENTIAL, BODY_END, loadOnce false).

## Files
- backup/78528a4b-rev26.html (before, byte-exact), backup/78528a4b-rev27-after.html
- backup/sale-code-helper-embed.html, backup/sale-code-helper.js
- shots/plans-before-390-*.png, plans-before-1366-*.png, plans-after-390-*.png, plans-after-1366-*.png
- shots/checkout-live-before-390.png ($99), checkout-live-before-1366.png, checkout-inject-run{1,2,3}-{390,1366}.png, checkout-live-after-390.png, checkout-live-after-1366.png, checkout-live-after-monthly-390.png
- work/inject-runs.log, work/live-runs.log, work/co.js, work/probe.js
