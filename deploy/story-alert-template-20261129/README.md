# Automatic story email: premium dynamic template (Nov. 29, 2026)

Owner direction (Brenden, Nov. 29): "the need for a dynamic template email that has all the bells and whistles, that is our automatic email that goes out with every blog." Jarvis (controller) assigned the content of the active new-post automation's email to a worker session. This folder is that work.

**Live since 10:42 a.m. ET (15:42:47Z), Sunday, Nov. 29.** Content only, through Set Email Content.
- No automation was switched on or off.
- The trigger, audience and sender were not touched. The automation is still revision 14 and ACTIVE, byte for byte the same object.
- No post was published, and no subscriber email was sent. Query Posts shows no post first published or re-published after 15:00Z.
- One test email went to brenden@gatorbaitmedia.com and was received (see Verification).

## Identity (live reads, Nov. 29, before and after the write)

| Field | Value |
|---|---|
| Automation | `e4ff0da9-65bb-440f-b5a5-5ed94ac3fb31`, "Notify when a blog post is published" |
| Origin | PREINSTALLED (Wix Blog app `14bcded7…`, component `13cc69d8…` v607, `override: true`) |
| Revision / status | 14 / ACTIVE, before and after (`updatedDate` 2026-11-20T02:56:12Z unchanged) |
| Trigger | `wix_blog-new_blog_post` (the only automation on that trigger; Query Automations count 1) |
| Steps | email action `923601ea-11e6-975b-c01e-42db2a0af372` (`triggered-emails`), then Spaces push `040c105c-…` |
| Message / template | message `4e11497e-a503-4529-a733-7bfb6e5c68e3`, template `c508d50d-8a42-4db5-aa7b-b761c0aae796`, rule `f13fd168-…` |
| Email settings | PROMOTIONAL, topic `a58a2a0e-…`, sender details `011a140f-…` (unchanged) |
| Audience | CUSTOM: segment `3358024e-bae8-4a96-b6ae-15230c2ae5ae`; `sendToUnsubscribed: false`; trigger contact excluded (unchanged) |
| Placeholders the step passes | `title`, `description`, `coverImageUrl`, `url` (`dynamicParams`) |
| Skip rule | three post ids never email (`39fb6170…`, `0e6301b8…`, `1793f688…`), unchanged |
| Retired Story Alert workflows | `5006baf5…` and `824714d4…`: 404 AUTOMATION_NOT_FOUND |

Snapshots: `rollback/automation-e4ff0da9-rev14.json`, `rollback/email-action-settings-923601ea.json`, `rollback/content-before.json`.

Integrity values: FNV-1a 32-bit over the UTF-8 of the compact JSON the API returned.
- Automation: `5202114f`, the same before and after every write.
- Settings: `d6cf938e`, the same before and after.
- Original content: `f7f14422`. This is byte-identical to `deploy/story-email-template-20261121/content-after.json`, Jarvis's Nov. 21 template.

## The new email, top to bottom

Same WEB editor format, skin, settings, subject (`${title} | GatorBait Media`), preheader and placeholder defaults as before. The native footer region `64d348e3…` is the exact stored object, re-used byte for byte.

| Block | Region id (suffix) | What it is |
|---|---|---|
| Masthead | `…1a01` | Full-bleed navy band. Cream GATORBAIT wordmark (links home), orange rule, "News · Magazine · Buddy Martin Show". |
| (a) Story | `…1a02` image | `${coverImageUrl}`, full width, linked to `${url}`, alt "Story photo: read the full story on GatorBaitMedia.com". |
| | `…1a03` text | "NEW ON GATORBAIT" kicker, `${title}` headline, `${description}` excerpt. |
| | `…1a04` button | Large orange **READ THE FULL STORY**, linked to `${url}`. |
| (b) Magazine | `…1a05`, `…1a06`, `…1a07` | Navy band: "This week's GatorBait Magazine". The 1600x900 cover card `d3cfa5_ec319961…` (alt from post `4be515d7`) is linked to `/magazine?utm_source=email&utm_medium=story_alert&utm_campaign=magazine`. Under it: "Flowers in Flight: the Florida State postgame edition" and "Open the Magazine →". |
| (c) Promo | **`…1a08` (one region)** | Orange band with the approved copy exactly ("All Access is $49. And it stays $49. Every column and story, all season. Use code GATOR49 at checkout. Ends Tuesday, Dec. 1."), "Cyber Weekend" label, navy "Get All Access for $49" button linked to `/pricing-plans?utm_source=email&utm_medium=story_alert&utm_campaign=cyber_weekend_2026`. |
| (d) Show | `…1a09`, `…1a10` | "Watch The Buddy Martin Show", "Live Monday through Thursday at 9 p.m. ET.", navy "Watch live on YouTube" button (`youtube.com/@TheBuddyMartinShow/live`). |
| (e) More | `…1a11` | "More on GatorBait": Magazine, Recruiting (`/recruiting`), Homepage. |
| (f) Footer | `64d348e3…` | Native Wix footer, unchanged: "Ocala, Florida", "Check out our site", plus Wix's "This email was sent from this site" and the email-preferences/unsubscribe line. |

