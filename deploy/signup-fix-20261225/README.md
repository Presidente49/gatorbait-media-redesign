# Sign-up form fix (Dec. 25, 2026)

Brenden: "Fix the old sign-up form on the homepage."

| File | Change from the live version | Loaded by |
| --- | --- | --- |
| `broadcast-home-light.js` | Homepage email card: the two "confirm" lines are gone, because the form adds readers right away. After sign-up the leftover "Email address" label is hidden. Type matches the story-end card (Brenden: better font design): 38 px sentence-case headline, 18 px body, 16 px labels, 19 px button, Barlow only. | `0c13f955` (script), `0e55ea65` (preload) |
| `join-funnel.js` | `/join` (which redirects to `/?join`): the spam-word filter is gone. It refused real addresses with words like "lens" or five digits in a row. | `40ea1d2d` |

Kept: the format check, the hidden bot field and Wix's own spam filter.

Not changed: `capture-experience-20261026/capture-candidate.js` holds the same filter and wording, but no page shows its form now. Take both out before anyone uses that form again.

Rollback: point the three embeds back to the old pins, `516743e98090f5e779792cfc5bfeae9d5d03b5c5/deploy/no-outbound-links-20261218/bundles/broadcast-home-light.js` and `aa2d1b07d7459c2d2b3abb0d0830045a4c3759a0/deploy/route-split-20261222/join-funnel.js`.
