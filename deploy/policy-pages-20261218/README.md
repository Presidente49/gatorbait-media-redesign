# /editorial-standards and /corrections (Dec. 18, 2026)

Owner yes: Brenden, Dec. 18. Text: PR #814 section 5 plus PR #818 house rules. Nothing invented beyond them (the paywall note restates PR #818's same-teaser rule; named sources and primary-source list restate its rule 6).

## Status
- Live Wix Editor not reachable from the cloud worker (wix-editor-local: headed Chrome, no display). Live check: both URLs 404. Nothing published, no Wix write made.
- Files here: `editorial-standards.html`, `corrections.html` (body markup: h1, h2, p, one internal link each; no outside links).

## Mac Editor steps (do not publish the whole site blind)
1. `wix_list_pages`, then `wix_add_page` titles "Editorial Standards" (slug `editorial-standards`) and "Corrections" (slug `corrections`). Duplicate a plain existing text page (e.g. /about) if it keeps header/footer, then replace the body with `wix_set_text`. Barlow only: h1 800, h2 700, p 400 at 16 px or larger; one column, 16 px gutters, checked at 390 and 1366.
2. Save. In Site History, compare latest Saved vs latest Published and LIST every saved-but-unpublished change before any publish (a site publish pushes all saved drafts). Star the current published version "pre-policy-pages 2026-12-18".
3. Publish only if the list is just these two pages, or Brenden okays the rest.
4. Footer links only as a slot swap (replace an existing link; do not stack).

## After the pages exist (worker, guarded PATCH)
Embed that emits NewsMediaOrganization JSON-LD (read live, likely 5a43ae83 or the post-template embed): set correctionsPolicy and ethicsPolicy to /corrections and /editorial-standards, verificationFactCheckingPolicy and actionableFeedbackPolicy to /editorial-standards (feedback line points at /corrections), email to brenden@gatorbaitmedia.com. GET, assert replacements, <=15,000 chars, ESSENTIAL, current revision, verify live, sync repo copy. Do not point schema at the pages before they return 200.

## Rollback
Pages: delete the two pages in the Editor (or restore the starred Site History version) and publish; add no redirects. Schema: PATCH the saved pre-change embed copy back.

## Live (Dec. 18, 2026, worker)
- Pages were blank Wix routes (no Editor text, no embed bound). Content is rendered by ONE new embed `ca8aa097-f784-4d63-9aca-2b001f835845` "GBM - Policy Pages v1 (/editorial-standards, /corrections)": HEAD, ESSENTIAL, loadOnce false, 4,629 chars, source `embed.html` (generated from the two text files; route-gated to the two paths in its own JS). Rollback: disable it (re-send ESSENTIAL).
- Org JSON-LD embed `5a43ae83` rev 39 to 40: correctionsPolicy and actionableFeedbackPolicy -> /corrections; ethicsPolicy, verificationFactCheckingPolicy, publishingPrinciples -> /editorial-standards. Rollback: set those five values back to https://www.gatorbaitmedia.com/policies (rev 39 values), re-GET revision first.
- Footer: not changed. The footer's only policy slot is "Policies" (/policies); no slot swap was made.
