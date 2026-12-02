# Rollback for the Signing Day Magazine pin

Before this edition the live Magazine embed `1dd74333-ee02-40da-9c93-cf8fd787c129` was at rev 192, pinned to `9f816e1cce6150db294ea573cb33fe402610bbbd` (the Duke edition, `sports-live/magazine-duke.js`).

**To roll back:** put the Duke loader back in the embed with a guarded in-place PATCH of `embedData.html` only. No site publish.

1. Preferred: the live HTML you saved from the embed just before pinning this edition.
2. Otherwise rebuild it: `python3 deploy/duke-pregame-magazine-20261201/make-loader.py 9f816e1cce6150db294ea573cb33fe402610bbbd`. It prints 2,763 characters, djb2 `8989ff9f`; the bundle at that commit is 180,795 bytes, sha256 `ee342fd461b60f2fee45df90438410151675c817496d569f297330c693e15deb`.

`1dd74333-duke-9f816e1c.html` in this folder is that command's output, saved Dec. 2. It was rebuilt from the repository, not read from Wix, so compare it with the live embed before relying on it.

Verify after a rollback at 390 and 1366: `#gbm-magazine-page.pg[data-issue="2026-12-01-duke-at-florida"]` once, no overflow.

The Game Center embed `bd00e5e4` is not part of this change and needs no rollback.
