# Holiday sale bar (Dec. 10, 2026)

Owner request relayed Dec. 10 (Brenden's other Claude chat). New custom embed `f967b6b5-b090-4fdd-967c-7d83c60b2953`, "GBM - Holiday sale bar v1", BODY_END, ESSENTIAL, loadOnce false, rev 1, 4,510 characters. Source: `embed.html` (byte-identical to live).

- Fixed bottom bar, no layout shift (body gets bottom padding only while it shows). Homepage and `/post/*` only, so it is absent on /pricing-plans, checkout, cart, account and product pages.
- Self-gated: shows 2026-12-10T05:00Z to 2027-01-01T04:59:59Z. Closable per tab (sessionStorage).
- Text: "Holiday sale: All Access $49 for your first year with code HOLIDAY49. Ends Dec. 31." Buttons: Join for $49 (`/pricing-plans/subscribe?utm_source=site&utm_medium=bar&utm_campaign=holiday49`) and Give a year as a gift (`/product-page/give-a-year-of-gatorbait-gift-membership?utm_source=site&utm_medium=bar&utm_campaign=holiday_gift`).
- Checked on the live site with the clock set inside the window: 390, 430 and 1366 px show the bar on `/` and a post, none on `/pricing-plans`; no horizontal scroll; Barlow. Outside the window the logic shows nothing (tested locally). Wix's cookie banner sits over the bar until a visitor answers it.
- No site publish was needed (the embed was served as soon as it was created). Not touched: code HOLIDAY49, the $49 gift item, the sale story, plan promo lines, any other embed or automation.
- Rollback: disable embed `f967b6b5`.
