# Learning loop (owner directive, Nov. 29, 2026)

Brenden, Nov. 29 evening ("Yes, to all"): every desk learns from what it ran. After-action on every story and every Magazine edition; a lesson becomes a rule only when it is seen twice. The directive is recorded in `skills/master-control/references/CURRENT-STATE.md` ("Owner directives, Nov. 29 evening", item 2).

**Read [LESSONS-DIGEST.md](LESSONS-DIGEST.md) first.** It lists the lessons that have already recurred, by desk, with the rule each one implies and which older lessons the current standing orders retire.

This loop adds no scheduler, board, repo or ledger. After-actions are lines in [issue #34](https://github.com/Presidente49/gatorbait-media-redesign/issues/34); promoted rules go to the existing files by PR.

## 1. After-action on every story

Within a day of publishing (the same night for a game story), post one #34 comment that starts `after-action:`. Five lines, counts only, no subscriber data or dollar figures:

1. **What we ran:** headline, canonical URL, byline, publish time (ET, from `TZ=America/New_York date`).
2. **Timing vs competitors:** when 247Sports, On3, Rivals, The Athletic and OnlyGators had the same news, from their site timestamps or their newsletters in brenden@gatorbaitmedia.com (monitoring only; Gator Country is never a source). Write "first", "N minutes behind" or "no competitor story".
3. **Page check:** paste the output of `python3 automation/after_action.py <slug>` (title, word count, keyword in first paragraph, meta description length, JSON-LD type, internal links, sitemap). Any `NO` or `CHECK` gets fixed in place (LESSONS 118) or explained.
4. **Results:** views and engagement once Wix analytics has them; the new-post email's opens and unsubscribes when the provider shows them. Say "not yet available" rather than guessing; a missing number is not zero.
5. **One change:** the single thing the next story does differently, or "none". One change, not a list.

## 2. After-action on every Magazine edition

The same five lines, plus:

- the edition's bundle commit and embed revision, and whether the PDF and the web edition matched (LESSONS 76, 106);
- the lead and story order as published (Buddy Martin leads; no story appears twice; one canonical URL per story);
- clicks from the Magazine email, not opens, when a template or format question is open (LESSONS 73).

## 3. Monday review

Every Monday, inside the existing Controller sweep (`docs/jobs/controller-sweep.md`, Runtime and learning), not a new routine:

1. Read the week's `after-action:` and `learned:` lines in #34.
2. Count the "one change" lines that name the same problem.
3. Report in one #34 comment: stories run, how many we were first on, how many passed every `after_action.py` check, the competitor email comparison (their sends vs ours, opens, unsubscribes; directive item 1) and the lessons seen twice.
4. Promote what qualifies (section 4) by one small docs PR, the same day (LESSONS 50).

## 4. Promotion: seen twice

A lesson is promoted only when the same failure or win shows up **twice**, in two different stories, editions or runs. One occurrence stays a `learned:` line in #34.

When it qualifies:

- add or update its line in [LESSONS-DIGEST.md](LESSONS-DIGEST.md) under its desk, with both source references;
- if it changes how a job runs, edit the owning file (the writer skill, the house-voice check, the SEO routine or the job file), not a routine prompt (STACK-V2 rule 2);
- if it contradicts an older rule, replace the older rule and mark it in the digest's obsolete list; do not stack an exception (LESSONS 22).

A single incident that is structural or costly (money, a wrong send, a live outage) can still go straight into `LESSONS.md` as evidence; promotion to a desk rule waits for the second time.

## 5. What this does not do

It authorizes no live write, send, publish or automation change. It never resends an email to test a result (LESSONS 31, 35). Learning runs observe, record, count and propose; the controller acts.
