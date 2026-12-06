# Post pipeline: every post, every time (owner direction, Dec. 6, 2026)

Brenden: "Based off of everything you've learned and all the agents that you have available, you should be able to figure it out and continue to get better every time you post. Work with Muse and the pipeline." Jarvis runs this on every post; the agents below are parallel specialists inside it, not extra layers.

1. **Intake.** Find the filing (Gmail writers portal, Drive folders, staff request). Skill: `gatorbait-newsroom-intake`. Already on the site? Do nothing.
2. **Facts.** Every number from ESPN (the JSON scoreboard and summary endpoints work from curl) or FloridaGators.com. Quotes from coach and players on the record are sources. Record each fix. Skill: `gatorbait-writer`, `HOUSE-VOICE-CHECK.md`.
3. **Cover (design team).** Media-bin photo first (Chris Spears, Florida Athletics, credited). If none fits, a graphic with a composition different from the newest 8 covers; recurring art only for real series (`docs/START-HERE.md`, Cover images). Check the crop at 390.
4. **SEO.** Title, description, OG and Twitter tags, image alt with credit, keywords, in the seoData shape of a recent post by the same writer.
5. **Publish** (new-post email fires; never toggle the automation). Writers' filings publish under the writer; staff and agent pieces publish under GatorBait Staff after the fact check.
6. **Verify live** at 390 and 1366: full copy, ending, cover, byline, share tags.
7. **Receipt** in #34: link, sources, fixes, checks, rollback.
8. **Muse handoff** in #34 the same hour: exact title, URL, cover, the tagged Facebook-group post (utm campaign slug), timing. Stages: PREPARED, SENT, ACCEPTED, COMPLETED, VERIFIED. Skill: `gatorbait-muse-handoff`.
9. **Measure.** GA4 sessions by source and campaign at 24 hours (Windsor, property "Gator Bait Media"). Log it in the matching file in `docs/learning/`.
10. **Learn.** One line, "learned: ...", in #34. Repeats become a LESSONS entry or a change to this file.

Agents on call: copy desk, intake, publication QC, Muse handoff, a research analyst, an art director, a front-end/mobile designer, a magazine editor.
