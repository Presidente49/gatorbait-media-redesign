# The GatorBait Board: AI moderation

Brenden, Nov. 29, 2026, on the message board: "You're in charge of this whole thing." Jarvis owns moderation of **The GatorBait Board** (Wix Groups, site `18fb3a4e-d7f6-414a-aeb9-3047db3ea115`). This folder is the routine. `moderate.md` is the step-by-step run; this file is the why, the limits and the manual fallback.

Nothing here has deleted, hidden or replied to anything. Every fact below was read from the Wix docs or from read-only live calls on Nov. 30, 2026.

## The board

| Field | Value (live read, Nov. 30) |
|---|---|
| Group | The GatorBait Board, slug `the-gatorbait-board` |
| Group id | `74041d23-8785-41f7-8715-7f5562804685` |
| Privacy | PUBLIC; all members may post and comment; AI spam protection on |
| Members | 1 |
| Created / last activity | 2026-03-16T07:16:21Z / 2026-03-16T07:16:23Z |
| House rules | 9 live: No politics or religion; Argue the take, not the person; No rumors as fact; No doxxing, no harassment; Protect minors; Keep paid content paid; No spam, no promo; Staff decisions are final; One game, one thread |

The other eight groups are SECRET and out of scope for this routine.

## What the API can and cannot do

