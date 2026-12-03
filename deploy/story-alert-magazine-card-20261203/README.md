# Automatic story email: Magazine card for the National Signing Day edition (Dec. 3, 2026)

Owner (Brenden, Dec. 3): "in the automation email, we're running the old magazine cover." He also said "Allow all Wix api yes to all", which covers the Wix tool prompts only; every hard line in `docs/START-HERE.md` stands.

**Live since about 11:21 a.m. ET (16:21Z), Thursday, Dec. 3.** Content only, through Set Email Content, on the automation that emails every new post.
- No automation was switched on or off. The trigger, audience, sender and status were not touched (typed email-action settings read the same before and after, FNV `d6cf938e`).
- No post was published and no subscriber was emailed. One test email went to brenden@gatorbaitmedia.com only.

## What was wrong

The story email's Magazine block still showed the Flowers in Flight cover and "Flowers in Flight: the Florida State postgame edition". The live Magazine has been the National Signing Day edition since Dec. 2. A scan of all 13 regions found no other stale Magazine or sale text. The Recruiting Desk block (`...1a12`, `...1a13`) is current.

## What changed

| Region | Before | After |
|---|---|---|
| `...1a06` (image) | `d3cfa5_ec319961...` Flowers in Flight card, alt "GatorBait Magazine cover, Flowers in Flight: J'Vari Flowers leaps for an interception against Florida State. Photo illustration; photo by Chris Spears, GatorBait Media." | `d3cfa5_2c5d7640f71947eba93c2e28383b033f~mv2.jpg`, 1600 x 900, alt "GatorBait Magazine cover, National Signing Day edition: Florida's 2027 class signs, 27 of 27 signed. Graphic: GatorBait Media." |
| `...1a07` (headline and link) | "Flowers in Flight: the Florida State postgame edition" | "National Signing Day: Florida's 2027 class signs" |

The card still links to `/magazine?utm_source=email&utm_medium=story_alert&utm_campaign=magazine`, and "Open the Magazine →" is unchanged. The other eleven regions, the subject (`${title} | GatorBait Media`) and the preheader are byte for byte as stored.

Integrity (FNV-1a 32-bit over the UTF-8 of the compact JSON the API returned):
- Content before: `da1d658d`, 19,392 characters, 13 regions. Content after: `08118886`, 19,349 characters, 13 regions in the same order.
- Typed email-action settings: `d6cf938e` before the test send and after it.

## The card

`cover.html` redraws the live Signing Day cover at email size (1600 x 900): the owner's gator-scale background (`assets/brand/gatorbait-background-gator-scales-1920x1080.jpg`), the brushed-chrome and hot-orange display fills with the blue extrusion, the kicker tag, the "27 of 27 signed" numeral and the 27-step meter, all from `sports-live/src/magazine-signing.css`. Barlow and Barlow Condensed only (`sports-live/gameday/fonts`, `assets/weather`). No recruit photos and no star counts, as on the live cover. `build-card.mjs` renders it with Chromium and writes `assets/magazine/2026-12-03-email-card-signing-day-1600x900.jpg` (345,137 bytes, sha256 `4287a9929015625350a5286f47932f8f8bf5fd06cd8ba837b8b02117af245aff`).

Media Manager copy: `d3cfa5_2c5d7640f71947eba93c2e28383b033f~mv2.jpg`, READY, 1600 x 900, the same bytes (sha256 match on `static.wixstatic.com`). It was uploaded from `raw.githubusercontent.com` at the commit SHA, because jsDelivr refused this branch's new commit ("Package size exceeded the configured limit of 50 MB"; the repository is about 840 MB). Older, already cached SHAs still serve, as the Royal column cover does at its merge SHA.

The image carries the edition's date ("Wednesday, Dec. 2, 2026") and the Dec. 2 count, so it is a record of that edition. It must be swapped when the Magazine edition changes (see below).

## Verification (Dec. 3)

