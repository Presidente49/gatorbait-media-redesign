# GatorBait Media: 30-Day Revenue Plan (Dec. 6 to Jan. 5)
Internal working doc. Read-only research; nothing sent, changed or priced. Sources: deploy/dept-ideas (BENCHMARK, ROUND-TWO-BRIEF, outreach/prospects.md, ops), skills/gatorbait-agency, CURRENT-STATE, START-HERE, deploy/cyber-weekend-20261127.

## 1. Five levers, ranked (impact / effort / risk)
Context: season over (8-4, regular season ended Nov. 27); bowl/portal/recruiting news carries the month. $49-first-year sale ended Dec. 1. Merch is paused by Brenden until he says go.

| # | Lever | Impact | Effort | Risk | First concrete step | Needs Brenden's yes? |
|---|---|---|---|---|---|---|
| 1 | Local sponsorships + sponsor-read rate card (show + newsletter) | High | Med | Low-Med (FTC, audience proof) | Draft a one-page rate card with 3 units: 30-sec Buddy Martin Show read, newsletter sponsor block, "presented by" on one recurring segment. Pull verified audience counts first (GA4 via Windsor, Wix newsletter stats, show downloads/views); leave unverified numbers off. Reuse the 10 vetted Gainesville prospects in outreach/prospects.md. | Prices (money). Any send of outreach to a business: draft only until he approves. |
| 2 | Membership: offers + annual pricing | High | Low | Med (existing 430 annual payers; GATOR49 renews at $49 forever for 10 buyers) | Do not run a new discount. Propose a Jan. "NFL Draft/Portal season" annual push at list ($99) with a 7-day trial (already on plan), plus a gift-membership angle. Read orders first (counts only). Recommend a dated, first-cycle-only code if any discount at all. | Yes: any price, coupon, plan change and any subscriber send. |
| 3 | Magazine sponsor slot | Med | Low | Low | Add one "Presented by" slot to the next issue JSON (cover-adjacent or back page), same exclusivity-per-category rule as outreach. Sell it as a bundle with lever 1 to the same prospect. | Price; the send of any issue email. |
| 4 | Affiliate / ticket partnerships | Low-Med | Med | Med-High (FTC, ticket resale terms, UF marks) | Research only: list 3 programs (ticket marketplaces, travel/hotel for road games, streaming bundles) with terms, cookie windows, and whether they allow editorial links. Draft disclosure line. Test one link in a single travel-guide post. | Account sign-up (account connection). Nothing live until approved. |
| 5 | Merch (original designs, no UF marks) | Med later, ~0 in 30 days | High | High (licensing, fulfillment, Brenden paused it) | Prep only: finish docs/merch/LAUNCH-PLAN-2026-10-25.md checklist: confirm supplier fulfillment, Shopify trial store access, and a UF-mark scrub of every design. Today merch is Baker's on Itemorder; "Shop Gear" forwards there. | Yes to launch, store connection, spend, and any provider change. |

Why this order: sponsorship and membership convert existing audience with no new build; the Magazine slot piggybacks on an issue already produced; affiliates and merch add compliance and ops load for small 30-day return.

## 2. Outreach templates (public business contacts only, no personal emails)
Ten categories, by market. Gainesville names are the already-vetted list in outreach/prospects.md; other markets need the same public-source check (existing Gators-adjacent sponsorship, public website/main line only).

| # | Category | Gainesville | Jacksonville | Tampa | Orlando |
|---|---|---|---|---|---|
| 1 | Personal-injury / law firm | Meldon Law (vetted) | local firms with radio/TV buys | same | same |
| 2 | Auto dealer group (one per season) | BMW dealers, Davis Automotive (vetted) | dealer groups | dealer groups | dealer groups |
| 3 | Insurance / home services | Tower Hill (vetted) | regional carriers | regional carriers | regional carriers |
| 4 | Health / sports medicine / ortho | UF Health Ortho (unconfirmed), Gainesville Prosthetics (vetted) | ortho clinics | ortho clinics | ortho clinics |
| 5 | Restaurants, bars, game-day watch spots | Downtown/Midtown bars | Riverside/Beaches | Channelside/SoHo | Thornton Park |
| 6 | Real estate / mortgage / builders | local agents | agents | agents | agents |
| 7 | Home trades (plumbing, HVAC, roofing, signs) | Quality Plumbing, Gainesville Neon & Signs (vetted) | trades | trades | trades |
| 8 | Banks / credit unions / financial advisers | local credit unions | same | same | same |
| 9 | Travel: hotels, charter, tailgate rentals for road games | local | local | local | local |
| 10 | Printing, apparel, promo products (non-merch competitor check) | local | local | local | local |