Region ids all start `5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b`.

Design:
- Palette: navy `#08143A` (the cover and sale-band navy), cream `#F3ECDD` on navy, cream-paper body `#FBF7EE` on the existing `#F4F0E8` outer.
- Florida orange `#FA4616` for bands and buttons, darker `#C94013` for small orange text on paper (AA contrast).
- Barlow with Arial/Helvetica fallback.
- One column, 600px max. Full-bleed bands use zero-margin regions, the same pattern Wix's own editor stores.
- Every style is inline, so clients that strip `<style>` keep the colors.
- The only image with text in it is the Magazine cover card.

Removed from the Nov. 21 email (not in the new block list):
- GET GATORBAIT IN YOUR INBOX / SIGN UP FOR THE EMAIL (recipients are already subscribers);
- SHOP THE GATORBAIT STORE (CURRENT-STATE: no merch promotion until Brenden says go);
- SUBSCRIBE TO GATORBAIT (replaced by the promo until Tuesday);
- the Follow Us icon row.

## Verification

- **Provider preview with real payloads.** Preview Email Content renders the stored content only (it takes no content), so every write was hash-gated, read back and previewed in the same call, with an automatic restore on failure (see Write log). Payloads:
  - post `be4855ac` ("Have Gators, Will Travel…"): `preview/preview-road-be4855ac.html`;
  - post `4be515d7` (the Magazine announcement): `preview/preview-magazine-post-4be515d7.html`.
- **Checks, all passed on the final version:**
  - subject resolves to "<title> | GatorBait Media";
  - zero `${…}` in the HTML, the subject or any decoded link target;
  - right headline, excerpt and cover photo (`16b519_e811…`);
  - hero and button links decode to the post URL;
  - Magazine card, alt text and links;
  - promo copy exact and pricing link exact;
  - show and More links exact;
  - "Ocala, Florida" and "If you no longer wish to receive this email, change your email preferences here" present.
  - The preview links the preferences line to Wix's explanation; real sends carry each recipient's own link.
- **Stored vs intended.** `python3 -I verify-stored.py` gives MATCH: the same text, links, region styles, global styles and every inline CSS property, after Wix's normalization (quote style, hex case, font-name quoting).
- **Screenshots (provider HTML in Chrome, no horizontal overflow):**
  - after, road story: `screenshots/after-road-390.jpg`, `after-road-640.jpg`;
  - after, Magazine post: `screenshots/after-magazine-post-390.jpg`, `after-magazine-post-640.jpg`;
  - before: `screenshots/before-road-390.jpg`, `before-road-640.jpg`.
- **Tap targets at 390px:** READ THE FULL STORY 281x52, Get All Access 226x49, Watch live 256x50, Open the Magazine 209x45, More links 45px tall, masthead 196x44, both images full width. Wix's own "View in browser" and footer links are not editable here.
- **Links resolve:** /magazine (UTM) 200, /pricing-plans (UTM) 200, /recruiting → recruiting category 200, homepage 200, YouTube live 200.
- **Test send:** Send Test Email to brenden@gatorbaitmedia.com only, with the road-story payload, at 10:57 a.m. ET.
  - Gmail shows one message from Wix's test sender `no-reply@usrmailtest.com`, subject "Have Gators, Will Travel: Florida went 4-1 on the road in Sumrall's first season | GatorBait Media".
  - Real sends use the automation's own sender.

## Write log (Nov. 29, all UTC)

Each write ran in one ExecuteWixAPI call with these gates before writing:
- the patch transcription hash;
- the live content hash;
- automation `5202114f` at revision 14, ACTIVE;
- settings `d6cf938e`;
- the rebuilt composer hash.

Each call then read back, previewed with the real payload, and restored the prior content on any failed check.

1. **15:33:21: first attempt, restored after about 3 seconds.** Wix does not resolve placeholders inside image `altText`: the hero rendered `alt="${title}"`. The call put the original back (`f7f14422` confirmed). `imageLink: "${url}"` did resolve.
2. **15:35:27, v1:** static alt on the story photo. All checks passed; stored `0d94c551` (`history/content-v1-stored.json`).
3. **15:39:43, v2:** Wix's sanitizer strips CSS `display` from links, and its phone CSS overrides `line-height`, so two links were under 44px and the promo button sat 5px off the band edge on phones. Fixed with padding. Stored `b6f147c1` (`history/content-v2-stored.json`).
4. **15:42:47, v3 (live):** masthead link padding (36 to 44px on phones). Stored `7d619f79` (`content-after-stored.json`, composer 16,896 characters).

