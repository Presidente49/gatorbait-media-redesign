# Rollback (Dec. 18, 2026)

Embed: "GBM - Live follow player v1", id `cc39ba7c-8c9a-4c1e-8844-d891fdcba7a4` (created at revision 1, HEAD, ESSENTIAL, loadOnce true). `embed-live-rev1.html` is the exact HTML.

1. Turn it off (instant, nothing to publish): GET the embed for the current revision, then
   `PATCH https://www.wixapis.com/embeds/v1/custom-embeds/cc39ba7c-8c9a-4c1e-8844-d891fdcba7a4`
   `{"customEmbed":{"id":"cc39ba7c-8c9a-4c1e-8844-d891fdcba7a4","revision":"<current>","name":"GBM - Live follow player v1","enabled":false,"loadOnce":true,"position":"HEAD","embedData":{"category":"ESSENTIAL","html":"<contents of embed-live-rev1.html>"}}}`
2. Worker kill switch (about 90 s): KV `live-now-flags` (id `8c44384e5e6c4d9f97e5ed13b500e0cd`), `PUT /accounts/<account>/storage/kv/namespaces/<ns>/bulk` with `[{"key":"mode","value":"off"}]`. Normal again: `[{"key":"mode","value":"auto"}]`.
3. Worker off completely: `POST /accounts/<account>/workers/scripts/live-now/subdomain {"enabled":false}` (every poll then fails and nothing ever shows) or `DELETE /accounts/<account>/workers/scripts/live-now`.
4. Re-pin to a newer bundle: same guarded repin as other loaders (replace both the commit SHA and the SRI in the loader; check all three hosts serve the same bytes). Never rebase or squash the PR: the live pin `03266077...` must stay reachable (merge with a merge commit).
