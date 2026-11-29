# House voice check: cut the generic, keep the reporting

Owner directive, Nov. 29, 2026 (item 3): copy reads like our people wrote it, with sourced specifics, quotes, scene and numbers in context, and no generic AI phrasing. This is the working list for that. It sits on top of `tools/voice/HOUSE-VOICE.md` and `python3 tools/voice/gb_voice.py`, which stay the release gate.

Honesty rules do not move: real bylines, no invented quotes, no invented scene, no invented numbers. If a specific is not in our notes, the transcript, ESPN or FloridaGators.com, it does not go in. A plain true sentence beats a vivid invented one. Named writers keep their own voice; this list is for staff and agent copy and for copy-desk notes to writers, never a rewrite of a columnist.

## Tells to cut, and what replaces them

| Tell | Example | Replace with |
| --- | --- | --- |
| Throat-clearing opener | "In a game that had it all..." / "It was a night to remember." | The result and the reason in the first sentence: who won, the score, the play or number that decided it. |
| Stakes inflation | "a statement win", "a pivotal moment", "this changes everything" | The actual stake: the record it produces, the streak it ends, the next game. |
| Empty intensifier | "truly", "incredibly", "absolutely", "massive" | Delete it, or replace it with the number that shows the size. |
| Abstract noun pile | "resilience", "grit", "momentum", "identity" doing the work of a fact | What happened: "Florida scored on three straight drives after halftime." |
| Three short sentences making one point | "They fought. They clawed. They won." | One sentence with the specific. |
| "Not X, but Y" framing | "This wasn't just a win. It was a message." | Say what it was, once. |
| Dash-spliced quotes or clauses | "He said it plainly — they were ready — and they were." | Commas and periods; quotes as full sentences or exact partials (LEARNINGS, Nov. 21). |
| Ellipses | "And then... it happened." | Nothing; no ellipses in copy (Brenden, Nov. 21). In a quote, rebuild from exact substrings. |
| Rhetorical question lede | "What does this mean for Florida?" | The answer, with its source. |
| Closer that restates the story | "In the end, it was a win Florida will remember." | Next opponent, date and TV from ESPN, or a sourced quote (writer skill, Step 3). |
| Unattributed consensus | "Many believe", "fans will tell you", "experts agree" | A named person who said it, or cut it. |
| Weather-report scene | "Under the bright lights on a crisp night" | A scene detail someone actually saw or a photo shows (the student section's chant, the clock, the yard line), credited to the reporter or photographer. No detail, no scene. |
| Bare number | "Florida ran for 212 yards." | The number in context: against what average, rank or earlier game, from ESPN. |
| Generic quote placement | Quote dropped in with "said" and no point | Put the quote right after the fact it explains; trim to the sentence that adds something. |
| Listicle headings in a straight story | "Key Takeaways", "The Bottom Line" | Headings only where the story has real sections ("The first half: 10-3"). |
| Hedged filler | "It remains to be seen", "only time will tell" | What we know, what is next, and when. |

## Quick test before release

1. Does the first sentence carry a fact a reader could not have guessed? If not, rewrite it.
2. Point to the source of every number, name and quote (ESPN, FloridaGators.com, transcript, our own reporting). Anything without one comes out.
3. Read the closer alone. If it could end any story, replace it.
4. Search the draft for: `...`, ` — `, `truly`, `incredibly`, `statement`, `resilien`, `in the end`, `remains to be seen`, `not just`, `it's worth noting`.
5. Run `python3 tools/voice/gb_voice.py` on the final headline, deck, body, excerpt and captions.

A clean check is not proof of human authorship and is no reason to accuse a writer (see the evidence section of `tools/voice/HOUSE-VOICE.md`). It is an editing pass.
