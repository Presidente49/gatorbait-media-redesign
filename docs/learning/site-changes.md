# Peer loop: Jarvis site changes (reviewers: Publication QC plus a second agent)

First cycle, Dec. 11, 2026. Sample: Show podcast section (PR #750 to #753), Buddy videos feed fix (#751), holiday sale bar (#743), Woods cover swap, Franz redirect.

## Log

- 2026-12-11 MISS: podcast embed v2 froze the test browser. Setting document.title inside a MutationObserver re-triggered the observer. Fix: a `seoDone` flag, and only set the title when it differs.
- 2026-12-11 MISS: the page's own widget reset the title after the embed set it. Fix: re-apply the title in mount, guarded by equality.
- 2026-12-11 MISS: Worker regex broke on template-literal backslashes. Fix: String.raw, and test the same code locally in node before upload (148 episodes parsed).
- 2026-12-11 MISS: "More recent shows" listed Shorts because the channel feed was flooded with 13 Shorts. Fix: build the list from the two full-episode playlists and exclude /shorts/ URLs; keep Shorts in their own list.
- 2026-12-11 MISS (found by a reader, not by us): holiday price was invisible on the plans page. "Join for $49" lands on /pricing-plans, which shows $99; the code box is hidden and one reader left a $99 checkout. The holiday bar was built to show on / and posts only.
- 2026-12-11 WIN: v1 and v2 of the podcast embed conflicted; replaced v1 in place by patching the same embed id.

## Change one thing (this cycle)

Sale checklist item: **every button that says a promo price must land on a page that shows that price and the code, tested end to end on the live checkout path at 390 px (click the button, read the first price a reader sees).** Add it to the sale QC before the next sale. Status of the plans-page fix: requested Dec. 11, not yet built.

## Rules recorded

- A compound push, merge and Pages-build command can be blocked by the classifier; use a branch, a PR, and the merge Brenden approves.
- Never put a MutationObserver callback on something it changes.

## Next cycle

Re-sample five changes. Score: changes that needed a follow-up fix within 24 hours (target 0), reader-found misses (target 0). Close after two clean cycles.
