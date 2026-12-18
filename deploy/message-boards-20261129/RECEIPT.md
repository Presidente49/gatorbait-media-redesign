# Message boards build: receipt (Nov. 29, 2026)

Worker: Claude subagent for Jarvis (controller, single production writer). Site `18fb3a4e-d7f6-414a-aeb9-3047db3ea115`.
Plan: `docs/message-boards-plan-20261129.md` on `jarvis/message-boards-plan-20261129` (PR #647). Scope claim: #34 comment 7259927748.
Writes ran 17:47Z to 17:52Z. No site publish, no email sent, no group or post deleted, no pricing plan, payment, membership, redirect or embed touched, no GitHub comment.

Rollback data saved before the writes: `/tmp/boards-rollback/groups-before.json`, `/tmp/boards-rollback/rules-before.json`.

## 1. Email automations (Update Automation, status only)

The first update of each preinstalled automation created an **override with a new id**, as Wix documents. A GET on the original id now returns 404. The override's revision is 1.

| Automation | Original id (before: ACTIVE, rev 2, PREINSTALLED, not override) | Current id (after: INACTIVE, override) |
|---|---|---|
| Inform members of new group description | `295ee17c-f42d-4fa1-8d66-979b7fe8ea5f` | `15c01a0e-9861-42ab-8030-0d4f196d8736` |
| Inform members of new cover image | `442a4068-1439-4a9d-8049-7e640908e23e` | `40fd5676-892d-4018-b34e-692e2681f322` |
| Inform members of a new group post | `0670f59f-2ef0-44eb-80be-49943b906c51` | `17532f38-4f19-4319-be70-08bd31ebb603` |
| Inform members of a new group poll | `854d2128-860f-468b-a300-e86596bec62a` | `bacd9f1c-325e-4960-a0cd-1aaf690010f5` |
| Inform members a new member was added to a group | `da6651ab-798d-45f0-a785-3286efff9e69` | `6461fef6-a480-418b-8630-c3c07eba2d63` |
| Inform group admins a new member joined a group | `cdeb34a6-94dd-457d-a68b-c87084922607` | `48a1adf7-6b77-42f2-9667-3bf8f0ca822e` |

- Verified by a GET on each returned id and by a full Query of the 24 Groups automations: the six are INACTIVE, with no ACTIVE twin.
- These stay ACTIVE and untouched:
  - the weekly digest `504de354`;
  - comment-follow `02550bfb`;
  - join approved and declined (`bff43dd6`, `68d09867`);
  - invites (`742091cd`, `fc5861e0`);
  - added by admin `11640383`;
  - admin role `537ddb60`;
  - plan expiry `ab3b0738`;
  - the owner-facing automations.

**Rollback, either way:**
- `GET .../automations-service/v2/automations/{current id}?fields=OVERRIDE_SCHEMA`, then PATCH the object as fetched with `configuration.status: "ACTIVE"`.
- Or call Delete Automation on the override id. Per the Update Automation docs, that removes the override and restores the original preinstalled automation, which is ACTIVE, at its original id.

## 2. Rooms (Update Group, `PATCH /social-groups-proxy/groups/v2/groups/{id}`, contentType PLAIN_TEXT)

Each room was re-read right before its write: member count checked, and pending join requests checked on both private rooms (0 each). Each was read back afterwards.

| Room (id) | Before | After |
|---|---|---|
| `74041d23` (canary) | Gator Football, `gator-football`, PUBLIC | Gator Football, slug `HZbxPN`, SECRET. New teaser and description. Invites: owner and admins. |
| `75976f5e` | Hoops & Other Sports, `hoops-other-sports`, PUBLIC | **Gator Hoops**, `wdgTo1`, SECRET. New teaser and description; memberTitle Gators; invites: owner and admins. |
| `40bb6c39` | All Gator Sports, `all-gator-sports`, PUBLIC | **Other Gator Sports**, `hRUngt`, SECRET. New teaser and description; invites: owner and admins. |
| `73291075` | The GatorBait Pub, `the-gatorbait-pub`, PUBLIC | The GatorBait Pub, `7UcNXq`, SECRET. Copy unchanged; invites: owner and admins. |
| `7b8950ba` | Recruiting, `recruiting`, PUBLIC | **Recruiting & Portal**, `IdkSy4`, SECRET. New teaser; **description not sent** (unchanged); invites: owner and admins. |
| `a6400ba5` | GatorBait Gold VIP Lounge, `gatorbait-gold-vip-lounge`, PRIVATE, ADMIN_APPROVAL, 0 pending | **GatorBait VIP Lounge**, `vVsS84`, SECRET. New teaser and description; memberTitle VIPs. The accessRestriction no longer shows. |
| `1b1232f0` | Game Day Threads, `game-day-threads`, PUBLIC | Game Day Threads, `B2qAUY`, SECRET. Privacy only. |
| `590d01c2` | The Insider Board, `the-insider-board`, PRIVATE, ADMIN_APPROVAL, 2 members, 0 pending (1 old APPROVED) | The Insider Board, `xwCY0R`, SECRET. Privacy only. |

- GatorBait Media Group `13047ff1` was not touched. It was already SECRET.
- **Slug finding (not in the plan):**
  - Setting a room to SECRET replaces its slug with a random 6-character id.
  - A follow-up PATCH of `slug: "gator-football"` on the SECRET canary (17:50Z) returned 200 but was ignored; the slug stayed `HZbxPN`.
  - The readable slugs (`gator-football`, `gator-hoops`, `other-gator-sports`, `the-gatorbait-pub`, `recruiting-portal`, `gatorbait-vip-lounge`) should return when a room goes PUBLIC or PRIVATE again. Not verified: re-read the slug at open and set it if needed.
  - Whether the old forwarding slugs survive this is also unverified.
- `membersCanInvite` was left out of the PATCH because it isn't in the Update Group docs. The read-back shows it became `false` along with `allowedToInviteMembers: OWNER_AND_ADMINS`.

**Rollback:** PATCH the saved name, teaser, description, memberTitle, `settings.allowedToInviteMembers` and privacyStatus from `groups-before.json`.
- Example: `{"group":{"id":"75976f5e-...","name":"Hoops & Other Sports","teaser":"...","description":"...","privacyStatus":"PUBLIC","settings":{"allowedToInviteMembers":"ALL_MEMBERS"}},"contentType":"PLAIN_TEXT"}`.
- The description automation is now off, so a description rollback sends no email unless step 1 is rolled back first. **Roll back the rooms before the automations.**
- The VIP Lounge and Insider Board go back to PRIVATE. Their ADMIN_APPROVAL restriction may need re-setting in the dashboard.

## 3. Rules (`PUT /social-groups/v2/rules/{groupId}`, full list)

| Room | Before | After |
|---|---|---|
| Gator Football `74041d23` | 8 rules | 9: appended "One game, one thread" (copied verbatim from Game Day Threads) |
| Gator Hoops `75976f5e` | 8 rules | 9: appended "One game, one thread" |
| Other Gator Sports `40bb6c39` | 8 rules | 9: appended "One event, one thread" ("Every game, meet or tournament gets one thread. Post in it instead of starting another.") |

- Rule 1 in every room is still "No politics or religion." The Pub, Recruiting & Portal and the VIP Lounge already had fitting rules, so no write.

**Rollback:** PUT the 8-rule list saved in `rules-before.json` to each of the three rooms.

## 4. Embeds: both skipped, no write

| Fix | Embed | Why skipped |
|---|---|---|
| 6a, the band label | Light Theme `c66d5b7f` | The plan describes the regex split only approximately. It gives no exact old/new string or fingerprint. |
| 6b, Keep Reading button | `59e31550` | No exact patch or fingerprint. Its target `/message-board` still 301s to `/groups`, the stats page, until the 6d redirect change, which is outside this scope. |

- Nothing was saved to the rollback folder for them, because nothing was changed.

## 5. Inbox signal (Gmail, read-only)

- No Wix Groups notification arrived after the first write (17:47Z).
- The six "The description of the group, X, was updated" emails in the inbox date to 2026-11-29 02:26Z, the earlier incident, and use the old room names.
- The only other recent site email: "A customer bought a plan," 17:19Z, unrelated.
