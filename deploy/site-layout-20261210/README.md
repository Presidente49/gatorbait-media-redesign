# New site layout, redirect step (Dec. 10, 2026)

Owner approval (Brenden, relayed Dec. 10): six-tab menu, footer, cut /tags and /event-list, repoint the old addresses, 404 with menu and search.

## Done through the API (live, no publish needed)

- 56 old addresses that redirected to the homepage now 301 to their closest section. Mapping: `/news/*`, `/gator-bait-media-news/*`, archive and pagination pages and a few strays -> `/gatorbait-media-blogs`; baseball categories -> `/gatorbait-media-blogs/categories/gator-baseball`; Gators in the NFL -> `.../gators-in-the-nfl`; men's basketball -> `.../gator-basketball`; the old college-football newspaper category -> `.../gator-football`; magazine pages (`/2020-magazine`, `gator-bait-magazine-blog`) -> `/magazine`; every old `/group/*` thread and `/members` -> `/group/the-gatorbait-board/discussion`; `/amp/<slug>` -> `/post/<slug>`; `/gift-card` -> the gift membership product; `/profile/natblaylock1/profile` -> `/about`. No volleyball, tennis or "More Sports" category exists, so those go to the blog.
- `/tags` now 301s to `/gatorbait-media-blogs` (the Item List page is unreachable but not yet deleted).
- Already correct: `/event-list` -> `/the-buddy-martin-show`, `/gallery` -> `/magazine`, `/roster` -> the Auburn-week roster post, `/magazine/2022` and `/2021-gatorbait-magazine` -> `/magazine`.

## Rollback

Every one of the 56 pointed at `/` before. To restore, delete the redirect for the `from` path and create `{from, to: "/", options:{groupRedirect:false}}`. `/tags`: delete its redirect.

## Still needs the Mac Wix Editor session (the cloud session has no Editor)

1. Top menu: Football, Basketball, Recruiting, More Sports, Shows, Magazine; Join and Sign in top right.
2. Footer on every page: About, Contact, Policies, Shop, Stats, Message board.
3. Delete the `/tags` and `/event-list` pages; take archive-year categories off menus.
4. 404 page: add the site menu and a search box.
