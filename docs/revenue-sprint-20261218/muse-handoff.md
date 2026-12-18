# @Muse: member email handoff, Dec. 19 to 31 revenue sprint (prepared Fri. Dec. 18, 2026, about 4:45 p.m. ET)

Receiver of record: **Jarvis (controller)**, for Muse to execute. Muse owns member email. Nothing in this packet was sent, scheduled or changed in Wix. **Status: PREPARED. A posted handoff is not an acknowledged one.** Muse, reply "ACCEPTED" on issue #34 naming the exact sends below before any send.

Counts only on GitHub. Member-level lists are in Brenden's private sheet, tab "Sprint segments" (sheet id in the controller's notes). Item revision: this file at the commit on its PR; audience read from Wix on Dec. 18 about 4:40 to 5:15 p.m. ET.

## Brenden's approval

Brenden, Dec. 18, answering "send the segmented emails Dec. 19, 22, 26, 30, 31 (each at least 40 minutes after any other send) and a win-back to the 85 lapsed members": **"Go"**.

The approval covers the six sends below and nothing else: no extra sends, no G "final hours" email, no list changes, no automation switches. Hard lines in docs/START-HERE.md section 3 still apply (pricing, coupon and plan changes are Brenden's and another worker's, not Muse's).

## What the live read changed (read this first)

1. **The audience is smaller than the drafts assumed.** The README planned about 1,750 never-paid members in 3 segments of about 580. Wix shows 1,891 never-paid members, but only **522** can be emailed (subscribed, deliverability VALID, no do-not-email, bounce or spam label, not noticed Dec. 17). Unsubscribed, INACTIVE, bounced and "do not market" contacts are the rest. Do not widen the rule to reach more people.
2. **The win-back is not 85 people.** 85 is lapsed plan orders. They are 47 people with no active replacement plan; only **21** are sendable; **15 of those 21 already got the Dec. 17 "come back at $49" notice**. Brenden's "Go" named the 85; the rule below sends to the **6** not noticed and holds the 15 for Brenden. Report this to him; do not send the 15.
3. **Dec. 17 notice recipients are held from every sale send.** The notice went to 158 addresses (two waves, from Brenden's Gmail); 28 of them were sent in error (All Access already active, Brenden's count). Today 34 of the 158 hold an active All Access-type plan (broader rule plus Dec. 18 comps and second orders). All 158 are excluded from the sale sends until Brenden says. Effect on the sale audience: 1 person removed.
4. **The $49 plan price and the MEMBER49 extension were not live when read.** ALL ACCESS ANNUAL read $99 a year on the plan. MEMBER49 was last verified Dec. 18 (README) as expiring Dec. 31, 11:59:59 p.m. ET; the coupon query returned no rows here, so the coupon was not re-read. Another worker is extending it to Jan. 15 and setting the plan to $49 through Dec. 31. Copy below works either way; see "Offer line".

## Exact inclusion rules (apply fresh at every send)

A contact is in the **sale audience** only if ALL are true:
- Email present; subscription status SUBSCRIBED; deliverability VALID (not NOT_SET, INACTIVE, BOUNCED or SPAM_COMPLAINT). Stricter than START-HERE on purpose: the account rank is BAD.
- No label with do-not-email, bounced, spam-complaint or do-not-market (labels: gatorbait-do-not-market, do-not-email-bounced-or-complaint, spam-complaints, bounced, removed-in-list-cleanup).
- Never held a non-DRAFT order on any plan other than Free Reader Access or FREE (ever-paid and comped contacts are out).
- No active, paused or pending plan of any kind, including Magazine-only (30 sendable Magazine-only holders are held out; Brenden's call) and the three Support GatorBait plans (0 holders).
- Not one of the 158 Dec. 17 notice recipients.
- Not unsubscribed. Re-check status in Wix immediately before each batch; anyone who unsubscribed or bought since the last send is dropped.

**EXCLUDE always:** anyone with an active paid plan that includes All Access (303 sendable contacts in this state today), anyone unsubscribed or opted out, bounced or complaint-flagged addresses, and the 28 wrongly noticed (covered by the 158).

**Win-back audience:** a paid plan that ended or was canceled from Sept. 1 to the send date, no active replacement plan, plus every sale-audience condition on email status. Send only the "OK" rows (not noticed Dec. 17); "HOLD" rows wait for Brenden.

## Counts and spot check (Wix, Dec. 18, about 5:15 p.m. ET)

| Segment | Count | Note |
|---|---|---|
| Contacts in Wix / plan orders read | 2,773 / 1,751 | all statuses |
| Sendable contacts, all kinds (SUBSCRIBED + VALID + no label) | 934 | |
| of those, active All Access-type plan (excluded) | 303 | the real payers |
| of those, Magazine-only active (held) | 30 | |
| **Sale audience** | **522** | 479 never-paid members + 43 non-member subscribers |
| Sale batches | 3 x 174 (Dec. 19, 26, 30) or 2 x 261 (Dec. 22, 31) | split the list in order |
| Dec. 17 notice recipients | 158 (151 found as contacts) | all held from sale sends |
| Win-back: lapsed plan orders | 85 | matches the README |
| Win-back: people, no active replacement | 47 | |
| Win-back: sendable | 21 | |
| Win-back: **send (not noticed)** | **6** | |
| Win-back: **hold (noticed Dec. 17)** | **15** | Brenden decides |
| Win-back: not emailable (unsubscribed, inactive, bounced) | 26 | |

Spot check: 10 per segment (never-paid members, non-member subscribers, win-back), each re-read with a fresh contact GET and a fresh plan-orders read by member. **30 of 30 passed** (SUBSCRIBED, VALID, no active All Access plan; never-paid or lapsed as the rule says). Samples are in the private sheet only. Known limits: the 158-address notice list came from Gmail sent mail; 7 of the 158 are not Wix contacts. Two or three addresses in the sale list look like typos or throwaways; Muse may drop them (see the sheet), and must not add any.

## Stop conditions (Muse stops and posts on #34, sends nothing more)

1. A segment count at send time is off from the table by more than 5% (sale 522: outside 496 to 548; win-back send list of 6: any change of more than 2).
2. Any recipient in a batch holds an active All Access-type plan, or is on the Dec. 17 notice list, or is unsubscribed.
3. The offer line cannot be made true (see below), or Brenden changes or withdraws the approval.
4. A batch bounces above 5%, or two or more spam complaints arrive on a send. (Added by this packet for the BAD sender rank; Brenden may loosen it.)
5. Any send would land inside 40 minutes of another send, including the new-post story email (automation `e4ff0da9`, left as it is; do not switch it).

## Offer line (true either way)

Before each send, read MEMBER49's expiry and the plan price in Wix, then use the matching variant. Replace the text in the double brackets.

- **If the extension is live:** "All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Jan. 15." [[END = Jan. 15]]
- **If not yet live (today's state):** "All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31." [[END = Dec. 31]]
- Always after it: "Renews at $49 a year until canceled. All sales final."
- If the plan itself is $49, keep the code line as written (the code still works); never say the code is unnecessary.

**Wording that changes after Dec. 31:** every [[END]] and the Dec. 30 and Dec. 31 urgency lines. If the extension is not live by Dec. 30, use variant X of E and F. If it is live, use variant Y. If Jan. 1 passes with no live offer, no email goes out.

House rules for all six: sender brenden@gatorbaitmedia.com (the only real mailbox; info@ is not one); only link is GatorBaitMedia.com (the gift how-to link below is on our own site); no outside links; no refund language; no member names in subject; plain text first; no image unless a real credited GatorBait photo; subject under 45 characters, no all caps, no "free"; unsubscribe link from Wix stays; do not link or name the separate Gift Membership product or say "give a year". Pull "three real recent headlines" from the site on the send morning; do not write them from memory.

## The six sends (all times ET)

| # | Date, time | Email | Audience | Batches |
|---|---|---|---|---|
| 1 | Sat. Dec. 19, 10:00, 10:45, 11:30 a.m. | A. Christmas gift | sale audience (522) | 3 x 174 |
| 2 | Tue. Dec. 22, 8:15, 9:00 a.m. | B. Before Christmas | sale audience, fresh read, buyers dropped | 2 x 261 |
| 3 | Tue. Dec. 22, 11:00 a.m. | C. Win-back | win-back "OK" rows (6) | 1 |
| 4 | Sat. Dec. 26, 10:00, 10:45, 11:30 a.m. | D. New Year | sale audience, fresh read | 3 x 174 |
| 5 | Wed. Dec. 30, 8:15, 9:00, 9:45 a.m. | E. Two days left | sale audience, fresh read | 3 x 174 |
| 6 | Thu. Dec. 31, 8:00, 8:45 a.m. | F. Last day | sale audience minus buyers, fresh read | 2 x 261 |

Every gap between any two sends is at least 40 minutes (smallest: B 9:00 to C 11:00 is 120). Dec. 31 is bowl day (kickoff noon ET): no story email may fall within 40 minutes of the 8:00 or 8:45 a.m. sends. Not approved, so not scheduled: the README's "G final hours" email.

### A. Dec. 19, 10:00 / 10:45 / 11:30 a.m.

Subject: A $49 Christmas gift for a Gator fan
Preview: All Access Annual, code MEMBER49. Renews at $49.

Body:
Hi,

If there is a Gator fan on your list, here is an easy one.

[OFFER LINE]

All Access is every story, every Buddy Martin and Franz Beard column, the recruiting and portal coverage and the Magazine.

Gifting it? Sign up with their email, use code MEMBER49 at checkout and their access starts right away. The steps are at GatorBaitMedia.com/post/give-gator-fan-all-access-49-gift-how-to.

This week on GatorBait:
- [headline 1, from the site]
- [headline 2]
- [headline 3]

Renews at $49 a year until canceled. All sales final.
Brenden
brenden@gatorbaitmedia.com

### B. Dec. 22, 8:15 / 9:00 a.m.

Subject: Gift All Access before Christmas
Preview: Sign up with their email, use MEMBER49.

Body:
Hi,

If you want to give GatorBait for Christmas, this week is the time.

[OFFER LINE]

Sign up with the gift person's email, use code MEMBER49 at checkout, and their All Access starts the same day. Steps: GatorBaitMedia.com/post/give-gator-fan-all-access-49-gift-how-to.

Renews at $49 a year until canceled. All sales final.
Brenden

### C. Dec. 22, 11:00 a.m., win-back (6 "OK" rows only)

Subject: Your Gators coverage is waiting
Preview: Come back at $49 with code MEMBER49.

Body:
Hi,

You were a GatorBait member and we would like you back.

Since you left: [three real headlines, e.g. recruiting and portal, a Buddy Martin column, the Magazine].

[OFFER LINE]

Sign in at GatorBaitMedia.com with the email you used before. Questions: reply to this email.

Renews at $49 a year until canceled. All sales final.
Brenden

### D. Dec. 26, 10:00 / 10:45 / 11:30 a.m.

Subject: Start 2027 with the Gators
Preview: $49 for a year of All Access.

Body:
Hi,

One paragraph on what is next: [bowl game, portal and 2027 schedule. Confirm every fact on the site before writing it].

[OFFER LINE]

The Magazine is $49.99 a year. [Confirm price on the site before send.]

Renews at $49 a year until canceled. All sales final.
Brenden

### E. Dec. 30, 8:15 / 9:00 / 9:45 a.m.

Variant X (offer ends Dec. 31):
Subject: Two days left at $49
Preview: MEMBER49 ends Dec. 31 at 11:59 p.m.

Body: "The $49 price ends Dec. 31 at 11:59 p.m. ET." Three bullets: stories members read this month, the Magazine, the Buddy Martin column. [OFFER LINE, END = Dec. 31]. Renews at $49 a year until canceled. All sales final. Brenden

Variant Y (extension live, ends Jan. 15):
Subject: $49 All Access, still open
Preview: MEMBER49 works through Jan. 15.

Body: "The $49 price runs through Jan. 15." Same three bullets. [OFFER LINE, END = Jan. 15]. Same closing.

### F. Dec. 31, 8:00 / 8:45 a.m.

Variant X:
Subject: Last day: $49 for a year of GatorBait
Preview: Code MEMBER49 ends tonight at 11:59 p.m.

Body: Two sentences and [OFFER LINE, END = Dec. 31]. "Renews at $49 a year until canceled. All sales final."

Variant Y:
Subject: New Year's Eve: $49 All Access
Preview: Code MEMBER49 works through Jan. 15.

Body: Two sentences, [OFFER LINE, END = Jan. 15], same closing. Do not call Dec. 31 the last day.

## What Muse reports back on issue #34

1. **ACCEPTED**, naming this packet's PR and the six sends, before the first send. If a rule above cannot be met, say which, and send nothing.
2. Before each send: the re-read counts per segment against the table, and the offer-line variant used (counts only, no addresses).
3. After each batch: **sent, bounced, unsubscribed, complaints**, the Wix campaign statistics read, and the time. "COMPLETED" only when the provider statistics show it; "VERIFIED" when Jarvis has read them independently.
4. Within 24 hours of each send: orders by code (MEMBER49) from Wix, counts only. GA4 undercounts; do not use it.
5. Anything held or skipped, with the reason, including the 15 held win-back rows and the 158 held notice recipients.

Stages today: PREPARED (this packet) → SENT (none) → ACCEPTED (none; Muse must reply) → COMPLETED (none) → VERIFIED (none). The receiver is Jarvis for the controller record and Muse for the sends. This role sent nothing and created no schedule.

## Open items for Brenden (one recommendation each)

1. 15 lapsed members already got the Dec. 17 offer: **recommend hold them**; send the win-back to the 6 only.
2. Notice recipients (158) held from sale sends: **recommend keep held through Dec. 26**, then release only the ones with no active All Access plan.
3. Extension and $49 plan price: confirm live before Dec. 22 so B and C use the right line.
