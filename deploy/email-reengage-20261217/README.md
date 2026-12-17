# Re-engagement email for the Gators Basketball Magazine (prepared Dec. 17, 2026, NOT sent)

Nothing here sends, schedules or changes a contact. Counts only; no contact data.

## Why this is a file and not a Wix draft
Wix Create Campaign makes a draft from HTML but takes no audience. The audience is chosen only at Publish (`emailDistributionOptions`: `contactIds`, `labelIds`, `segmentIds`, `activeContactsOnly`) or in the dashboard. A draft with an audience cannot be made by API.

## Copy
- Subject (44 chars): see `subject.txt`
- Preheader: see `preheader.txt`
- Body: `email.html` (from `deploy/magazine-2026/basketball/email-teaser.html`). Wix adds the unsubscribe/preferences footer and business address; keep them.
- Offer: All Access $49 a year through Dec. 31, renews at $49, one per customer, MEMBER49 only if checkout shows $99 (same wording as the live site).
- No "keep GatorBait alive" wording, no countdown or invented urgency.
- Differs from the new-post email "GatorBait Magazine: No. 7 Gators basketball, trackers, columns".
- Record/rank (9-2, No. 7) go stale after Fri. Dec. 18, 6 p.m. ET (Grand Canyon). Update or send before tip.

## Audiences (live read Dec. 17, counts vary by about 8 between reads)
- A, post-email: SUBSCRIBED + VALID, about 926 to 934.
- B, re-engagement: SUBSCRIBED + INACTIVE, about 853 to 861.
- Excluded: UNSUBSCRIBED, BOUNCED, SPAM_COMPLAINT, NOT_SET, PENDING, label "EXCLUDE - GatorBait Do Not Market".
- Labels are not consent. The "New Confirmed Signups" label sits on contacts whose status is NOT_SET, so never target by label alone: use a segment with status = SUBSCRIBED and deliverability filter.

## What Brenden clicks (Wix dashboard, Marketing, Email Marketing)
1. New campaign, paste `email.html` (HTML), set subject and preheader from the txt files, sender as usual.
2. Recipients: a segment/filter of Subscribed + Inactive (B). Do not tick all contacts.
3. Send test to himself. Check phone width. Then send only on his yes (hard line unchanged).
