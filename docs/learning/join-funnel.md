# Learning loop: Join Funnel for Facebook and Instagram ads (from Nov. 29, 2026)

Owner request (Brenden, Nov. 29): he saw a Heyflow ad on Facebook that lands on one clean screen (bold headline, three numbered benefits, a "Create your profile" card with one email field and one big button) and wants the same for GatorBait.

Build: `deploy/join-funnel-20261129/` (embed, Playwright QA, screenshots, deploy steps). Not deployed at the time of writing; Jarvis deploys. Day 0 below means the first day ads point at `/join`.

## Hypothesis

A focused one-screen signup converts paid social clicks into email subscribers better than sending the same clicks to the homepage. The homepage has many exits (stories, the sale band, the menu) and its signup block sits below the first screen; the funnel has one action and it is on the first screen at 320, 390, 430 and 1366 px.

## Metric

**Signups per click** = new SUBSCRIBED contacts from the funnel / funnel visits.

- Visits: page views of `/?join=fb` (after the `/join` redirect). Read from Wix Analytics landing pages or GA4 `page_location` containing `join=fb`; record which source was used. Cross-check with Meta's link clicks and landing page views for the ad set.
- Submissions: Meta `Lead` events (fired once per accepted submission) and `gbm_join` dataLayer events with outcome `submitted`.
- New SUBSCRIBED contacts: contacts created through form `6babfee8` on or after day 0 whose `signup_source` is `join-fb`, with email subscription SUBSCRIBED. Until the hidden `signup_source` field exists on the form (see `deploy/capture-2026/README.md`, Measurement), the source is dropped on resend; then count new form contacts created during ad hours and subtract the site's normal daily baseline from the 7 days before day 0. Write which method was used.
- Confirmation rate = SUBSCRIBED / submissions. The form is double opt-in, so a submission is PENDING until the reader taps Wix's email. A low rate points at the confirmation email (deliverability, the sender rank noted in the capture README), not the funnel.
- Baseline: the same ad's clicks sent to the homepage (`/?utm_...`, no `join`). Before day 0, take the last 30 days of homepage visits from paid social and the new form contacts in the same window, or run one homepage ad set beside the funnel ad set at the same budget for the 7 days.

## Pass/fail by day 7

| Check | Pass | Fail action |
|---|---|---|
| Funnel renders | `LIVE=1 qa.mjs` passes on day 0 and day 7 | disable the embed (kill switch in the README) and fix |
| Clicks reach it | `/?join=fb` visits are at least 80% of Meta landing page views | check the redirect and the ad URL |
| Signups per click | at least 2x the homepage baseline, and at least 10% of visits submit | change one thing per the A/B list below |
| Confirmation | at least 60% of submissions are SUBSCRIBED within 48 hours | check the Wix confirmation email, not the funnel |
| Cost | cost per new SUBSCRIBED contact is at or below what Brenden sets before day 0 | pause or retarget the ad set |
| Sample | at least 300 funnel visits by day 7 | if fewer, extend the read to day 14 before judging |

Show the numbers behind the verdict in issue #34: visits, submissions, Lead events, SUBSCRIBED, the baseline and the spend.

## What to A/B next (one at a time, after day 7)

1. Headline: "Florida Gators news, free in your inbox." against "Every Buddy Martin column, free in your inbox." (names the draw) or "Never miss a Gators commitment." (recruiting angle; strongest near Signing Day).
2. Button copy: "Get GatorBait free" against "Send me the Gators news" and "Join free".
3. One field against two: email only (now) against first name plus email. Two fields may cut submissions and raise confirmation and open rates; it needs a first-name field on form `6babfee8` first (a Jarvis Wix write), so test it last.
4. Later: the consent checkbox from the live block against the consent line (Brenden's call), and benefits order with the Recruiting Desk first during the early signing and portal windows.

Split by the `join` value: `/?join=fb-a` and `/?join=fb-b` give `signup_source` `join-fb-a` and `join-fb-b` with no code change; copy variants need a small embed change keyed on that value.

## Design rounds (self-critique on screenshots)

- Round 1: the numbers in the benefit circles sat outside the circles (a description `span` rule beat the badge rule); the trust line sat under the Wix cookie banner on every width; at 320x568 the form was below the first screen; Escape did nothing because Wix moves focus to its scroll-to-top button behind the overlay; and the site's brand script attached its own close button over the funnel's X because the overlay was a `role="dialog"` that mentions "subscribe". Fixes: a separate class for descriptions, the trust line moved under the card, a short-screen layout that hides the kicker and benefit details, document-level Escape and focus containment, and `role="region"` instead of a dialog.
- Round 2: on phones the card jumped about 70 px down when the success state replaced the form, because the grid was centered vertically; the trust line's separator dots wrapped to the start of a line; and the trust line repeated "Unsubscribe anytime" from the fine print. Fixes: top alignment on phones (centering kept on desktop), two plain trust items, clearer copy for benefit 1. The final run checks that the card's top does not move on success.

## Lessons

- A site-wide script that styles or closes "newsletter" popups will treat any new `role="dialog"` signup as one of them. Check what the live page does to a new overlay, not just the overlay alone.
- Wix moves focus after load; anything modal-like needs its own focus handling.
- The consent banner sits above everything and must; plan the first screen so the form is visible above it on short phones.

- Dec. 13 weekly read: not measured this sweep (no new tagged data pulled for this loop); carried forward unchanged.
