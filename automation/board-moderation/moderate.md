# moderate.md: hourly run for The GatorBait Board

Owner: Jarvis (single production writer). Authority: Brenden, Nov. 29, 2026: "You're in charge of this whole thing." That covers moderation of this one board: hiding violating comments, flagging to Brenden and, once enabled, recruiting replies. It does not cover the other groups, members, roles, group settings, rules, automations or any other channel. Read `README.md` in this folder for the API limits behind each step.

## Constants

| Name | Value |
|---|---|
| Site | `18fb3a4e-d7f6-414a-aeb9-3047db3ea115` |
| Board group id | `74041d23-8785-41f7-8715-7f5562804685` (slug `the-gatorbait-board`) |
| Groups app id (comments `appId`) | `148c2287-c669-d849-d153-463c7486a694` |
| State | branch `data/board-moderation`, file `state.json` |
| Receipts | GitHub issue #34, Presidente49/gatorbait-media-redesign |
| Recruiting link | `https://www.gatorbaitmedia.com/recruiting` (301 to the Recruiting section page) |

## 0. Load state

```bash
git fetch origin data/board-moderation 2>/dev/null && git show origin/data/board-moderation:state.json
```

If the branch doesn't exist, this is the first run. Use this baseline (recorded Nov. 30, 2026, read-only):

```json
{
  "lastRunAt": "2026-11-30T00:00:00Z",
  "groupRecentActivityDate": "2026-03-16T07:16:23Z",
  "seenCommentIds": [],
  "repliesEnabled": false,
  "repliesThisWeek": 0,
  "flaggedOpen": []
}
```

Call `now` the time this run starts (UTC). The window is comments with `createdDate > lastRunAt` whose id is not in `seenCommentIds`.

## 1. Read (one ExecuteWixAPI call, `hasMutations: false`)