- **Gate before writing:** live content FNV `da1d658d` and 19,392 characters, 13 regions, regions `1a06` and `1a07` exactly as recorded, or nothing is written.
- **Read back and provider preview with a real post payload** (post `be4855ac`): 15 of 15 checks passed in the write call itself: same regions in the same order, the other eleven unchanged, stored image id/url/size/alt/link, stored headline, subject and preheader unchanged, the preview shows the new card and headline and has no Flowers in Flight or old card id, no unresolved `${...}`, the story, the Recruiting Desk block and the footer line still there. The call restores the prior content by itself if any check fails. It did not need to.
- **Test email:** Send Test Email to brenden@gatorbaitmedia.com only, 11:22 a.m. ET. Gmail shows one message from Wix's test sender (`no-reply@usrmailtest.com`). Its HTML carries the new card in both image sizes, the new alt text and headline, "Open the Magazine →", the Recruiting Desk button and no unresolved placeholder; it has no Flowers in Flight text and no old card id. Rendered at 390 and 640 px, the block shows no horizontal overflow and the card decodes at full width (`screenshots/`). This is Chromium rendering the delivered HTML, not a phone mail app.
- **Not verified:** how Apple Mail, Gmail's phone app or Outlook draw the card. The image has a static alt, and the headline sits under it as live text.

## Also changed: the /magazine page's own SEO and share card (Dec. 3, about 2:05 p.m. ET)

The page body had been the Signing Day edition since Dec. 2, but the page's saved SEO tags still read "Flowers in Flight | Florida 26, Florida State 10" (a social share of /magazine showed the old cover). Static page `nh0hy`, Item SEO Tags, one PATCH with `fieldMask: tags` and `publish: true` (the Nov. 28 and LESSONS #47 shape), gated on the 12 recorded tags, read back (16 of 16 checks) and rendered-head checked on the live page:

- Title and og/twitter title: "GatorBait Magazine | National Signing Day | Florida's 2027 Class Signs".
- Description (and og/twitter): "The National Signing Day edition: every Florida signee with position, hometown and rating, plus the class snapshot, GatorBait's stories and what's next." No counts that can go stale.
- og:image and twitter:image: the new 1600 x 900 card, with alt "GatorBait Magazine, National Signing Day edition: Florida's 2027 class signs. Graphic: GatorBait Media."
- JSON-LD CollectionPage: name, description, primary image URL and caption. The Periodical, WebSite and breadcrumb nodes are unchanged.
- **No full-site publish.** LESSONS #47: a site publish re-renders pages from the Editor's copy and can roll API-set page SEO back. After any site publish, re-check this page's head; the durable fix is to paste the same title and description into the page's SEO panel in the Editor.
- Rollback: `rollback/magazine-page-seo-before.json` (the 12 prior tags, cross-checked to the page source) with the PATCH noted in the file.

## Rollback

1. Paste `rollback/restore-regions.js` as the `code` of ExecuteWixAPI (siteId `18fb3a4e-d7f6-414a-aeb9-3047db3ea115`, `hasMutations: true`). It puts the two regions in `rollback/regions-before.json` back, only if the live card is the Signing Day card, then reads back, previews and restores what it found on any failed check.
2. Or Set Email Content by hand with those two regions swapped in. The Flowers in Flight media (`d3cfa5_ec319961...`) stays in the Media Manager.

## When the Magazine edition changes (standing step)

The story email shows "This week's GatorBait Magazine", so each time a new edition goes live on `/magazine`:
1. Edit the text in `cover.html` (kicker, headline, date line, numeral or leave the count out), then `node deploy/story-alert-magazine-card-20261203/build-card.mjs <out.jpg>`; look at the result at full size and at 390 px wide.
2. Commit the JPEG, upload it from `raw.githubusercontent.com` at the commit SHA with the Wix upload tool, and compare bytes on `static.wixstatic.com`.
3. Post the scope in issue #34, update the `/magazine` page's own SEO tags (title, description, share image, JSON-LD; see above), then run a hash-gated Set Email Content that changes only regions `...1a06` (image, size, alt text) and `...1a07` (headline), as `rollback/restore-regions.js` does in reverse. Read back, preview with a real post payload, test-send to the owner only.
4. Never toggle the automation and never send to subscribers to test.

Related: `deploy/story-alert-template-20261129/README.md` (the template, its write log and the Nov. 21 rollback, in PR #645).
