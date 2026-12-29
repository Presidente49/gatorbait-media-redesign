---
name: gatorbait-morning-email
description: Run GatorBait morning writer intake, copy-desk formatting, standard writer artwork, canonical blog publication, chronological front-page lead and verified Wix email follow-through. Use when Brenden asks for AM emails, morning columns, writer defaults or the morning publishing stack.
---

# GatorBait morning email

One controller, Jarvis, owns live writes. Since Nov. 29, 2026 (Brenden: "everything stays in Claude, Anthropic-native only"), Jarvis also handles the intake and creative preparation that Muse held; the Muse seat is retired for new work, and new artwork is made inside Claude. Load START-HERE, the newest relevant issue #34 receipt, `docs/jobs/newsroom-desk.md` and the relevant portions of `docs/GATORBAIT-PUBLISHING-EMAIL-PLAYBOOK.md`. Current owner instructions supersede older conflicting notes; do not restart unrelated paused routines.

## Intake: distinguish a manuscript from an autosave

Verify the actual business mailbox identity before calling a pass an inbox sweep. Personal Gmail is not `brenden@gatorbaitmedia.com`. A path on Muse's separate computer is not a path in this environment: check the exact supplied path once, then use a complete Wix draft, the connected handoff or text Brenden supplies. Do not repeat broad repository searches or claim a missing manuscript is ready.

Inspect the newest Wix blog drafts as well as published posts and compare canonical URLs/title/byline against receipts. Read the complete manuscript including its final paragraph. A title, a one-paragraph autosave, a blank HTML embed or a draft identifier is not a complete article. Do not overwrite Muse's active editor; claim the exact post in #34, announce controller ownership to the worker, reread immediately before writing, and stop/reconcile if the draft changes during preparation. Never ghostwrite the missing portion of a trusted writer's filing.

## Prepare promptly

Preserve the writer's wording and actual native member/byline. Use the newsroom quick fact check for professional filings: score, opponent/date and core numbers; normal formatting and obvious copy errors. Avoid turning routine copy desk into an unrequested full re-report. Record unresolved material contradictions without inventing a correction.

Every new article also passes [house-voice review](../../tools/voice/HOUSE-VOICE.md), including Brenden's and named writers' copy. Run `tools/voice/gb_voice.py` on final headline/deck/body/excerpt/captions, resolve house-style issues or record a justified exception, and assess canned framing/empty transitions/repetitive rhythm in context. Preserve substantive writer voice and verified quote words. Checker cues are not AI-authorship verdicts or fact verification; Brenden/agent-authored reporting receives the full dated claim/source check.

Make long columns easy to scan using native section/team headings, explicit ranking rows (preserve missing/tied rank numbers), readable paragraphs and separate bold Saturday game/time/channel lines. No fixed-width HTML frame, giant table or decorative drop cap. Keep every supplied section and the ending.

Resolve art via `docs/writer-cover-defaults.json`. Prefer appropriate licensed/owned story art. Otherwise use the named writer's verified portrait or registered series card; create and store a matching named card when missing. Never use another person's photo or invent a portrait. Franz's approved Thoughts of the Day design is the master; update any embedded date for the actual edition. Series title belongs on the art; use a distinct editorial hook as the native headline below it.

Store a reusable master in `MEDIA / BRAND / WRITER DEFAULTS / <Writer>`, and each final issue rendition in `MEDIA / ARTICLES / YYYY / MM-MMM / YYYY-MM-DD <Story>`. Use the production Media Manager asset only after READY. Set matching custom cover/hero, descriptive alt text and appropriate credit. Apply publishing gate 1B: enable `media.displayed` and read back the saved native image/hero/flag. Never disable the feed cover to hide duplicate body artwork.

## Publish and verify

Act under the existing routine publishing delegation or current explicit publish instruction. No repeated routine permission question. Read both blog-alert automations and current post immediately before writing; live primary ACTIVE/duplicate INACTIVE is not an instruction to toggle either. Use the documented update/publish API with the smallest field set; preserve the first publication date and permalink on corrections. One production writer, one post at a time; no Wix Editor/site publish.

A new article becomes the front-page lead through the existing chronological feed. Verify the actual first `.sh-lead` link, headline, byline and loaded art; HTML containing a link somewhere is not proof of lead placement. Never pin an old post or change its original date to manufacture freshness.

Check the actual public article at 390/430/1366/1920: complete ending, correct author, heading hierarchy, loaded image, no horizontal overflow, links and readable schedules. Use actual mobile context/CSS width; a desktop browser's Wix 980px layout is not an iPhone result. Get a bounded independent read-only check. Report publication immediately once verified rather than withholding the live link during later distribution checks.

Separately inspect the actual Spaces list/card for the intended image and correct article destination. A public inline photo, social preview or API display flag does not prove that card. Record missing app/device evidence as UNVERIFIED, without a diagnostic post, duplicate publish or email/push replay.

## Email: delivered is a separate state

Use the existing Story Alert when it actually runs. Verify native message rendering with the real title, final image, excerpt and canonical URL. Preserve existing compliant mailing address, preferences/unsubscribe and verified sender. Use restrained Barlow/navy/orange presentation, one clear article CTA, and the established Store and Subscribe footer links; do not add a PDF link to an unrelated daily column. Curated magazine emails use the separate Magazine Stack.

Do not send a second email merely because the automation is ACTIVE but has no immediate receipt. Check provider run/delivery records and the existing incident. Lifetime totals, accepted configuration, a draft preview and a missing personal-inbox result are not delivery evidence. Never use TestAutomation as a dry run: it sends real actions. Native run-log access can be a genuine blocker; keep the same incident open and avoid repeated unchanged notices.

When a manual fallback is justified by actual failure/dedup evidence and authorized under the existing delegation, use the tested story-alert builder and documented Wix campaign flow. Pass rendered preview, existing opted-in audience, sender, duplicate-send, current governor and hygiene gates before sending. [Nov. 27 owner direction](../../docs/EMAIL-VOLUME-POLICY-2026-11-27.md) removes the former daily/weekly volume caps only. Reuse the same unsent draft when editable; classic-editor campaigns can reject edits even when created with MJML input. Include the existing approved physical mailing address before creation, not after. If a real edit rejection requires a replacement, create one complete replacement, record which draft it supersedes, and leave the old unsent draft alone. Do not broaden consent or change automation status. Record actual sent/delivered/failed counts and provider timestamps privately; never claim delivery from the publish response.

## Frequent checks and closure

Reuse the existing hosted newsroom intake and Publishing & Email QC tasks; never create an overlapping monitor, local heartbeat or agent swarm. User's Oct. 20 request authorizes more frequent checks, not unrelated routines or account reconnections. Before enabling mailbox intake, prove the correct mailbox is connected. A useful read-only Wix/GitHub check may run independently, but label it accurately and keep missing-inbox coverage explicit. Follow the saved task's actual schedule in America/New_York, remain silent on unchanged/no-new-content checks, and backfill from the last successful receipt after a gap.

Persist only meaningful results: exact post/media IDs, headline/permalink, first publication time, front-page evidence, widths, independent QC, email state/blocker and rollback. Private contact IDs, manuscript inbox IDs, addresses, subscriber data and money stay out of the public repository/#34. A saved skill does not create a running automation; report the actual scheduler result separately.

Every job runs the loop in `docs/learning/AGENT-LOOP.md`: read your desk's notes first, attack your own work before handing it over, and end with one `Learned:` line.
