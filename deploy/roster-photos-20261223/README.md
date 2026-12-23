# Roster photos, Dec. 23, 2026

Brenden: "Fix the gray roster photos on phones too."

**Cause.** The Dec. 18 no-outbound-links change made `safeUrl()` drop every address that is not ours. The three category hubs also used it for headshots, so every roster photo was blank on every device.

**Fix.** The hubs look up our own copy of each headshot by player name (jsDelivr, three hosts in turn). With no photo, the jersey number shows. `safeUrl()` and the link rule are unchanged.

Also: women's basketball lists the 10 players on FloridaGators.com as of Dec. 23 (three from the Nov. 3 snapshot are gone; their game stats stay), "Dominican" spelled right, and the stats table fits a phone.

| Embed | Page | Rollback pin and path |
|---|---|---|
| `c193642f-9a9a-4adb-bd3f-b59fcc6f7ec0` r6 | football | `a13d3544867e6a347406ccc6c5d41f229eb46d75/deploy/football-hub-20261223/sport-hub-football.js` |
| `57a3da8f-d1b6-4f7d-87b8-4d6d16472c52` r4 | women's basketball | `4484307d1f0c2d67d53d1cabd622f93d2c234e69/deploy/no-outbound-links-20261218/bundles/sport-hub-womens-basketball.js` |
| `1dc6f0b2-5561-493f-b3d5-8b73fa876657` r3 | gymnastics | `4484307d1f0c2d67d53d1cabd622f93d2c234e69/deploy/no-outbound-links-20261218/bundles/sport-hub-gymnastics.js` |

Rebuild: `python3 build/build.py 6365403ae109a1a711ed69eb2eb2a58d2d05b3ef` (the commit that holds the images; keep branch `claude/roster-photos-20261223`).
