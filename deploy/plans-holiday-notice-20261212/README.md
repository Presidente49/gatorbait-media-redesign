# Plans page holiday price notice (Dec. 12, 2026)

Owner request relayed Dec. 11 (Brenden's other Claude chat): readers who click "Join for $49" land on /pricing-plans, see only $99, and the promo box is hidden. One reader left a $99 checkout.

Change: embed `78528a4b-6bf4-4642-9a76-5c05226a270f` ("GBM - Pricing Terms Note v1", BODY_END, ESSENTIAL) patched in place, rev 11 (6,149 chars) to rev 14 (9,695 chars). Scope receipt: issue #34, Dec. 12.

- New notice above the plans on `/pricing-plans` and `/pricing-plans/subscribe`: "Holiday sale: $49 for your first year with code HOLIDAY49. Enter it at checkout under "Enter a promo code". Ends Dec. 31." with a Copy code button. Blue card, orange rule, white text, Barlow. Colors are set as inline important styles because the site's light skin overrides stylesheet rules.
- "How billing works" now reads "All Access is $99 per year ($49 for your first year with code HOLIDAY49, through Dec. 31) or $9.99 per month".
- Both show only from 2026-12-10T05:00Z to 2027-01-01T04:59:59Z (11:59 p.m. ET Dec. 31), then disappear on their own. No cleanup needed.
- Checked live at 390 and 1366 px: notice sits above the plan cards, no horizontal scroll, colors computed as rgb(0,33,165) on white text with an rgb(250,70,22) button.

Not touched: the plan's $99 price, coupon HOLIDAY49 (51289905), automations, other embeds. No site publish.
Not done (Wix checkout settings, payments): auto-applying the code at checkout and making the phone field optional. Needs Brenden's yes and a Wix dashboard setting.

## Rollback

Patch embed `78528a4b` back to rev 11 by reversing these edits (GET, assert each string matches once, PATCH with current revision and category ESSENTIAL): remove the `#gbm-plan-holiday` and `html #gbm-plan-holiday` CSS rules; remove `HOLIDAY_ID`, `H_START`, `H_END` and `holidayLive()`; remove `buildHoliday()`; restore the sentence "All Access is $99 per year or $9.99 per month; Magazine" in `buildTerms()`; remove the `if(holidayLive()&&!document.getElementById(HOLIDAY_ID))...insertBefore(buildHoliday(),box);` line in `install()`; restore `[BENEFITS_ID,TERMS_ID].forEach(` in `sync()`.
