# Category share cards (Dec. 5, 2026)

Branded 1600x900 cards used as the Wix Blog category `coverImage`, which is the image every shared category link shows (og:image). Brenden, Dec. 5: the recruiting category link showed clip art.

- `card.html` composes one card from `?kicker=&title=&sub=` (Barlow and Barlow Condensed only, navy `#07122e`, orange `#fa4616`, no photos or AI art).
- `cards.json` lists the cards. `render.mjs` renders them to `out/category-<slug>.jpg` (`NODE_PATH=$(npm root -g) node deploy/category-cards-20261205/render.mjs`).
- Gator Recruiting uses the existing Recruiting Notebook card `d3cfa5_58efa2e815034435a4f11f4cb838469b~mv2.jpg`.
- Rollback: PATCH the category `coverImage` back to the id listed for it in the #34 receipt.