No post was first published or re-published after 15:00Z (Query Posts on both dates), so none of these versions reached a subscriber.

## Rollback (back to the Nov. 21 template)

1. Set Email Content: `POST https://www.wixapis.com/emails-automations/v1/automations/e4ff0da9-65bb-440f-b5a5-5ed94ac3fb31/email-actions/923601ea-11e6-975b-c01e-42db2a0af372/email-content` with the body in `rollback/content-before.json`, unchanged. It replaces the content in full and is live at once; it sends nothing.
2. Get Email Content and confirm the compact-JSON FNV is `f7f14422`. This exact restore was exercised at 15:33 and matched.
3. Preview it with a real post payload.
4. The automation itself needs nothing, because it was never patched.

## Remove the Cyber Weekend promo (after Tuesday, Dec. 1, 11:59 p.m. ET)

Nothing sale-related goes before Tuesday, 11:55 p.m. ET (START-HERE standing orders). The scheduled reminder `trig_01QWJmzfXygTkHRJ82GuiUdv` fires 2026-12-02T05:10Z.

1. Run `remove-promo.js` as the `code` of ExecuteWixAPI, with site `18fb3a4e-d7f6-414a-aeb9-3047db3ea115` and `hasMutations: true`. It does all of this:
   - deletes only region `5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a08`;
   - refuses to write if that region is missing, changed, or GATOR49 appears anywhere else;
   - reads back and renders the provider preview with a real post;
   - checks the promo and GATOR49 are gone, no placeholder is unresolved, and the story and footer are intact;
   - puts the previous content back by itself if any check fails.
   It is safe to run twice: the second run writes nothing. It was dry-run against `content-after-stored.json`.
2. Copy its result into the #34 receipt.
3. The alternative, only if Get Email Content still hashes to `7d619f79` (nobody has edited since): POST `content-no-promo.json`, which is the builder's v3 without the promo. Then Get and preview.

After removal, nothing in the email sells All Access. An evergreen "Get All Access" line is Jarvis's call; it is not added here.

## Next Magazine issue: update block (b)

1. Edit the constants in `build-template.py`: `COVER_CARD_URL`, `COVER_CARD_URI`, `COVER_CARD_ALT`, `MAG_LINE`, and `MAGAZINE_URL` if the UTM changes.
2. Run `python3 -I build-template.py`. It exits non-zero on any gate failure.
3. Apply the new data of regions `…1a06` (image fields) and `…1a07` (html) to the **live** content, the same way `remove-promo.js` edits by region id: Get, replace those two regions, Set, Get, then preview with a real post.
4. Do not POST a stale file over newer live edits.

Placeholders work in text, image `url`, image `imageLink` and button `url`. They do **not** work in `altText`: keep alt text static.

## Files

- `build-template.py`: the source. It builds `content-after.json` (intended v3), `content-no-promo.json` and `patch.json` from `rollback/content-before.json`, with gates for placeholders, links, approved copy, footer identity, alt text, house style (no curly quotes or em dashes, no "Monday" sale date) and size.
- `verify-stored.py`: compares the provider's stored content with the intended build.
- `content-after-stored.json`: exactly what is live (Get Email Content, `7d619f79`).
- `remove-promo.js`: the promo removal described above.
- `rollback/`: the original content, the automation rev 14 and the email settings.
- `history/`: the v1 and v2 readbacks.
- `preview/`: the provider HTML for both real posts.
- `screenshots/`: before and after, 390 and 640.

## Not verified or limits

- **Inboxes:** only Gmail receipt of one test is verified. Real subscriber delivery shows only after the next real post; the run log is not in the API (LESSONS 130). Read provider statistics or Wix's View run log; do not resend. Apple Mail, Outlook desktop and dark-mode rendering were not checked here.
- **Barlow** is declared first, but no web font is loaded, so most clients show Arial or Helvetica.
- **Repeated cover:** when the published post's cover is the current Magazine card (as with `4be515d7`), the card shows twice. See `screenshots/after-magazine-post-390.jpg`. The WEB format has no documented conditional for this.
- **Footer address:** the footer shows the city only ("Ocala, Florida"), a Nov. 21 decision kept as is. Whether that meets the CAN-SPAM postal-address rule is for Jarvis and Brenden.
- **Footer icon:** the native footer's arrow icon has empty alt text (Wix-generated, decorative).

## Lesson candidates (for Jarvis to promote)

1. In Wix WEB email content, `${…}` placeholders are not resolved in image `altText`, but they are in `imageLink`, image `url` and button `url`. Preview with a real payload and decode the tracked links (`w=` is base64 JSON with `u` and region id `r`).
2. Wix's sanitizer strips CSS `display` from links, and generated phone CSS overrides `line-height`. Build tap targets and spacing from padding.
3. Preview renders only stored content. "Validate before saving" therefore means: offline gates, then one hash-gated write that reads back, previews, and restores itself on failure.
