# Footer v16 and cancel path (Dec. 23, 2026)

Brenden, Dec. 23: "the footer needs a redesign and it needs to have a cancel my subscription at the bottom"; "the rest of the website should have that magazine feel."

- `foot.css` + `foot.js` -> `python3 build.py` -> `foot.html` (the footer block of embed `f8b950c9`; the writer-promo block after it is untouched).
- Look: the Magazine's blue glass panels (bevel highlight, deep shadow) on a royal-to-navy field, orange pill Subscribe button, four site-map cards, and "Cancel my subscription" in the bottom row, linking to `/policies#cancel`.
- Tested on a local file at 320, 390, 430 and 1366 px: no sideways scroll, tap targets 42 px or taller, Barlow only.
- Rollback: put `rollback-r48-footer-block.html` back as the first block of the embed.
