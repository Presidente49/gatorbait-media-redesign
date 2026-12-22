# Recruiting Tracker data pin, Dec. 18, 2026

Embed `334a3a8d-779b-4a77-bc5d-9b0f03b2ff10` (GBM - Recruiting Tracker v1, HEAD, ESSENTIAL), revision 21 to 22. One replacement in the loader's `data()` function: the recruits.json and portal.json fetch moved from presidente49.github.io to jsDelivr at main commit `470e8503d2d50af1cef39124b85009cc6b22e556` (files byte-identical to the Pages copies on Dec. 18). See `embed-patch.json`. No site publish.

Data is now pinned: after a merged change to `recruiting/recruits.json` or `portal.json`, bump the commit in this loader (PATCH at the then-current revision, ESSENTIAL re-sent).

Rollback: apply `embed-patch.json` backwards (`new` to `old`) at the then-current revision, ESSENTIAL re-sent.
