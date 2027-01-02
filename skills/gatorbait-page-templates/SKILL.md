---
name: gatorbait-page-templates
description: Design or change a GatorBait section (category) page or story (blog post) page. Holds the Jan. 2027 template look, its rules and its checks. Use before touching the layout of any category, post or hub page.
---

# GatorBait page templates

Reference build: `docs/design/page-templates-v1/index.html`. Open it at 390 and 1440 px before you start. It is a demo until Brenden approves it for the live site.

## The look

- **White page, big rounded photos.** 28 px corners (24 on phones), 10 to 16 px gaps. No beige, no gray box around a story, no black.
- **Section page:** the top story fills the first screen, headline on the photo. Below it: clean photos with the headline underneath, in mixed sizes.
- **Story page:** phone, the photo fills the screen and the white story sheet slides up over it. Desktop, big headline on the left and a tall photo on the right.
- **One frosted-glass control** floats at the bottom: section links on a section page; share and reading progress on a story, shown only after the headline is gone.
- **Solid blue #0021A5** for real facts only: a score, a season line. One or two per page.
- **Type:** Barlow 700 for headlines, sentence case, normal spacing. Barlow Condensed 800 for big numbers only.

## Never

- No stripes or slanted edges on pages. Brenden, Jan. 2, 2027: "I hate the stripe."
- No blue fade on small photos. It turns orange muddy. Only the one lead photo gets it.
- No words on a photo that has no quiet space for them, and no lettered covers inside these tiles. Use the clean photo.
- No rows of pill buttons, labels above every headline, or the same card repeated down the page.

## Process

1. Read `frontend-design` (Anthropic), then `gatorbait-photo-editor` to pick and crop photos.
2. Build with real stories and real numbers from the story text.
3. Shoot every screen at 360, 390 and 1440 px. Check: player's head and ball in frame, no dead space in a box, nothing touching a number, nothing covering a headline.
4. Show Brenden the demo. Go live one section first, with a written rollback.
