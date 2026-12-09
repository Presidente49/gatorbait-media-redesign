# Category share cards (Dec. 5, 2026)

Branded 1600x900 photo cards used as the Wix Blog category `coverImage`, which is the image every shared category link shows (og:image). Brenden, Dec. 5: the recruiting category link showed clip art.

- `card.html` composes one card from `?kicker=&title=&sub=` (Barlow and Barlow Condensed only, navy `#07122e`, orange `#fa4616`, the brand gator-scale background (assets/brand), chrome and hot-orange display type and a glass photo panel, as on the Magazine cards; no AI art).
- `cards.json` lists the cards. `render.mjs` renders them to `out/category-<slug>.jpg` (`NODE_PATH=$(npm root -g) node deploy/category-cards-20261205/render.mjs`).
- Photos: Chris Spears FSU game photos (cleared for thumbnails; the headdress, cigar and banner photos stay out), plus each category's earlier cover photo. Credits print on the card where known.
- Rollback: PATCH the category `coverImage` back to the id listed for it in the #34 receipt.
