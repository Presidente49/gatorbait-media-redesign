---
name: gatorbait-publication-qc
description: Verify GatorBait's public front page and article presentation after publication, cover changes or site repairs. Check actual bylines, distinct relevant imagery, complete copy, responsive rendering and separate provider, website and Spaces evidence. Return bounded findings to the single production writer.
---

# GatorBait Publication QC

Use under [Master Control](../master-control/SKILL.md) when checking a posted story, front-page photo, crop, visible byline, duplicated artwork or a presentation release. Read [START-HERE](../../docs/START-HERE.md), the current provider object and the smallest relevant [publishing gate](../../docs/GATORBAIT-PUBLISHING-EMAIL-PLAYBOOK.md#1b-feed-and-spaces-cover-gate). Current owner instructions supersede dated examples.

This is a read-only verification role. Return evidence and the smallest responsible correction to the designated production writer. Do not publish, patch, upload, send, change permissions or create a watcher. Symphony is retired from this workflow by owner direction; use available direct provider tools and authorized browser access.

## Inputs

- Exact canonical story URL and native post ID, intended writer and source revision.
- Intended permanent cover/hero media ID, credit, alt text and approved artwork provenance.
- Claimed change, current native revision or immutable deployed source, and rollback reference.
- Current front-page order and supporting-story direction from the rulebook or active request.

Resolve missing current identities with read-only discovery. Never reuse remembered revisions, post IDs, dates or commit pins as present-tense facts.

## Inspect the public front page first

1. Open the ordinary public homepage before proposing a fix. Record its actual lead, story links, titles, visible authors and image assets. Inspect every current card, normally nine eligible stories, at phone and desktop widths.
2. Require a visible `By [verified writer]` on the lead and each card, separately from photographer/artwork credits. Compare to the native writer/RSS creator. Do not infer authorship from a photograph or assign a named writer by style.
3. Compare normalized Wix media IDs across all visible front-page stories. Require distinct relevant images, including cards below the initial viewport. A different crop or rendition of one media ID is still a repeated photo. Count expected photo boxes even if their image is pending, hidden or missing; scroll lazy cards and confirm decoding.
   Also compare the underlying photograph visually with recent article covers, magazine editions and collage components. A new media ID, different crop, absence from the current nine/RSS, or inclusion inside a collage does not clear a reported reuse issue. Reconcile an explicit owner/Muse `spent` flag with its prior-use evidence and return the recommendation to the production controller under current owner direction. Relevant, honestly labeled archive reuse remains valid when approved for the intended use; this is not a universal ban on archive photographs.
4. Keep every title, author, image, alt and destination attached to the same story. Do not borrow the next article's image as a fallback or apply the current article's headline as alt text to unrelated recommendations. If a story has no verified image, report it honestly.
5. Preserve the current editorial order without changing publication dates. Rays/secondary baseball stays compact supporting coverage under the current owner direction, even if another feature is absent. The broader landing-page redesign remains a separate deferred discussion.

## Pre-publish cover and SEO gate (Dec. 18, 2026)

Before a story is called ready, and again on every posted-story check, run the nine-line gate in [docs/team/PIPELINE.md](../../docs/team/PIPELINE.md#pre-publish-cover-and-seo-gate-dec-18-2026) and `python3 tools/cover-gate/cover_gate.py <slug>` (read-only). The checks that most often fail, from Dec. 18: a cover from another game of the same team (the Dec. 14 press-conference frame on the Dec. 17 recap), the same photograph under a new media id inside the newest 22 covers, a portrait photo whose 16:9 crop lands on the chin, a meta description over 160 characters because the excerpt is a full paragraph, and a SEO title over 60 characters. Return each as a finding with the smallest fix: an in-place `UPDATE_PUBLISH` of the cover on the existing post, never a new post, a re-date or a replayed email. Heads must be inspected by eye at the card, the Latest strip, the post hero and the 1:1 and 4:5 share crops; a face detector is an aid, not proof.

## Verify media and the complete article

- Read the native saved custom cover, matching hero, `media.displayed: true`, original dimensions and media-manager `READY` status. Temporary links and a body photograph do not establish a native feed cover.
- Require one intended visible website lead, with no duplicate opening body artwork. Inspect the actual rendered page; saved native fields, RSS, OG tags, a CSS class or a node count alone do not prove the image is visible.
- Preserve the entire manuscript and full ending, actual writer, canonical URL and original publication identity. Check readable paragraphs, heading hierarchy, appropriate opening initial on prose, captions, credit links and accessible controls. A photo credit or quoted deck must not receive the prose initial.
- Check ordinary public pages at 390, 430 and 1366 pixels. Add 320 or wider desktop coverage when the affected layout needs it. Record which widths actually ran, image decoding, overflow, console/network failures and screenshots. Browser emulation is not physical-device or Safari proof.
- Keep real photographs proportional. Inspect faces, action and focal points in widescreen cards; never stretch dimensions independently. Show text-bearing artwork whole with an appropriate contain treatment. Inspect both phone and desktop crops rather than approving a source image alone.
- Use honest credits: identify archival photographs as archival and illustrations/AI-assisted artwork as such where applicable. Do not present a generated scene as a game photograph.
- Inspect the actual Spaces list/card and destination separately when that surface is in scope. Native media, website rendering, Spaces card appearance, push-action completion and a device receiving a notification are distinct states. Unavailable evidence remains unverified.

## Editorial art direction in website and Spaces context

For every intended photograph or cover, make a deliberate editorial assessment and return a resolved recommendation to the production writer:

1. **Story and source:** choose an owned, authentic, relevant photograph by default when one is available. Verify the person, event, credit, resolution and prior front-page use. An available real photo is not a reason to manufacture a replacement scene.
2. **Composition:** inspect the photograph inside its actual article hero, homepage lead/card and Spaces feed/story placements. Identify the subject, action, focal point and useful negative space. Preserve faces, the ball/action and meaningful context; do not approve the original merely because it looks good outside the layout.
3. **Crop and edit:** decide whether to keep, reframe, make a restrained technical adjustment or replace the selection. Check focal position, horizon, exposure, contrast and color against the authentic source. Respect the destination's observed shape and the source's resolution; no single aspect ratio fits every placement. If the required crop damages the story, choose a better owned photograph or presentation rather than stretching it.
4. **Headline and banner treatment:** decide whether the existing native headline beside/below the photograph already tells the story well. Consider a banner or text treatment only when it improves the editorial composition and phone readability. Do not decorate every photograph, cover a face/action, or duplicate the same headline in the image and page without a reason. New creative compositing or text-bearing artwork follows the approved ChatGPT art route below.
5. **Typography and phone appearance:** assess Barlow hierarchy, line breaks, contrast, headline scale, byline and photo-credit separation, safe areas and surrounding spacing in the actual website and Spaces layouts. The image, type and article should read as one intentional sports-magazine presentation at phone size.
6. **Spaces reading experience:** inspect the actual app feed/list card, opened story, cover crop, title, writer line and article reading layout when app access is available. Verify readable full copy/ending and the real destination. An API response, push-action result, social preview or mobile website screenshot is not an app screen. Keep Spaces results `UNVERIFIED` until actual app/device evidence is observed; continue independent authorized website work.

Record one per-photo art-direction decision: `KEEP`, `REFRAME` or `REPLACE`, with the reason, intended crop/edit, native-headline or artwork treatment and separate website/Spaces evidence. These are professional choices within the assigned scope, not a new routine owner-approval step.

## Artwork source and supplied masters

**Nov. 29, 2026 update (Brenden: "everything stays in Claude, Anthropic-native only"):** final artwork for new work is made inside Claude with Anthropic-native tools, under Jarvis, the single controller and production writer. ChatGPT Pro and AP Mode are retired for new work. Existing ChatGPT-origin masters stay valid with their recorded provenance. Check a new master against its recorded Claude session, tool, inputs and original. The rest of this section is the Oct. 28-29 rule, kept as the provenance standard for existing masters.

All final GatorBait artwork originates in **regular ChatGPT Pro, normal Chat mode**, using AP Mode. Verify the actual available connection and Chat mode before claiming a creative request was submitted or a master was received; a remembered session or agent assertion is not connection proof. Follow [Graphic Design](../gatorbait-graphic-design/SKILL.md) and [Broadcast Graphics](../gatorbait-broadcast-graphics/SKILL.md). Technical workers may research, brief, prepare authentic approved assets, QA and mechanically export/optimize/integrate the approved master; they do not supply replacement creative.

Keep the conversation link, prompt/reference inputs, downloaded original master and derivative provenance. When the owner says to upload an original unchanged, verify the uploaded original's bytes or hash against the attachment. Do not silently substitute an adaptation. A creative variation returns to regular ChatGPT Pro.

## Verify one repair without replaying distribution

The production writer must fresh-read the responsible entity, preserve settings and rollback, and guard its current revision plus exact HTML/source fingerprint before one minimal change. A mismatch is an abort, not permission to skip the guard. QA then checks native/provider results and the independent ordinary public page.

Preserve the currently approved native automatic email-then-Spaces route and verify its actual current state when relevant. Presentation QA or repair never creates a manual notification or replays distribution.

Native save and public cache propagation are separate. Inspect which actual source the public page loaded; allow one bounded confirmation after a stale response. Do not repeatedly patch to chase caching, add another loader, republish a story or replay email/push/social to diagnose presentation.

For externally served code, verify the immutable URL returns JavaScript with the expected exact bytes/hash and content type, then verify the browser actually loads it under the site's policy. A new CDN reference can fail even when an older cached reference works. Treat a repository package-size rejection as a delivery constraint; use an approved immutable delivery route after validation rather than retrying the same rejected reference. Keep volatile CDN URLs and commit pins in dated release receipts, not this skill.

## Verify magazine and clip releases

For a photo-led postgame magazine release, use the public phone check from
the repository root. Set `MAG_VARIANT` to the built edition and `RELEASE_COMMIT`
to the full Git commit that the Wix loader should serve.

```sh
node sports-live/qa-magazine-cover.mjs --release --variant "$MAG_VARIANT" --commit "$RELEASE_COMMIT"
```

For social clips, copy only the audience caption from the publishing desk.
On the Mac, the GitKraken repository terminal can run
`python3 tools/check-public-caption.py < caption.txt` for a second read using
the local FCC model. Verify the published ID, account, public playback and
visible caption before closing that platform's item. Correct errors on the
existing post and keep its receipt.

## Output contract

Return a compact receipt with:

- Checked time, canonical URL/native identity and expected versus observed state.
- Per-surface results: provider save, homepage, article, Spaces card and device delivery, using `PASS`, `FAIL` or `UNVERIFIED` with evidence.
- Checked widths, actual visible byline, intended/observed media IDs, duplicate count, full-ending check, crop/credit result and screenshot references.
- Underlying-photo/collage reuse evidence across recent editions and disposition of any explicit owner/Muse `spent` flag; do not equate a new media ID with a fresh photograph.
- Per-photo editorial decision and its composition, crop/edit, headline/banner and typography rationale in the article, homepage and Spaces contexts; distinguish actual app evidence from mobile web.
- Smallest responsible fix, its owner and exact unresolved blocker. Separate source defects, missing media, template defects and related-story content without mislabeling one as another.
- Whether any production change occurred, current release/rollback reference and any propagation limit.

Never report "fixed" from a model's recommendation, a prepared file, an API success or agreement between workers. The observed reader/provider outcome closes the check.

Every job runs the loop in `docs/learning/AGENT-LOOP.md`: read your desk's notes first, attack your own work before handing it over, and end with one `Learned:` line.

## One section per story

Brenden, Jan. 1, 2027: "I don't want things to overlap." Keep the current category list. Every story gets exactly one topic section: Football, Basketball, Women's Basketball, Recruiting, Transfer Portal, GatorBait News, Magazine, The Buddy Martin Show or Thoughts of the Day. Writer categories are added on top, not instead.

- **Transfer Portal:** leaving, entering, arriving or staying. Not also Football or Recruiting.
- **Recruiting:** high school and junior college prospects, commitments and signees, in any sport.
- **GatorBait News:** the daily roundup only.
- **The Buddy Martin Show:** show and Lowdown posts only.
