# Morning Column: writer, desks, picture, publish (owner direction, Dec. 16, 2026)

Brenden, Dec. 16, 8:25 a.m. ET: "Set the GatorBait intake desk along with the GatorBait writer agent, and I need a morning column on what's going on in college football according to the University of Florida. Make sure you're using multiple sources and you are using the skills that the agents have developed. Update their learning from the learning loops and continue to do so always. GatorBait writer now can write me something based in the parameters of the agent's profile as a journalist, and then take it to the intake desk or copy desk and then take their recommendations on what should be used as a picture or a picture graphic or a blog picture graphic always using the Wix media bin first. Now write this prompt and execute without stopping, without asking."

Jarvis runs this file. The agents are read-only specialists; only Jarvis writes to Wix. It runs when Brenden asks for a morning column. It is not on a schedule until he says so.

## The prompt

1. **Assign (Jarvis).** Read the newest #34 comments. Run the 14-day Wix query (published posts and open drafts) and save the list in the filing folder for the intake desk. Name what is already covered today (the Recruiting Notebook, Buddy's and Franz's columns) so the column does not repeat it.
2. **Write (gatorbait-writer).** One column, 600 to 800 words: what is happening in college football this morning, seen from Florida, and why each item matters to the Gators. Three to five items from the last 24 to 48 hours, biggest first. At least four named sources opened that day. Every number comes from ESPN or FloridaGators.com. Quotes are matched word for word on the page. Never Gator Country. The writer follows `skills/gatorbait-writer/SKILL.md`, `HOUSE-VOICE-CHECK.md` and `SEO-ROUTINE.md`, and reads `LEARNINGS.md` first. It returns the draft, a fact list with paragraph numbers, a source list and the voice-check result.
3. **Intake desk (gatorbait-intake), in parallel with step 4.** Treat the draft as a filing. Check the last 14 days of posts and the open drafts for the same angle (one canonical post per angle). Confirm every source in the list is a real, dated page from an allowed outlet. List what is missing (links, credit lines, a date that will be stale by publish time) and give a publish-by time.
4. **Copy desk (gatorbait-copy-desk).** Full claim check, because the copy is agent-written: every row of the fact list against ESPN or FloridaGators.com, AP style, the house-voice gate, the headline, the excerpt and the SEO lines. It returns the corrected copy and the fact table with a status on every row.
5. **Picture (the desks recommend, Jarvis sets).** The desks get the media-bin frames not yet used as covers and the newest eight covers. They recommend one picture and one backup, with reasons, in this order: Wix media bin first (game action, then a coach sideline shot; a podium shot only for a press-conference story); a new graphic only if no photo fits, never a template card. The recommendation names who is in the frame only when the jersey or caption proves it, and it writes the alt text with the credit.
6. **Publish (Jarvis).** Scope on #34 first. Create the draft with the cover id and url, the SEO tags and the house format; read it back; publish under GatorBait Staff, category Gator Football. The standard new-post email sends. Nothing else is sent.
7. **Verify live.** A different agent than the publisher (gatorbait-publication-qc) checks the public page, cache-busted, at 390, 430 and 1366 px: label, headline, byline, one lead image, full copy and ending, links, share tags, no sideways scroll.
8. **Receipt** on #34: the link, the sources, the fixes the desks made, the picture and why, the checks and the rollback.
9. **Learn, every run.** Each desk returns one line: "one more: the single thing the next column does differently." Jarvis writes them the same day, by PR, into `skills/gatorbait-writer/references/LEARNINGS.md`, `docs/learning/copy-desk.md`, `docs/learning/newsroom.md` (intake), `docs/learning/cover-variety.md` and `docs/learning/morning-column.md`. Each agent reads its own log before it starts. A line that appears twice becomes a rule in this file or in START-HERE.
10. **Measure.** GA4 at 24 hours (Windsor, sessions and top pages) into `docs/learning/morning-column.md`.

## Mechanics learned on the first run (Dec. 16)

- Read our own site in the installed browser (Playwright through the session proxy). The live site answers curl with a bot check, so a desk that uses curl cannot load a GatorBait link.
- The picture brief carries the game's box score beside the roster. Two Florida players can share a number.
- The writer opens the story behind every feed headline it uses. A feed blurb is not a source.
- A headline never carries a clock time that will pass that day.
- When the lead is an event later that day, the writer files the after-version too: headline, first two paragraphs and closer. Jarvis makes one in-place edit when the event is confirmed on a primary source, and links any story another desk has already posted on it.
- When an item turns on a court ruling, the copy desk opens the order. Who ruled and what was ordered come from the court's own words.
- Before a same-day update, read the live post again and compare it with the published copy. Another desk may have added to it.
- Cost. The first run used about 1.45 million agent tokens and ran the account into its usage limit for four hours. Run one desk agent (the copy desk, with the intake checklist), cap the writer at 15 web calls, and run the live check as a script that writes its verdict to a file before anything else.

## Hard lines

No sale copy in the column. No subscriber send beyond the standard new-post email. No Gator Country. Recruits are often minors: football facts only. Stats come only from ESPN or FloridaGators.com, read that day. If a tool or a permission blocks a step, report it once and do not work around it.
