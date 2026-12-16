# Holiday deal wording: $49 a year, renews at $49, code MEMBER49 (Dec. 15, 2026)

## Why

Two Wix email campaigns titled "We Modified Our Holiday Deal" went to subscribers on Dec. 15 at 4:35 p.m. ET (939 sent) and 5:39 p.m. ET (864 sent). They say All Access is $49 and "renews at $49 too", "One per customer. Ends December 31", and they link to /pricing-plans without naming a code.

The site was not told. Every sale spot still said "$49 your first year with code HOLIDAY49 (then $99 a year)", and HOLIDAY49 is a one-cycle discount, so a reader who followed the page would have been set to renew at $99. The code that gives $49 on every renewal, MEMBER49 ($50 off every cycle of All Access Annual, one per customer, created Dec. 13), was not on the site at all.

At 8:20 p.m. ET the first campaign had 343 unique opens and 13 unique clicks, with no plan order since the send.

## What changed (text only, four embeds)

| Embed | Before | After | Characters |
| --- | --- | --- | --- |
| `78528a4b` pricing page note and billing list, r15 to r16 | "$49 your first year of All Access Annual with code HOLIDAY49 (then $99 a year)." | "All Access Annual is $49 a year with code MEMBER49. It renews at $49 too, not $99, until you cancel. One per customer." | 10,115 to 10,159 |
| `ded7c5e3` sale band (home, Magazine, story end), r1 to r2 | "All Access is $49 your first year. ... Use code HOLIDAY49 at checkout, then it renews at $99 a year." | "All Access is $49 a year. ... Use code MEMBER49 at checkout. It renews at $49 too, not $99." | 9,280 to 9,322 |
| `f967b6b5` sale bar, r2 to r3 | "All Access $49 for your first year with code HOLIDAY49." | "All Access $49 a year with code MEMBER49. Renews at $49." | 4,737 to 4,738 |
| `cc6bc2c2` show page line, r4 to r5 | "$49 for your first year with code HOLIDAY49" | "$49 a year with code MEMBER49. It renews at $49." | 14,495 to 14,499 |

The pricing page's Copy code button now copies MEMBER49. "Ends Dec. 31" is unchanged everywhere, and the bar and band still hide themselves after Dec. 31.

No coupon, plan, payment, automation or email was touched.

## Files

`<name>-<embed>-before.html` is the live body read on Dec. 15 before the change; `<name>-<embed>-after.html` is the live body after. Each was matched to the Wix API by length and FNV-1a fingerprint.

| Embed | Before (chars / FNV-1a) | After (chars / FNV-1a) |
| --- | --- | --- |
| pricing-note-78528a4b | 10115 / 876970930 | 10159 / 1409255392 |
| band-ded7c5e3 | 9280 / 211493995 | 9322 / 3228274717 |
| bar-f967b6b5 | 4737 / 1146310279 | 4738 / 2447768826 |
| show-section-cc6bc2c2 | 14495 / 1351301623 | 14499 / 4006418525 |

The bar's "before" body is the r2 version from earlier the same day (it steps aside for the cookie notice and the email invite).

## Rollback

PATCH each embed back to its `-before.html` body with the current revision, re-sending category ESSENTIAL. No site publish is needed either way.

## Open, and not the site desk's to decide

- MEMBER49 has no end date, though the offer says Dec. 31.
- HOLIDAY49 still gives the old one-year deal to anyone who types it from an earlier email.
- A change to deal terms or codes needs a note on issue #34 before the email goes out, so the site changes the same hour.
