# Landing #788 (basketball Magazine) and #798 safely, Dec. 18, 2026

Read-only prep. Nothing merged, rebased or pushed to #788 or #798. Both are mergeable (clean) against main today.

## What #788 needs (dry run in scratch, Dec. 18)
Branch `claude/basketball-magazine-20261217` (head `c1b31c6c`, 39 files, +6308/-7). `git merge-tree origin/main <head>` is conflict-free.

1. `tools/no-outbound-links/patch_bundle.py` on `sports-live/magazine-basketball.js`: helpers 2, literal anchors 0, backstop 1. 230,888 -> 233,121 bytes (+2,233).
2. `deploy/gift-path-20261218/patch_gift.py` on the same file: 1 gift block swapped. +68 bytes (233,189 total). Diff vs the unpatched file: 55 lines.
3. The same script on `sports-live/magazine-issue-basketball.json` exits "found 0": that JSON has no gift block of the expected shape. No JSON patch is needed; nothing to force.
4. `node tools/check-no-outbound-links.mjs` on main already reports 88 sources, 0 findings; it must still report 0 after the patch.

## Steps (merge, never rebase or squash)
```
git fetch origin
git checkout claude/basketball-magazine-20261217
git merge origin/main            # merge commit; resolve with both sides kept
python3 tools/no-outbound-links/patch_bundle.py sports-live/magazine-basketball.js /tmp/mb1.js
python3 deploy/gift-path-20261218/patch_gift.py /tmp/mb1.js sports-live/magazine-basketball.js
node tools/check-no-outbound-links.mjs        # expect 0 findings
git diff --stat                                # expect 1 file, about +2,300 bytes
git commit -am "Basketball issue: no outbound links, MEMBER49 gift path"   # a NEW commit
git push origin claude/basketball-magazine-20261217                        # fast-forward, no force
```
If `build-magazine.mjs` regenerates the bundle from `sports-live/src/magazine-basketball.js`, apply the same two scripts after the build (the helpers live in the built file), or patch the source and rebuild; the built file must show the backstop marker `/*GBM-NO-OUTBOUND*/` once.
Then merge the PR with merge_method `merge`, so every live pin stays reachable (the live pins must not be orphaned).

## #798 (`claude/magazine-speed-20261218`, head `4a51f585`, 15 files)
Same two scripts on any bundle it touches; patch_bundle.py is a no-op where its patterns are absent. Land #788 first, merge main into #798, rerun the guard, then merge.

## After merge
New live pins are a separate guarded embed PATCH (Jarvis): repin loader SHA and SRI, check all three jsDelivr hosts, no site publish.