- `GET https://www.wixapis.com/social-groups-proxy/groups/v2/groups/74041d23-8785-41f7-8715-7f5562804685`: keep `recentActivityDate`, `privacyStatus` and `membersCount`. ([Get Group](https://dev.wix.com/docs/api-reference/crm/community/groups/groups/get-group))
- `POST https://www.wixapis.com/comments/v1/comments/query-cursor` with body `{ "appId": "148c2287-c669-d849-d153-463c7486a694", "query": { "filter": { "contextId": { "$eq": "<board id>" } }, "cursorPaging": { "limit": 100 } } }`. Follow `pagingMetadata.cursors.next` until it runs out, up to 10 pages. ([Query Comments](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/query-comments))
  - `createdDate` can't be filtered or sorted, so filter the window in code.
  - From each comment in the window, keep only: `id`, `resourceId` (the post), `parentComment.id`, `status`, `createdDate`, `author.memberId`, and the plain text joined from `content.richContent` text nodes.
  - Do **not** fetch member profiles, names or emails. The author is a member id only.

Stop and report a blocker, with no writes, if any of these happen:

- a call errors;
- the group's privacy is no longer PUBLIC;
- the board id resolves to a different title.

## 2. Classify each new comment

Judge the text against the rules in `README.md`. Give each comment exactly one verdict:

| Verdict | When | Action |
|---|---|---|
| `REMOVE` | A clear violation: politics or religion; spam, scams or sales links; slurs, threats or doxxing; personal attacks; recruit content beyond football facts. | Hide (step 3). |
| `FLAG` | Borderline, or you're less than sure. | No change. List it for Brenden. |
| `RECRUITING_Q` | A sincere question about recruiting or the portal. | Reply only if `repliesEnabled` is true (step 4). Otherwise list it for Brenden with a drafted reply. |
| `OK` | Everything else. | Nothing. |

When in doubt, FLAG. Never REMOVE a comment for disagreeing with GatorBait, criticizing a writer's take or criticizing Florida's coaches on the merits.

Then check for posts. If `recentActivityDate` is later than `state.groupRecentActivityDate` and no new comment explains the change (no comment `createdDate` within two minutes of it), record `POST_ACTIVITY`. New posts can't be read by the API.

## 3. Hide clear violations

For each REMOVE:

1. `PUT https://www.wixapis.com/comments/v1/comments/{commentId}/hide`, with no body. ([Hide Comment](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/hide-comment))
2. Read back with `GET https://www.wixapis.com/comments/v1/comments/{commentId}` ([Get Comment](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/get-comment)). Success means `status` is `HIDDEN`.

Rules for hiding:

- Hide. Never Delete Comment, never Bulk Delete, never remove members.
- To roll back, call `PUT …/comments/{commentId}/publish` ([Publish Comment](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/publish-comment)).
- Bounded: at most **10 hides per run**. If more qualify, hide the 10 worst, FLAG the rest, and tell Brenden that the board may be under a spam wave.
- The first hide ever on this board must also be checked on the live post page in a browser, if one is available. If no browser is available, the receipt says "live page not checked."
- Hiding fires no site automation (checked Nov. 30).

## 4. Recruiting replies (off until Brenden turns them on)

Creating a comment fires the ACTIVE automation **"Inform members someone left a comment on a post"** (`02550bfb-a98d-4b73-8c89-ae81648f68df`), so every reply emails members. Until Brenden says yes and `repliesEnabled` is set to true in state, the run only drafts replies in the receipt.

When replies are enabled:

- Reply under the question: `POST https://www.wixapis.com/comments/v1/comments` with `appId` = the Groups app id, `contextId` = the board id, `resourceId` = the question's `resourceId`, `parentComment.id` = the question's id, and text in `content.richContent`. ([Create Comment](https://dev.wix.com/docs/api-reference/crm/community/feedback-moderation/comments/comments/create-comment))
- Read the reply back with Get Comment.
- At most **1 reply per run** and 10 per week.
- Never reply to a comment you hid or flagged.

What a reply says:

- Two sentences or fewer.
- Football facts only, each with a named source and date, for example "247Sports Composite, read Nov. 30" or "per his commitment post on X, Nov. 28."
- Then the link: "More on the Recruiting Desk: https://www.gatorbaitmedia.com/recruiting".
- No predictions stated as fact, nothing about a recruit beyond football, no tagging players or families.
- If you can't source the answer, don't reply. Draft it for Brenden instead.

## 5. Receipt in #34 (only when something happened)

Post one comment to #34 if there was at least one REMOVE, FLAG, RECRUITING_Q or POST_ACTIVITY. If there was none, post nothing.

```markdown
**Board moderation receipt: The GatorBait Board** (run <now UTC>, window <lastRunAt> to <now>)

**Hidden** (reversible with Publish Comment)
- comment <id> on post <resourceId>, rule: <rule>, excerpt: "<≤60 chars>". Read-back: HIDDEN.

**For Brenden, not changed**
- comment <id> on post <resourceId>, why: <one line>, excerpt: "<≤60 chars>"
- New post activity at <recentActivityDate>. Posts can't be read or removed by API; please check the Posts tab.

**Recruiting questions**
- comment <id>: drafted reply: "<text>" (not posted; replies are off)

Window: <n> new comments; <k> hidden, <f> flagged. No member names or emails recorded.
```

Excerpt rules:

- Cut to 60 characters or fewer and add "…" when cut.
- Replace URLs with `[link]`, emails with `[email]`, and phone numbers, street addresses and other personal details with `[redacted]`.
- For slurs, mask the word (`f****t`). For doxxing, the excerpt is only `[redacted: personal information]`.
- Never quote a recruit's personal details.
- Never write a member name, display name or email anywhere: not in #34, commits, state or logs. Member ids may go in state only, and not in #34.

## 6. Save state

Write `state.json` to `data/board-moderation`, as a single commit by the bot identity:

- `lastRunAt` = `now`
- `groupRecentActivityDate` = the latest value read
- `seenCommentIds`: append the new ids and keep the last 500
- `flaggedOpen`: add this run's FLAG ids
- `repliesThisWeek`: update the count

Push with no force. If the push is rejected, fetch, merge (union of ids, max of timestamps) and retry once.

If any write in step 3 or 4 failed, still advance `lastRunAt` only past comments that were fully handled, so a failed comment is retried next hour.

## Hard lines

- Writes are limited to Hide Comment, Publish Comment (only to undo this routine's own hide), Create Comment (only when replies are enabled) and the state branch.
- No Delete, no member removal, no group or rule changes, no automation changes, no emails, no other groups.
- One run at a time. If the previous run's state commit is less than 50 minutes old, exit with no action.
- Unchanged board means no output.