| Question | Answer | Evidence |
|---|---|---|
| List the board's **posts** | **No.** The Groups REST API covers groups, rules, members, roles, join requests, membership questions and create requests. There is no feed or post resource, and no post webhook. | [Groups intro](https://dev.wix.com/docs/api-reference/crm/community/groups/introduction), [Groups terminology](https://dev.wix.com/docs/api-reference/crm/community/groups/terminology); full inventory of `crm/community` in the API spec index, Nov. 30 |
| List the board's **comments** | **Yes.** Group comments are stored in Wix Comments under the Groups app id `148c2287-c669-d849-d153-463c7486a694`. `contextId` is the group id and `resourceId` is the post id. Query Comments can filter on `contextId`, `status` and `author.memberId`. It cannot filter or sort on `createdDate`, so "new" is worked out in code. | [Query Comments](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/query-comments); live read returned 30 Groups comments (29 under a group that no longer exists, 1 under GatorBait Media Group `13047ff1…`) |
| Delete / hide / report a **post** | **No API.** Admins delete posts in the dashboard, on the live site or in the Wix app (see the manual fallback). Wix has no post-approval queue; it is an open feature request. | [Managing group posts](https://support.wix.com/en/article/wix-groups-creating-and-managing-your-groups-posts), [Moderation tool request](https://support.wix.com/en/article/wix-groups-request-adding-a-moderation-tool-for-posts-approval) |
| Hide / delete a **comment** | **Yes.** Hide Comment sets status `HIDDEN` and is reversible with Publish Comment. Delete Comment erases the content and sets `DELETED`, which can't be undone. The routine **hides**. It never deletes. | [Hide Comment](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/hide-comment), [Publish Comment](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/publish-comment), [Delete Comment](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/delete-comment) |
| Report content | Reports v2 exists but "is currently supported for Wix Comments only," and a report shows up in the site dashboard. The routine doesn't file reports. It uses the #34 receipt instead. | [Reports v2 intro](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/reports-v2/introduction) |
| Reply as the site or an admin | **Only as a comment.** Create Comment takes `appId`, `contextId`, `resourceId` and an optional `parentComment.id`, and has an author-override permission. No new posts can be made. **Not yet tested on a group.** | [Create Comment](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/create-comment) |
| Automatic text screening | Moderation Rules (`/moderation/v1/rules`, including Check Content) apply to comments. Brenden can add Groups comment rules in the dashboard (Comments tab, then Moderation Rules). | [Moderation Rules intro](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/moderation-rules/introduction) |

## Which actions email members (live automations, Nov. 30)

There are 170 automations on the site. Of the 24 Wix Groups automations (all PREINSTALLED), **16 are ACTIVE and 8 INACTIVE**. That doesn't match the working note that "the 6 Groups automations are off." The ones that matter here:

| Automation | Trigger key | Status | Effect on this routine |
|---|---|---|---|
| Inform members someone left a comment on a post (`02550bfb…`) | `wix_groups-member_created_post_comment` | **ACTIVE** | **A reply by the routine would email members.** So replies stay off by default (see below). |
| Update members on last week's group activity (`504de354…`) | `wix_groups-weekly-digest` | ACTIVE | Wix sends it only with at least 3 new posts and 1 popular post. The routine doesn't trigger it. |
| Inform members of a new group post / poll, follower post, new description, new cover, new member (admin and member notices), member mentioned | various | INACTIVE (8) | None. |
| Join, invite, role, request and reminder notices (11 more) | various | ACTIVE | None. The routine doesn't touch members, roles or requests. |

**No automation triggers on hiding, deleting or reporting a comment.** No trigger key on the site matches comment hidden, deleted, removed, reported or moderated. Hiding a violating comment emails nobody. Wix's own docs don't say whether the author gets an in-site notice; that's unverified.

## Rules the routine enforces

Hide on sight (clear violation):

1. **Politics or religion.**
2. **Spam, scams, or links that sell** (ticket resale, betting picks, crypto, "DM me," affiliate links).
3. **Slurs, threats or doxxing** (anyone's address, phone, email, workplace, family members, or "I know where you live").
4. **Personal attacks** on another member, a writer or a named person, as opposed to a take.
5. **Recruits beyond football facts.** Recruits are minors. Allowed: position, size, school, stars and rankings, offers, visits, commitments, and what the player said publicly on the record. Not allowed: looks, family, relationships, social-media digging, academics or discipline rumors, and contacting or tagging the player or family.

Borderline content goes to Brenden and is not hidden: sarcasm that might be a personal attack, a rumor stated as fact, a link that might be a sales link, criticism of coaches or staff that turns personal, anything about a recruit that is public but sensitive, and a member's first post if its intent is unclear.

## Manual fallback for Brenden (posts, and anything the API can't do)

The routine can't see or remove **posts**. Until Wix adds a feed API, posts are on Brenden:

- **Spot new activity:** the routine compares the group's `recentActivityDate` every hour. When it moves and no new comment explains it, the #34 receipt says "new post activity, please look."
- **Delete a post:** Dashboard, then Groups, then **The GatorBait Board**, then the **Posts** tab, then **⋯** next to the post, then **Delete**, then **Delete Post**. On the Wix app: Manage, then Groups, then Manage posts, then ⋯, then Delete. Deletion can't be undone.
- **Comments, by hand:** Dashboard, then Groups, then The GatorBait Board, then the **Comments** tab (Published, Pending, Reported or Trash), then ⋯, then **Move to trash**. In the same tab, **Moderation Rules** can send comments with links, custom words or AI-detected spam to Pending automatically.
- **Repeat offender:** remove the member from the group (Members tab, then ⋯, then Remove). Remove Group Members also exists in the API, but the routine doesn't use it. That call is Brenden's.

## Cadence and state

- Hourly. Each run reads only comments created after `lastRunAt`, and it also skips ids it has already seen.
- State lives on the bot-only branch **`data/board-moderation`** in `state.json`, following the `data/recruiting-watch` pattern. Main's history stays quiet. The first live run creates the branch. The baseline is also recorded in the PR that added this folder.
- Quiet by default. The routine posts a #34 receipt only when it hid something, flagged something or saw post activity. An unchanged board says nothing.

## Not yet verified

- That Hide Comment works on a **group** comment, and that the comment then disappears from the live board. The first real hide must be read back: Get Comment shows `HIDDEN`, and the post must be checked on the live page.
- That Create Comment works on a group post, and what author it shows.
- The live post count. There's no post API, the public board page returned 403 to a plain fetch, and an admin view in a signed-in browser is needed to confirm it.
