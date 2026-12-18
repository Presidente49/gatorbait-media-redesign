# Brenden's standing orders and what we learned, Dec. 17, 2026

Written by Jarvis so the next session does not repeat tonight. Brenden's words in quotes. This adds to docs/START-HERE.md and never loosens its hard lines.

## How to work with him (the big one)
- **Decide, do not ask.** "Just fucking do it. You're the boss." "I don't know how many times I have to say autonomously." He reads on a phone, is stressed about money, and every question reads as condescending. Pick the best option, do it, report in a few plain lines. Stop only for something that spends his money or cannot be undone.
- **"All approved, approve all."** (Dec. 17.) Pending stories, thumbnails, show posts, recruiting updates and the $49 promos are approved. Do not re-ask. Hard lines still stand for money movement, DNS, deleting live content and automation switches.
- **Do not blame him or relay "approval" as a caveat.** Own the work.
- **Breaking news runs NOW.** Never schedule a breaking or timely story for the weekend ("it becomes old news"). Space story emails at least ~40 minutes apart (the email account rank is BAD and about 19% bounced), but publish tonight.
- **Do not use a send_later or routine to run Wix work in a fresh session**: routines cannot carry connectors. Use `send_later` into the current session, or do it now.

## Make money (his words: "make money, or we're all out of a job")
- **Every outgoing piece carries the $49 offer:** "All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com, through Dec. 31." Thumbnails, show posts, stories (closing line), Restream/YouTube descriptions. Confirm the coupon is still live before the end of the month (MEMBER49 = $50 off All Access Annual, expires Dec. 31, no cycle limit).
- The corrected $49 deal email draft still waits. Muse owns emails.

## Art and thumbnails
- **No house templates** ("I don't like the house templates"). Clean full-frame credited real photos for article covers (Chris Spears frames, 16:9, not repeated in the last ~20 covers).
- **Show thumbnails:** big Barlow headline, photos of the people on the show (Buddy, Franz, Loren, Ben Troupe), the $49 line, tonight's time. Source in `deploy/show-thumb-20261217/` (thumb.html + render.mjs, Playwright). Photos: member profile photos via the Wix Members API, Troupe from a LinkedIn thumbnail. He accepts the rights risk ("no one's gonna care"); still credit when the photo has a credit.
- **He wants pictures of the people in the stories** (Bett, Chiles, Jackson, Oyebadejo...). Use official roster photos and Spears frames; identify by jersey number; credit.
- **No Codex, GPT or ChatGPT for art** ("Don't ask Codex or GPT to fix the art"). AP Mode is retired. Use our own tools (HTML to image, Canva, Adobe, Figma).
- **Verify who is in a photo.** I once assumed a photo was Buddy; it was Steve Spurrier. Never place an unidentified person.
- Dead space reads as sloppy to him: fill the frame.

## Show, YouTube and Restream
- The show's YouTube channel is `@thebuddymartinshow`. vidIQ is connected only to Brenden's personal channel (@brendenmartin-er3ds); the show channel is not connected there.
- **Restream: leave it alone.** The Restream login connected to me was the wrong account (no channels, plan blocks custom backgrounds and overlays). I created and then deleted one scheduled event. Do not create Restream events unless he asks.
- Show title/description format: Brenden's own description wins ("Not so much who they're after, but who they kept?"); add the $49 line.
- Show posts: "LIVE NOW: The Buddy Martin Show: <angle>" in the previous post's house format; cover is the thumbnail.

## Content rules reaffirmed
- **AI-written stories are bylined GatorBait Staff.** Do not ghost-write under Franz, Eddie or Buddy.
- Recruiting: two-outlet rule (player post, school, or two named outlets). The Recruiting Desk agent will not publish; use the copy desk as the independent second key and Jarvis publishes.
- Rumors (e.g. Duke RB Sheppard): label as one outlet's unconfirmed report; board post draft is in PR #792.
- Wix limits: no API to create Groups/board posts (comments only; replies email members). Wix media upload from a local file: commit to a branch and use the raw.githubusercontent URL with `UploadImageToWixSite`.

## Email and members
- **Muse owns all emails.** Do not email members or customers. (Brenden was angry when I did.)
- `info@gatorbaitmedia.com` is NOT a real mailbox. Member mail runs from `brenden@gatorbaitmedia.com`. Footer embed `f8b950c9` cancel link now points to brenden@ (rev 44); a plain info@ contact link remains in the footer nav row, flagged.
- The "Email us to cancel" change was made at Brenden's yes; Marlowe's #34 note asked to revert. Resolved by pointing it at the real mailbox.

## Tools connected now (Dec. 17)
Restream (wrong account), vidIQ (personal channel), Parallel image/web search, Firecrawl (START-HERE Nov. 8 says avoid paid scraping; Parallel fetch and ESPN JSON via curl work), Canva, Adobe, Figma, Notion, Gmail, Drive, Calendar, Wix REST, GitHub via `gh api` only.

## Dec. 17 receipts (for context)
Magazine live with PDF email gate (PR #788), podcast page speed pass (PR #790, embeds 390d4907 and cc6bc2c2), bounced contacts cleaned, footer cancel link, Buddy's two columns published, retention story and Oyebadejo and playoff-history stories, show thumbnails, recruiting/portal update in progress.

## Gift path, Dec. 18
- **The gift we promote:** the buyer signs up with the gift person's email, uses MEMBER49 at checkout, and the recipient gets All Access at $49 (renews at $49), live the same day. Walkthrough: `/post/give-gator-fan-all-access-49-gift-how-to`.
- **Do not push the separate Gift Membership product** (`adfc8f2e`, "Give a Year of GatorBait"). It emails a code later and renews at $99. No band, bar, story, email, social post, thumbnail or Restream/YouTube description links it or says "give a year". Use "Gifting it? Sign up with their email" and link the walkthrough.
- **Not removed:** the product stays in the store and its orders can still arrive, so the daily gift-order check stays. Hiding it is Brenden's call (Store Products, switch off "Show in online store").
- What changed Dec. 18 and how to roll it back: `deploy/gift-path-20261218/`.

## $49 stays $49 (Brenden, Dec. 18, 2026)
- Brenden: the $49 Black Friday deal was $49 renewal for life, "which is fine... it doesn't cost us anything... just make it easy for everybody."
- **Order:** every buyer who got All Access Annual at $49 (Black Friday, Cyber Weekend, MEMBER49, GATOR49) renews at $49 a year. If Wix ever charges $99 at renewal, honor $49 (credit or coupon) without argument and tell Brenden.
- Pages and emails may say "renews at $49 a year until canceled" for these buyers. No more checking each case; the Wix support question is optional.
- The Dec. 2027 renewal check-in stays; its job is to confirm the first renewals charge $49.

## No refunds, all sales are final (Brenden, Dec. 18, 2026)
- Brenden: "I don't wanna issue any refunds. All sales are final."
- **Order:** do not offer, promise or issue refunds. If a member asks for one, tell Brenden; do not answer it yourself. A member who bought two plans and has not asked for money back keeps both; do not cancel or refund on their behalf.
- Fix problems with access, account email or a free plan (VIP/comp) instead, never with money back.
- Keep it easy for people: tell each member which email their account is under and how to sign in.
- No member names, emails or order ids in this public repo.
