# Job: controller-sweep

Runs every two hours, 7:52 a.m. to 9:52 p.m. ET. Read `docs/START-HERE.md`, newest #34 comments, CURRENT-STATE and LESSONS-DIGEST first. Jarvis is the controller. A sweep with no material change stays silent.

This is the consolidated job. Retired routine prompts remain in git history; do not execute them or dispatch their remembered session IDs.

## Observe and reconcile

1. Verify repository, branch, HEAD and dirty state; fetch current main before repo work without resetting or discarding changes. Use a current-main branch for a bounded repair. Old drafts and feature branches are evidence, not the next assignment.
2. Review what shipped or failed since the last sweep: #34 outcomes, current PR heads and candidate CI, provider post/cover/embed changes, actual routine results. Read live routine/session state before diagnosing a missed job; a schedule or old note is not execution evidence.
3. Keep one existing issue or #34 record per material unresolved item: owner, verified state, next action, blocker and success evidence. Reconcile stale CURRENT-STATE entries against it. Archive superseded directions rather than carrying them as active work.

## Act and verify

4. QC changed work against the publishing/surface playbooks: source facts, actual byline, rich formatting, alt text, permanent credited media, canonical links, chronological order and applicable live renders. Check blog alert status before publication; report a mismatch without switching it.
5. Apply one small authorized reversible repair to an object you own, with a fresh read and rollback first. Verify provider state and independent public output when practical. Candidate CI and live-site checks answer different questions; record a known render-qc failure separately rather than treating every red check as harmless or grounds for deployment.
6. For larger work, use one bounded branch/PR assignment with the actual owner's current status and acknowledgment. Reuse an active owner when one exists. Do not revive retired department chats, unarchive remembered sessions or create recurring jobs to chase an old list.
7. Repo housekeeping: inspect the actual diff against current main before merging, reconciling or closing a PR. Preserve useful source and rollback branches; check references before removing files. A giant draft against an old feature base is not an integration path. Never merge the backlog wholesale.

## Runtime and learning

8. Check enabled routines and real targets for archived, blocked or failed state. Record one owned incident and the exact safe next action. Routine/automation switches follow START-HERE; this job grants no extra switching authority.
9. Review shared findings and new "learned:" lines in #34 under the communications/QC collective contract. Compare expected and observed outcomes, cross-check dependencies and prioritize current leading signals against compatible baselines. Promote a repeated, measured or structural verified lesson into one LESSONS-DIGEST entry or owning-job edit through a PR; specify how the next pass changes and retain useful regression checks. Track verified outcome, elapsed time and rework; unavailable cost/tool counts remain unknown. Routine prompts keep pointing at rulebook/job files; do not copy another rule set into them, add another scheduler or append unchanged status.
10. Report only a material incident, verified shipment, revenue-impacting outcome or real owner-only blocker, once. Do not request writer assignments or send messages to writers without the required authorization.

## Weekly (Mondays): rosters

Run `node tools/rosters/refresh-rosters.mjs` (ESPN JSON fetched live; FloridaGators.com comes from the cache in `sports-live/rosters/src/uf-<sport>.json`). Re-scrape a UF roster page with Firecrawl and run `tools/sport-hub/parse-roster-md.mjs` into that cache when the script warns the cache is over 8 days old or a player moved. Review `sports-live/rosters/src/story-suggestions.json` and copy approved internal links into `story-links.json`. Then `node --test tools/rosters/test-rosters.mjs`, PR with merge method `merge`, and have the controller re-pin the loader (`node tools/rosters/make-loader.mjs <merge sha>`, PATCH the roster loader embed). Details: `deploy/rosters-20261218/README.md`.
