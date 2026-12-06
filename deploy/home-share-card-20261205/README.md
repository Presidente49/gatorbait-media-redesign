# Homepage and site-wide share card (Dec. 5, 2026)

1200x630 card (rendered at 2x) on the brand gator-scale background with chrome and hot-orange type and a glass photo panel (Magazine look). Barlow only. Text: "GATORBAIT MEDIA", "Independent Florida Gators coverage". Brenden, Dec. 5: the old card's catchphrase ("Florida Gators news, analysis and original photography") "is terrible".

- Live: Wix media `d3cfa5_4cca913389b44850a2849fbee76aa3ba~mv2.jpg`, set as `og:image` and `twitter:image` on the homepage (static page `eabx0`, Item SEO Tags API) and as the site-wide default `og:image` (Site SEO Tags API), which the pricing pages and other app pages inherit.
- Rollback: `rollback/homepage-seo-before.json` and `rollback/site-seo-before.json` (restore steps in each `_note`). No site publish (LESSONS 47).
- Open: the homepage and site descriptions still say "original photography".
- Re-render: `NODE_PATH=$(npm root -g) node deploy/home-share-card-20261205/render.mjs`.
