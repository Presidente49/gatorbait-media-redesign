---
name: gatorbait-embeds
description: Playbook for Wix custom embeds on gatorbaitmedia.com: route gating, size cap, guarded PATCH, SHA repins, redirects and covers.
---

# Embeds playbook

- **Route-gate in the script.** Embeds load site-wide; the script must exit unless `location.pathname` matches its page.
- **15,000 characters max** per embed. Near the cap, move code to a pinned jsDelivr file and swap only the SHA.
- **PATCH** with the current revision, and send category `ESSENTIAL` every time.
- **Guarded repin:** GET the embed, confirm its HTML still holds the expected jsDelivr URL (fingerprint), replace only the commit SHA, check length, PATCH, verify live at 390 and 1366. Rollback is repinning the old SHA.
- **Page-owned scripts can override an embed** (the show page resets its own title). Re-apply once, guarded; never a MutationObserver loop on `document.title`.
- **Redirects:** to change one, delete then create; verify with a curl that follows nothing. A duplicate post is fixed with an unpublished copy plus a 301.
- **Covers:** set media id and url both, or the post ships without og:image. Check with a Googlebot UA curl (the default curl UA works for most pages; the gatorbaitmedia.com UA is blocked, 403).
- **Staff posts** are backdated behind the newest Franz/Buddy post (update-and-publish, no new email).

Every job runs the loop in `docs/learning/AGENT-LOOP.md`: read your desk's notes first, attack your own work before handing it over, and end with one `Learned:` line.
