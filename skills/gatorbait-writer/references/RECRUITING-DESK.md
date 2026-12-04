# Recruiting Desk

Owner direction, Nov. 16, 2026 (Brenden Martin): GatorBait publishes recruiting coverage regularly, with its own section on the site. This file is the protocol for whoever writes it. It sits under [the writer skill](../SKILL.md); the hard rules there still apply except where this file says the owner changed them for this lane.

## What the lane covers

- Football recruiting: commitments, flips, decommitments, offers that matter, visit lists, signing periods.
- Basketball recruiting, men's and women's.
- The transfer portal: Florida players entering, players committing to Florida.
- NIL: deals, collectives, rule changes and rulings that touch Florida.

## Where to look

Look widely every time. Read what loads; do not fight a block or a login wall.

1. **The player's own announcement** on social media (X, Instagram). This is the primary source for a commitment, flip, decommitment or portal entry.
2. **Florida's official accounts and FloridaGators.com** for signings, enrollments and roster moves. A school cannot comment on an unsigned recruit, so silence there means nothing.
3. **ESPN:** team news feeds for football and basketball, recruiting and portal coverage.
4. **On3 and 247Sports,** then Rivals: commitment lists, team rankings, portal trackers and their reporters' posts.
5. **Beat reporters and national recruiting reporters on social media.** These are tips until a primary source or a second named outlet confirms them.
6. A general news search for the last day.

Never use, name, quote or link Gator Country.

## Sourcing rule (changed by the owner for this lane)

For game statistics the rule is still ESPN or FloridaGators.com only. For recruiting, the owner approved crediting recruiting services by name:

- Every fact is credited in the story to a named source: the player's own announcement, the school, ESPN, On3, 247Sports or Rivals. "According to On3" is the form.
- A ranking always names the service and the date it was read. Services disagree; where two were read, give both.
- A commitment, flip, decommitment or portal move runs when the player has announced it, or when two named outlets report it. One outlet alone runs only if the story says it is that outlet's report and is not yet confirmed.
- Nothing goes in that the writer did not read that day. No memory, no "sources say", no invented quotes.
- A recruit's quote comes only from his or her own public post or a video the writer watched. Quote a short phrase at most from another outlet's interview, with credit.
- Recruits are often minors. Report football, not private life: no home addresses, family finances, grades or health details beyond what the player or school published.

## Writing

- GatorBait's own words, always. Match how often the recruiting outlets post and what they cover; never copy or closely paraphrase their wording.
- AP style. Short. Lead with what happened and who he is: name, position, high school, city, height and weight, the ranking with its service.
- Say what it means for the class: position need, class rank, who else is committed there.
- Verbal commitments are not binding until a player signs. Say so when it matters.

## Story types and pace

- A short news story for each commitment, flip, decommitment, portal move or NIL development, the day it happens.
- A recruiting notebook around each home game (who is visiting, where the class stands).
- A class update when the rankings move.
- The scheduled morning check ("GatorBait morning recruiting check") looks every day and publishes up to three stories; on a quiet day it publishes nothing.

## Publishing

- Byline: GatorBait Staff, unless Brenden names a writer.
- Categories: Gator Recruiting, plus Gator Football or Gator Basketball.
- **Never the front-page lead.** The homepage leads with the newest post, so set the recruiting post's publish time a few minutes behind the current newest non-recruiting post.
- Art: the "Recruiting Notebook" series card, credited "Graphic: GatorBait Media". No recruit photos without a clear, permitted source and a credit.
  - **Permitted source (Dec. 2, 2026):** Florida Athletics' official signing-day portraits, one per signee, posted on nsd.floridagators.com and copied to our Wix Media Manager folder "2027 Signing Class (Florida Athletics)". Credit line: "Photo: Florida Athletics". Signed football rows only (`photo` in `recruiting/recruits.json`; `node tools/recruiting/validate.mjs` refuses any other recruit picture). They run on the Recruiting tracker's Signee Board, with Florida's class bios as the source for stars, ranks and facts, each ranking naming its service.
- Receipt on issue #34 after each publish: what ran and which sources it rests on.
- No subscriber email, no automation change.

## Recruiting Watch

Standing order (Brenden Martin, Nov. 29, 2026): "It's important that we're doing and scouring and scraping the most recent recruiting information, because that is really where the margin line lies for profit." For the desk that means:

> Recruiting is the profit lane. Scour the freshest information. One recruiting story is live by 12 p.m. ET every day. Breaking-news sweeps run at 1:51 p.m. and 7:51 p.m. ET. Signing week runs as one live post, updated in place, plus a nightly wrap.

The watch (`.github/workflows/recruiting-watch.yml`) runs every 20 minutes. It reads ESPN, 247Sports, ESPN team news, FloridaGators.com and Google News for Florida's 2027 and 2028 classes and the transfer portal. It flags what changed since its last read and what disagrees with `recruiting/recruits.json`. Its feed lives on the bot-only branch `data/recruiting-watch`, never on main.

- **Read [`recruiting/watch/NEW.md`](https://github.com/Presidente49/gatorbait-media-redesign/blob/data/recruiting-watch/recruiting/watch/NEW.md) first, at every sweep.** It holds the last 24 hours, newest first, with the service, link and confirmation level for each item (player or school, two outlets, one outlet, tip). Below that are a desk check against recruits.json and the sources that loaded.
- `latest.json` is the snapshot, `events.ndjson` the full log, and `portal.json` the transfer-portal section.
- Chase each lead to its source, then update recruits.json once the change is confirmed. The watch never writes to the site.
- **Portal tracker gap check, at every sweep.** Run `git fetch origin data/recruiting-watch` and then `node tools/recruiting/portal-gap-check.mjs`. It compares the watch's portal leads with `recruiting/portal.json` and names every Florida player the watch has seen who is not on the tracker, plus any player on the wrong list. It writes nothing. For each name it prints, run the two-outlet check (the player's own post, the school, or two named outlets); when it passes, add the row to `recruiting/portal.json` (Leaving, Coming in or Portal targets), run `node tools/recruiting/validate-portal.mjs`, and open a PR. Unnamed leads are stories to read, not rows. One outlet alone is shown as unconfirmed.

**A watch event is a lead, not a publishable fact,** until the sourcing rule above is met. "Two outlets" means ESPN and 247Sports both list the change; the story still credits each by name with the date read. Google News items are tips. X posts are unverified leads: a post from a player's own account counts as his announcement only after the desk confirms the account is his (linked from his 247Sports or On3 profile, or matching an earlier verified post). A service showing a player as signed is not a signing until FloridaGators.com announces it.
