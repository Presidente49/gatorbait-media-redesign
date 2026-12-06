# Writer profile heroes (Dec. 5, 2026)

Brenden, Dec. 5: the individual writers' pages "look sort of basic"; start with Buddy and Franz. The native Wix member profile pages (`/profile/buddymartinshow/profile`, `/profile/franz/profile`) showed only "Member profile" and a join date.

- `sports-live/writer-profile.js` adds one hero above the native page, inside a shadow root so site CSS cannot restyle it: portrait, role tag, name, a short bio (only facts already on the site: About copy and Wix member titles), the author's latest stories (from `/blog-feed.xml`, dc:creator, baked fallback) and a link to all of their stories. Brand gator-scale background, chrome and orange type, glass panels, Barlow only. Built for the 320 px viewport Wix forces on profile routes; fluid to desktop.
- `loader.template.html`: the small custom embed (HEAD, ESSENTIAL, loadOnce false) that loads the bundle from jsDelivr pinned to an immutable commit SHA, only on those two routes.
- To add another writer: add an entry to `W` in the bundle and its slug to the loader regex.
- Rollback: disable or delete the loader embed. Nothing native is changed.
