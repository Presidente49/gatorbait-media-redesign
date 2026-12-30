# GatorBait homepage · December 16, 2026

## What visitors see

The public homepage opens with a next-game strip, the masthead, a holiday membership offer, a “Help keep GatorBait going” appeal, and a Top 25 scoreboard before the first headline. A fixed holiday bar repeats the sale at the bottom. The current lead is the morning column on Florida’s 2027 SEC schedule. The existing sale, appeal and scoreboard compete for the same opening screen. [Public homepage](https://www.gatorbaitmedia.com/)

## Front page direction

1. Open on the day’s reporting. Keep the GatorBait masthead, section navigation and one small Join link. Follow directly with the lead photo, headline, byline and credit. On phones, show the headline in the first screen. On desktop, give the lead two-thirds of the page and put the other fresh stories beside it.
2. Give each desk its own rhythm. Let Chris Spears’ sideline photography carry the news lead. Set Buddy and Franz side by side as signed columns on warm paper. Give the show a dark studio band and one playable episode or canonical replay link. Give the magazine a portrait cover with room to read its name. Use Barlow to tie the sections together and reserve orange for points of emphasis.
3. Put scores and the next game after the latest reporting. Move the existing widgets with their filters and game destinations intact. When a Florida game is live, a compact score link beside sports navigation can bring fans to that scoreboard. Only the verified feed should set the live state.
4. Keep the initial view free of campaign bands and sticky sale bars. The existing Join utility takes an interested reader directly to plans. Give the About story a quiet link lower down. Reserve gifts to the publication for checkout.
5. Connect the production template to the existing published feed. Include at least the newest three unique stories using America/New_York publication timestamps. Reuse an editor-selected lead only once. Keep credits and bylines attached to their stories and refresh artwork with the lead. The proof is a dated snapshot.

## Changes prepared for the Wix publisher

The companion script verifies the SHA-256 of all four December 16 source exports before creating local replacement files. It makes no network requests. Run with Python 3 and two directory arguments, original HTML exports and a new output directory. Export numbers below are local identifiers. Match by content, title and current native revision when integrating. Back up each embed and roll back from those backups if the post-release checks fail.

| Owner | Prepared change |
| --- | --- |
| GBM_GIVE_BAND_V1 (51) | Retire the campaign on the homepage and article pages. Its magazine placement was already dormant. |
| GBM_HOL_BAND_V1 (52) | Remove the homepage insertion. Existing article and magazine holiday placements retain their schedule and destinations. |
| GBM_STORY_SUPPORT_V1 (59) | Keep the About card and remove the redundant companion support pitch. |
| GBM_HOLIDAY_BAR_V1 (65) | Restrict the sticky holiday offer to its existing article route. Existing dismissal and bottom-padding cleanup remain in place. |

These edits remove the solicitations at the code that owns them. The scoreboard relocation and graphic redesign belong in the homepage template, using the separate visual proof. Integrate the proof into the existing shell so live feeds, search, account navigation and footer links keep working.

## Checkout

The current support embed (67) mounts beside plan terms on /pricing-plans and /pricing-plans/subscribe. The latter actually presents four plans and Buy Now buttons. The contribution instructions offer separate payment methods. This is a plan-selection placement. The existing code does not demonstrate a donation being added to a Wix order. [Live plan selector](https://www.gatorbaitmedia.com/pricing-plans/subscribe)

Move that invitation off the plan selector. Verify the actual checkout reached after a plan is selected and which extension points the site's installed Pricing Plans version supports. If supported there, use a single collapsed “Make an optional contribution to GatorBait” control, initially off. Keep any separate-payment method explicitly labeled and preserve the buyer’s selected plan and checkout state. Verify that skipping it leaves price and renewal terms untouched. Keep the appeal off public pages if checkout placement cannot be verified. [Wix Pricing Plans purchase flow](https://support.wix.com/en/article/about-pricing-plans-purchase-features)

## Research and release checks

Baymard’s 2026 homepage benchmark and Nielsen Norman Group’s banner-blindness studies support making the main task obvious and reducing competing ad-like elements. The decision to lead with Florida coverage is specific to this publication. Load the lead image early with reserved dimensions and size the lower images for their actual slots. [Baymard 2026 benchmark](https://baymard.com/research/homepage-and-category-usability) · [NN/g eye-tracking research](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/) · [Google image loading and LCP](https://web.dev/articles/optimize-lcp)

Before release, compare the Wix preview at 390 × 844 and 1440 × 900. Check the lead is identifiable on first paint, the three offer placements stay absent after delayed widgets mount and after back navigation, section links reach the correct content, photo credits survive cropping, and the masthead Join link and footer cancellation link are keyboard-accessible. Exercise scores, article-to-home navigation, plan selection and checkout without submitting payment. Repeat on the ordinary public URL after publication.

Compare homepage-to-article clicks per homepage session, Join-to-checkout completion, and mobile layout shifts against the previous equivalent weekdays. Segment mobile and desktop and annotate game days and the holiday campaign. Establish a baseline before estimating any lift.
