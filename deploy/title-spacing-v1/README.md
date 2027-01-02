# Title letter spacing v1 (Jan. 2, 2027)

Brenden: "Watch the title letter spacing." Titles site-wide were set between -0.005em and -0.035em. They now sit at +0.01em.

- `embed.html` is one small style rule for titles on normal pages.
- Section page titles live in `deploy/section-pages-v1/section-pages.js` (shadow root), edited there.

New pages: never set a negative `letter-spacing` on a title.