Rules: one sponsor per category per season; no sponsor sees fan emails; NIL collectives and recruit-adjacent sponsors need review (see risks). Do not claim "official Gators partner."

**5-line pitch draft: category 1 (law firm), DRAFT ONLY, not sent**
Subject: A sponsor spot on The Buddy Martin Show for [Firm]
Hi [First name],
GatorBait Media is an independent Gators site, newsletter and magazine, with Buddy Martin's weekly show. We keep a small number of sponsor spots, one per category, so your firm would be the only law firm.
The offer: a 30-second sponsor read on the show plus a "Presented by" block in our newsletter, with audience numbers we will share before you commit. [verified numbers go here]
We label every sponsorship clearly, so readers know it is paid and trust us (and you) more for it.
Can I send a one-page rate card, or take 15 minutes this week? Happy to work around your schedule.
[Sender name, GatorBait Media, business line]

## 3. KPI table
| KPI | Measured today by | Baseline | Notes |
|---|---|---|---|
| Sessions | GA4 (property 340655495) via Windsor `get_data` | UNKNOWN. Sept. ledger showed GA4 gaps (4 of 7 days empty) and a large "Direct" bot-like share; Windsor has returned account-limit warning rows that must not count as zero. | Fix the pipe first; Sunday Ledger (deploy/dept-ideas/ops) is the weekly pull. |
| Newsletter subscribers (free) | Wix Email Marketing / contacts | UNKNOWN in repo (counts deliberately kept out of files) | Pull a count at start of the 30 days. |
| Members (paid) | Wix Pricing Plans / orders (not the dashboard conversion widget) | 567 active memberships on Nov. 21; 430 annual ($99): 297 All Access Annual, 133 older GatorBait Annual. Since Nov. 27: 10 paid orders on GATOR49 + 3 RENEW49 sign-ups (Nov. 19) | Weekly Monday scoreboard in docs/loops/conversion.md. |
| Sponsor conversations | Not tracked. Proposed: a simple sheet (prospect, category, date, stage, price quoted) | 0 logged. Gmail draft exists with no recipient; nothing sent | Start tracking on day 1. |
| Merch orders | Baker's Sporting Goods (Itemorder/OrderMyGear) today; Shopify trial store untouched | UNKNOWN (no data connected); Shopify has no live sales | Do not promote merch yet. |
Also unknown: show downloads/views (vidIQ returned no authorized YouTube channel); social reach (Metricool has no connections; Windsor has Facebook/Instagram connected).

## 4. Risks
- **UF licensing:** no UF marks (Gator head, script Florida, "Gators" on products) in merch or sponsor creative without a license; "unofficial/independent" language; never imply official partnership. Sponsors that are official Gators Sports Properties partners may have category conflicts with their own deals.
- **FTC:** every paid read, sponsor block and affiliate link needs a clear disclosure (e.g., "Sponsored by", "We earn a commission") placed with the content, spoken on the show and shown on screen/in email; no undisclosed tickets or comps.
- **NIL / recruits:** no payments or merch tied to named recruits or players; NIL collectives as sponsors and any recruit imagery/quotes need a compliance read; minors' content needs care; no implied inducements.
- **Pricing/subscribers:** GATOR49 buyers renew at $49 forever; any coupon change, expiry edit or sale needs Brenden's yes and an orders check first. Subscriber sends and email volume stay under his authorization.
- **Claims:** do not cite audience numbers that are unverified; the Sept. GA4 data looked partly bot traffic.
