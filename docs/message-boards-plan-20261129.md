# GatorBait message boards: plan and build sheet

Prepared Sun., Nov. 29, 2026, between 11 a.m. and 12:30 p.m. ET (16:00 to 17:30Z), by a read-only Claude worker for Jarvis, who builds from it.

**Brenden, Nov. 29:** "Message boards, I wanna either have one message board for each sport, or we just copy with the most popular message boards are out there and do that."

**Standing orders for the boards:**
- no politics or religion on the boards;
- a VIP lounge for all paid plans;
- recruiting and transfer-portal talk is the money lane.

**Status: plan only.** No Wix write, no group or forum change, no post, no email and no GitHub comment was made. Every live fact below comes from read-only Wix API calls and public page renders made today. Where a statement is inference rather than a reading, it says so.

---

## 1. Bottom line

- **Platform: Wix Groups.** It is already installed and already holds nine groups. Wix Forum no longer exists: Wix deprecated the Forum APIs on Oct. 15, 2025, discontinued Wix Forum on March 1, 2026, and deleted forum data. It is not installed on the site.
- **Structure: six rooms, all built from groups that already exist; no new group.**
  - Four free rooms: Gator Football, Gator Hoops (men's and women's), Other Gator Sports and The GatorBait Pub (off-topic, no politics or religion).
  - Two paid rooms, open to every paid plan: Recruiting & Portal, and the GatorBait VIP Lounge.
  - Three groups get hidden, not deleted.
- **This is what the top boards do.** Florida's two paid competitors each run one board. Where bigger sites split, they split by football, recruiting and portal, basketball, other sports and off-topic, with a paid room for insiders. Of 32 On3 and Rivals team sites checked today, 27 run one to three boards. The median is two.
- **The real risk is email, not design.** All 24 Wix Groups notification automations are preinstalled, and 22 are active.
  - One of them emails every member of a room each time anyone posts. Once a room has 200 members and 50 posts a day, that is about 9,950 emails a day from that room alone.
  - The Nov. 29 incident came from a different one: editing a room description emails every member of that room. Today each room's only member is Brenden.
  - Turn the room-wide blasts off before the boards open. That is an automation switch, so it needs Brenden's yes.
- **Today the boards are invisible and mislabeled.**
  - `/groups` and `/message-board` both show the Florida football stats page.
  - Every board page carries a large "FOOTBALL STATS" title band.
  - The "Message Board" button under every article goes to the stats page.
  - The main navigation has no board link.
- **Paid promises with no room behind them.**
  - ALL ACCESS ANNUAL ($99 a year) already sells a "Subscriber chat room."
  - GATORBAIT GOLD ($199 a year) sells a "VIP-only live chat room," a "Monthly AMA with Buddy Martin" and a "Recruiting hot board."
  - No gated room delivers any of them today.
- **Target open: Tue., Dec. 1.** Recruiting & Portal would then be live for the early signing period, which opens Wed., Dec. 2. That needs Brenden's yes on decisions 1 to 4 (section 11) by Monday evening. Otherwise, open the week after Signing Day rather than stack the launch on the Signing Day desk.

---

## 2. Startup check

- Working copy: `/home/user/gatorbait-media-redesign`, remote `Presidente49/gatorbait-media-redesign` (canonical).
- Checkout: branch `fix-native-flash-20260926`, HEAD `bcf5f5b9`, clean before this file. It is 2,150 commits behind `origin/main` (`ba9dbbb7`), so every repo document was read from `origin/main`. Nothing was reset or switched.
- **This file is untracked.** Jarvis should commit it on a fresh branch from `main`.
- Issue #3 is closed; issue #34 is the live log. #34 was read in full (1,693 comments), including:
  - the Nov. 29 email freeze (comment 7249450065);
  - the handoff to Codex (7249493125);
  - Codex's Groups checkpoint (7249904900);
  - the newest receipts (7258280067, 7259207739).
- Assigned scope: research and write this plan, read-only, for Jarvis.
  - The Codex seat is retired for new work (START-HERE, Nov. 29 standing order), so the message-board item sits with Jarvis.
  - A posted plan is not an acknowledged one.

---

## 3. Live inventory (read Nov. 29, about 11:15 a.m. to 12:15 p.m. ET)

### 3.1 Wix Groups: installed, nine groups

Source: Query Groups. Every group has 0 membership questions.

| Group | ID | Slug | Privacy | Access rule | Members | Created | Last activity | Rules |
|---|---|---|---|---|---|---|---|---|
| Gator Football | `74041d23-8785-41f7-8715-7f5562804685` | gator-football | PUBLIC | none | 1 | March 16, 2026 | March 16, 2026 | 8 |
| Recruiting | `7b8950ba-2fec-470a-a9c9-3aeaf85989bb` | recruiting | PUBLIC | none | 1 | March 16, 2026 | March 16, 2026 | 10 |
| Hoops & Other Sports | `75976f5e-289c-493d-b7ab-ebc869b49e61` | hoops-other-sports | PUBLIC | none | 1 | March 16, 2026 | March 16, 2026 | 8 |
| Game Day Threads | `1b1232f0-0dca-47ad-b500-cf12c9a3da41` | game-day-threads | PUBLIC | none | 1 | March 16, 2026 | March 16, 2026 | 9 |
| The GatorBait Pub | `73291075-3751-42b5-b877-ec5ec9349045` | the-gatorbait-pub | PUBLIC | none | 1 | March 16, 2026 | March 16, 2026 | 8 |
| All Gator Sports | `40bb6c39-cf82-4b35-a7fc-6ae0124393b3` | all-gator-sports | PUBLIC | none | 1 | March 16, 2026 | March 16, 2026 | 8 |
| GatorBait Gold VIP Lounge | `a6400ba5-8553-44a6-b627-c8cb3377c171` | gatorbait-gold-vip-lounge | PRIVATE | ADMIN_APPROVAL | 1 | March 16, 2026 | March 16, 2026 | 9 |
| The Insider Board | `590d01c2-5170-4fb8-8f26-2ec65e40b8ab` | the-insider-board | PRIVATE | ADMIN_APPROVAL | 2 | Sept. 25, 2026 | Sept. 25, 2026 | 10 |
| GatorBait Media Group | `13047ff1-a8e1-4765-9823-dbe7abc346dd` | Ri06PC | SECRET | none | 4 | Feb. 14, 2025 | Feb. 10, 2026 | 0 |

What the readings show:

- **Rules.**
  - Every room except GatorBait Media Group has "No politics or religion" as rule 1.
  - Recruiting also has "Do not contact recruits," "Protect minors" and "Link your source."
  - Both private rooms have "What's said here stays here."
- **Nobody is talking yet.** On eight of the nine groups the last activity is the creation date. The only member of each room is Brenden; the board page shows "1 Gators."
- **Stale content.** Each room still carries the auto-generated March 16 welcome post, which names the old room, for example "Welcome to our group Gator Football Talk!"
- **No pricing-plan ties anywhere.** Both private rooms are `ADMIN_APPROVAL`, not `PAID_PLANS`.
  - Pending join requests: 0 on both private rooms. The Insider Board has 1 approved request on record.
- **Settings on all nine groups:**
  - `groupDetailsChangedPostEnabled: false`
  - `welcomeMemberPostEnabled: false`
  - `aiSpamProtectionEnabled: true`
  - posting and commenting open to all members of the room
  - `eventAddedPostEnabled: true`
  - invites: public rooms allow any member (`ALL_MEMBERS`); private rooms allow owner and admins only.
- **Nov. 29 renames.** The message-board agent renamed and re-described six rooms at 02:26Z (9:26 p.m. ET Nov. 28). The old slugs still forward to the new ones, so no link broke. Browser checks:
  - `/group/gator-football-talk` lands on `/group/gator-football`;
  - `/group/the-swamp-lounge` lands on `/group/the-gatorbait-pub`;
  - `/group/recruiting-central` lands on `/group/recruiting`;
  - `/group/gator-hoops` lands on `/group/hoops-other-sports`.
- **All Gator Sports is a placeholder.** Its description says "This room has moved" to Hoops & Other Sports.

### 3.2 Wix Forum: gone

- Not in the site's installed apps.
- The Wix Forum API docs carry this notice: "The Forum APIs were deprecated on October 15, 2025... Wix Forum will be discontinued on March 1, 2026. After this date, forums and all their data will be deleted."
- The API that remains is read-only: get and query categories and posts.
- There are no categories or posts to inventory.

### 3.3 Pricing plans (names and IDs only; no subscriber data read)

| Plan | ID | Price | Visibility | Buyable | Board perk it already promises |
|---|---|---|---|---|---|
| ALL ACCESS ANNUAL | `ae41ee7a-c4c2-4bc0-bb73-df1c242ec14a` | $99 a year | PUBLIC | yes | "Subscriber chat room — talk Gators with other fans" |
| ALL ACCESS MONTHLY | `fd37a730-da58-4f56-8c43-22fc3556a503` | $9.99 a month | PUBLIC | yes | none |
| MAGAZINE ANNUAL | `4349d910-f017-4598-a8d3-1fc73ee6f991` | $49.99 a year | PUBLIC | yes | none |
| MAGAZINE MONTHLY | `fb3b8e0e-6765-4b7d-9052-a9dd65c27460` | $4.99 a month | PUBLIC | yes | none |
| GATORBAIT GOLD | `af2c283a-f1ef-41c2-9275-6098c1f095be` | $199 a year | PRIVATE | yes | "VIP-only live chat room — game day threads with staff"; "Monthly AMA with Buddy Martin"; "Recruiting hot board — insider scoops before they publish" |
| All Access Annual Specialty Rate | `fb47409d-aba6-4c9a-a967-5d2647b36280` | $49 a year | PRIVATE | no | "Subscriber chat room" |
| Support GatorBait: Supporter $25 | `0d974170-f41a-4a6d-b2dd-b826a8357d54` | $25, one-time | PRIVATE | no | none |
| Support GatorBait: Booster $50 | `73a2eb99-ea3b-4b84-80cb-1ca9d2182c2f` | $50, one-time | PRIVATE | no | none |
| Support GatorBait: Founder $100 | `0f1f3c98-b346-4685-a068-fdde0975ec9f` | $100, one-time | PRIVATE | no | none |
| GatorBait VIP — Lifetime Comp | `9155fdbe-ffdb-4679-a353-d6de2c30b8ee` | $0 | PRIVATE | yes | none |
| Free Reader Access | `0e9d02d7-d165-420a-9d9e-e740dbe21388` | $0 | PRIVATE | yes | none |

- The site also has 13 archived plans, for example "GatorBait Annual," an older "GATORBAIT GOLD," "Mobile Subscriber" and "Hurricane Special!!!".
- GOLD's perk list also promises a "Private Telegram group." That is outside the boards; it is flagged here only because it is a live promise.

### 3.4 What `/groups` and the board addresses serve today

Rendered in headless Chrome, cache-busted.

- **`/groups` shows the stats stand-in.**
  - HTTP 200, title "Florida Gators Football Stats 2026 | GatorBait Media," h1 "Florida Gators stats."
  - Embed `756655cf` (rev 7) draws the stats over the hidden Wix Groups list. The scroll guard `cae47218` stops the Groups app from scrolling the page.
  - Brenden approved this on Nov. 8 (PR #538).
- **Every way in leads to the stats.**
  - `/message-board` is a 301 to `/groups` (redirect `8117f00b-5cd2-4710-aa98-8685d060e527`).
  - `/florida-football-stats` is a 301 to `/groups` (`a75975ec-7b96-478c-a5d8-6f242681c505`).
  - `/forums` goes to `/` (`8dff165a-78c6-48e1-8d85-80dbbecd71f6`); `/gatorgab` goes to `/` (`fd264f40-02df-4fe2-a226-3b2a10fd8765`).
  - 15 older redirects send retired group and post paths to `/`, and the site has 116 redirects in all.
- **The rooms themselves work.**
  - Every `/group/<slug>/discussion` address returns 200 with `robots: index` and a self-canonical.
  - Titles read like "Discussion - Gator Football | GatorBait Media | Florida Gator News."
- **Nothing points to the boards.**
  - The header's "Stats" item (`7fee4de6` rev 39) and the footer's (`f8b950c9` rev 35) both go to `/groups`.
  - The mobile menu's "Message Board" link in `fdc2127a` (rev 93) is hidden with `display:none`.
  - The homepage's "Message Board is being prepared" box in `622d8ece` (rev 74) is hidden.
  - Keep Reading (`59e31550` rev 11) shows a "Message Board" button under every article, and it goes to `/groups`, the stats.
  - Game Center `fdf0a3e3` is disabled, and its room links use the wrong pattern `/groups/<slug>`.
- **Defects on the board pages.**
  - **Wrong title band.** The page band says "FOOTBALL STATS" (verified on `/group/recruiting/discussion` at 1366 px; a visible `<p>` at 194 px). The cause is the label rule `/^\/groups?(\/|$)/ → "Football Stats"` in Light Theme `c66d5b7f` (rev 18), which also matches `/group/...`.
  - **Breadcrumb.** "Groups" links to the stats page.
  - **Phone viewport.** At 390 px the native route serves `width=320`. That is the known phone-sizing item, tracked separately in `fdc2127a`.
  - **Empty cover.** A blank blue block about 240 px tall opens every room.
  - **What works.** At 390 px the shell, the Join button and the tabs render cleanly, with no horizontal overflow.

---

## 4. Which Groups actions email or notify members

### 4.1 How the emails are sent

- Wix sends every Wix Groups email through one of **24 preinstalled automations**. Each uses the triggered-emails action, marked `transactional: true` and excluded from the email quota.
- 22 are **ACTIVE** and 2 are inactive.
- None has `readonly` or `disableStatusChange` set, so each can be switched with Brenden's yes.
- The group feed's automatic posts are a separate mechanism and are already off.

### 4.2 Member-facing automations

| Automation (ID) | Fires on | Who gets the email | What fires it |
|---|---|---|---|
| Inform members of new group description (`295ee17c-f42d-4fa1-8d66-979b7fe8ea5f`) | `group_updated` with `isDescriptionChanged` | every member of that room | Update Group with a changed `description` (API, dashboard or app). **This caused the Nov. 29 emails:** six description edits sent one email per room, and each room's only member was Brenden. |
| Inform members of new cover image (`442a4068-1439-4a9d-8049-7e640908e23e`) | `group_updated` with `isCoverChanged` | every member of that room | changing a cover (dashboard or app; the API can't upload covers) |
| Inform members of a new group post (`0670f59f-2ef0-44eb-80be-49943b906c51`) | `member_created_post` with type "post" | every member of that room except the author | any post, by staff or a fan (UI or app only; there is no posts API) |
| Inform members of a new group poll (`854d2128-860f-468b-a300-e86596bec62a`) | `member_created_post` with type "poll" | every member except the author | any poll |
| Inform members someone left a comment on a post (`02550bfb-a98d-4b73-8c89-ae81648f68df`) | `member_created_post_comment` | the post's followers only | comments |
| Inform members a new member was added to a group (`da6651ab-798d-45f0-a785-3286efff9e69`) | `new_members_joined` | existing members of that room | people joining |
| Inform members they were added to a group (`11640383-0e7d-4f3a-a81a-3f7bd448ce2c`) | `member_added_to_group` with `howJoined` "addedByAdmin" | the member added | an admin adding someone (Add Group Members API or UI) |
| Inform group admins a new member joined (`cdeb34a6-94dd-457d-a68b-c87084922607`) | `member_added_to_group` with `howJoined` "manually" | room admins (Brenden) | a member joining |
| Inform members they are now a group admin (`537ddb60-06ee-400d-a699-a671609bd9cb`) | `member_role_updated` | that member | Assign Role |
| Request to join approved (`bff43dd6-6bfe-44ae-bb59-16974e9f947a`) or declined (`68d09867-ca92-475f-9ed3-a9d29caeef85`) | `join_request_accepted` or `join_request_rejected` | the requester | approving or rejecting a join request, **including the automatic approve or reject that a privacy change causes** (see 4.3) |
| Send invite to a site member (`742091cd-f658-4e2a-ae44-8f98008282c0`) or to a contact (`fc5861e0-9b90-41f9-b8ad-f7ee81f5a7fc`) | invite | the invitee | invites; Add Group Members also sends an invite to members with private profiles |
| Removed when payment plan expired (`ab3b0738-7ebe-4a19-b5b4-042a8acb8ac6`) | `member_pp_expired` | the removed member, **even if unsubscribed** (`sendToUnsubscribed: true`) | plan expiry in a paid room |
| Update members on last week's group activity (`504de354-b25d-4199-9de6-817b4e3e5102`) | weekly digest | each member | sent only when there are at least 3 new posts and 1 popular post |
| Member mentioned someone (`a84ab907-1822-4e28-9414-23b236ff797d`) and Someone they follow created a post (`b8f39cfb-e1e2-4567-a10f-15ee25c6b081`) | | | already **INACTIVE** |

### 4.3 Owner-facing automations

All are active, and all email Brenden or the room admins:

- `1c75a559-586e-4d2d-8678-5b23c7b2d106`: a member (not the owner) created a group.
- `e8a4a7d6-f217-4af4-a95e-5a76dbb07e40`: a member asked to join a group.
- `2cf75295-80ad-4575-bb2f-943650f5ef31`: reminder to invite members.
- `cfdfde2e-994e-48bb-adb3-61e66ce9c471`: reminder to create a group.
- `b18d0de2-a8d5-4a6a-a067-dc498f4410df`: a member asked to create a group.
- Group-creation requests approved (`d5d80c7f-1b46-48e1-b64e-77fb36314ede`) and declined (`f33840ad-8b14-4691-a275-3461f17aa69e`).

### 4.4 API calls and their email effect

| Call | Email effect |
|---|---|
| Update Group: description | email to every member of the room (verified by the Nov. 29 incident) |
| Update Group: name, teaser, memberTitle, settings, privacyStatus | **No email from the description or cover automations: their conditions test only description and cover.** This is inference from the live conditions and has not been tested. Canary first (step 2). |
| Update Group: privacy PRIVATE to PUBLIC | Wix approves every pending join request, sending one "approved" email per requester (docs). |
| Update Group: privacy PRIVATE to SECRET | Wix rejects every pending join request, sending one "declined" email per requester (docs). Both private rooms show 0 pending today; re-check before any change. |
| Create Or Replace All Rules, membership questions, Remove Group Members | no automation is tied to them, so no email. Inference, consistent with the Sept. 30 rules writes. |
| Add Group Members | email to each added member, or an invite email to members with private profiles, plus the "new members joined" email to existing members |
| Assign Role | email to that member |
| Approve or Reject Join Group Requests | email to the requester |
| Create Group | email to the owner only when a non-owner creates it (the condition checks that). Not needed: no new group in this plan. |

### 4.5 Notifications that are not email

- Each member also gets website-bell and Spaces app notifications, set in that member's own Notification Settings: Posts, Comments, Reactions, Member Requests, Group Updates and New Members.
- "Group Updates" fires when an admin changes the group, so expect an in-app or push notice to the room's members on admin edits.
- No API controls these. Members can also turn off the emails under Account Settings > Settings > Social Groups.

### 4.6 How to avoid surprise email

1. **Best (Brenden's yes, decision 1).** Before any edit, set these six to INACTIVE:
   - `295ee17c` (description changed)
   - `442a4068` (cover changed)
   - `0670f59f` (new post)
   - `854d2128` (new poll)
   - `da6651ab` (new members joined)
   - `cdeb34a6` (an admin email per join)

   Keep the weekly digest, comment-follow, join approved and declined, invites, admin role and plan-expiry automations on. The digest becomes the one routine board email.
2. **If Brenden says no.**
   - Make every description edit while each room's only member is Brenden, and tell him first: four emails, all to him.
   - After that, freeze description and cover edits.
   - Do not open the rooms while the new-post email is on.
3. **Never bulk-add members by API.** Let fans join, and let paid plans grant access.
4. **Before any privacy change,** read the room's join requests and confirm 0 pending.
5. **Before every write,** re-read `membersCount`. If a room you are about to re-describe has more than one member and the description automation is still active, stop.

---

## 5. What fans expect: the big boards today

### 5.1 How the boards were read

Read Nov. 29, 2026:

- **On3 forum index** (which now hosts the Rivals team sites such as GatorsOnline, UGASports and HuskerOnline): rendered in Chrome.
- **GatorsOnline "Swamp Talk":** rendered.
- **247Sports:** "Alligator Alley" and 247's own "Message Boards 101" guide, fetched. 247's board index shows a CAPTCHA to automated browsers and was not forced.
- **VolNation and TigerDroppings:** rendered.
- **TideFans:** shows a "Verify You Are Human" check. Only its public header and latest-thread strip were readable.

### 5.2 Florida's paid competitors: one board each

| Site | Board | Free vs. premium | Size | Pinned at the top |
|---|---|---|---|---|
| GatorsOnline (On3/Rivals) | Swamp Talk, the only board | Reading is mostly open. Premium posts inside threads are locked to subscribers (observed Sept. 30; On3 thread pages could not be fetched today). | 59.7K threads, 1.5M messages | "Board Rules"; "Important reminder regarding info on this site"; a sponsor thread. Trackers run as ordinary threads: "Transfer portal tracker," "\*\*\*PORTAL KOMBAT\*\*\*," "Jadan Baugh Tracker." |
| Swamp247 (247Sports) | Alligator Alley, the only board | A free or VIP toggle on every topic and reply, shown as "VIP Topic." A reply in a VIP topic can't be made free. | Topic list runs 2,550 pages | Twitter Thread 3.0 (VIP, 4,268 posts); Florida's 2026 roster (VIP); 2028 Florida Offers (VIP); the 2026 ticket exchange (VIP); "Swamp247 Board Rules 2.0 — PLEASE READ" (locked, free); a "KYS" language warning (locked, free) |

### 5.3 How larger sites split their boards (On3/Rivals)

| Program | Rooms (threads / messages) |
|---|---|
| FSU, the clearest lineup | The Tribal Council, main (85.2K / 1.8M) · Club Level, premium "serious discussion" (863 / 38.9K) · Renegade Room (private) · Recruiting and Portal Board (11K / 214.9K) · Seminole Hoops Talk, "men's and women's basketball" (2.4K / 36.6K) · FSU Baseball Forum (3.4K / 100.6K) · Pro and General Sports (279 / 3.9K) · The Locker Room, off-topic (653 / 11.2K) · FSU Sports Message Board, "A free board" (207 / 34.2K) |
| Miami | War Room (60K / 783.7K) · Recruiting Storm Center (10.5K / 125.5K) · The Lounge, off-topic (15.5K / 224.4K) |
| Mississippi State | True Maroon, "premium message board" (26K / 1.2M) · SixPackSpeak, "free message board" |
| South Carolina | The Insiders Forum (106.5K / 2M) · Fighting Gamecocks Forum, "the free message board" (15.8K / 222.4K) · Women's Basketball (2.4K / 50.4K) |
| Oregon | Recruiting & Sports (36.3K / 1.4M) · Off Topic, "excluding politics and religion" (158 / 3.7K) |
| Texas | IT Members Only (107.7K / 6M) · OT: Trivial Pursuits (2.6K / 41.4K) · Politics and Current Events (17.9K / 827.9K) |
| Georgia (UGASports) | The Dawgvent (457.8K / 6.3M) · Vault (60.3K / 1M) · Hoops Dawgs (20.5K / 206.3K) · Dawg Trade, tickets (38.8K / 79.6K) · The Dawgchat (62.7K / 610.2K) · Kudzu Hill (7.9K / 45.9K) |

- **Most sites run few rooms.** Of 32 team sites in the index, 27 run one to three rooms and the median is two.
  - One room: Florida, LSU, Tennessee, Michigan, Nebraska, Notre Dame, Oregon State and Vanderbilt.
  - Six or more rooms: FSU (9), Georgia (6) and Oklahoma State (6).
- **Off-topic rooms are common.** 12 of the 32 have a clearly labeled one.
- **Politics rooms are rare.** Three have a separate one: Clemson, Oklahoma State and Texas.

### 5.4 Big independent forums

- **VolNation (Tennessee):** one room per sport, plus extras.

  | Room | Threads / messages |
  |---|---|
  | Football | 133.1K / 7.9M |
  | Recruiting | 19.7K / 4.8M |
  | Basketball | 17.8K / 1.6M |
  | Baseball | 6.7K / 858.5K |
  | Lady Vols | 9.3K / 735.4K |
  | Tickets | 19.1K / 54.9K |
  | Tailgating guide | 725 / 9.5K |
  | The Pub, off-topic | 18.8K / 1.2M |
  | Politics | 20.1K / 3.3M |

  It also runs pro-sports, gaming and humor rooms.
- **TigerDroppings (LSU):**
  - Tiger Rant (main), LSU Recruiting, O-T Lounge, Politics, More Sports, SEC Rant, Coaching Changes and Saints;
  - about a dozen lifestyle boards: Outdoor, Food/Drink, Tech, Travel, Music, Gaming and more.
- **TideFans (Alabama):**
  - a football forum with "Official PostGame Thread" game threads;
  - Gameday and Pick'em sections.

### 5.5 What the numbers say

1. **Florida's paid rivals keep one crowd in one room.** They sell premium per post or per topic, not per room. A separate premium room shows up only at the biggest sites (FSU Club Level).
2. **When boards split, they split the same way.** Main sport, then recruiting and portal, then basketball (men's and women's together at FSU and USC), then other sports or baseball, then off-topic. Nobody gives every minor sport its own room.
3. **Recruiting is the money lane in every model.** A dedicated recruiting room carries a large share of the main board's message volume:

   | Site | Recruiting room vs. main board |
   |---|---|
   | FSU | 12% |
   | Miami | 16% |
   | VolNation | 61% (243 messages per recruiting thread vs. 59 per football thread) |

   On 247, the recruiting staples (offers list, roster, X thread) are the VIP stickies.
4. **Off-topic is universal; politics is optional.** GatorBait bans politics and religion. Oregon's off-topic room bans both too.
5. **Conventions that drive engagement:**
   - a pinned rules post;
   - a pinned "don't repost premium info" reminder;
   - pinned trackers: offers, roster, commitments and portal;
   - one thread per game (preview, live, "Official PostGame Thread");
   - a ticket exchange thread;
   - staff posting in threads (247's "Expert Shield");
   - hot-topic heat, polls, and ranks or trophies;
   - free to read, with a free account needed to post.

---

## 6. Recommendation: six rooms

### 6.1 The rooms

| # | Room | Built from (ID) | Access | What lives there | Change needed | Email (if decision 1 is yes / if no) |
|---|---|---|---|---|---|---|
| 1 | **Gator Football** | `74041d23` (keep name and slug) | Free: PUBLIC, read open, free account to post | the main board; one pinned thread per game | new description (drop references to retired rooms); add the "One game, one thread" rule | none / 1 to Brenden |
| 2 | **Gator Hoops** | `75976f5e` (now "Hoops & Other Sports") | Free | men's and women's basketball; one pinned thread per game | rename (slug becomes gator-hoops, old slug forwards); new teaser and description; add the game-thread rule | none / 1 to Brenden |
| 3 | **Other Gator Sports** | `40bb6c39` (now "All Gator Sports," the "moved" placeholder) | Free | baseball, softball, gymnastics, track and field, swimming and diving, tennis, golf, soccer, volleyball, lacrosse; one thread per game, meet or tournament | rename (slug becomes other-gator-sports); new teaser and description; add an event-thread rule | none / 1 to Brenden |
| 4 | **The GatorBait Pub** | `73291075` | Free | the off-topic tailgate: tailgates, road trips, food, music; no politics, no religion | none (copy and rules already fit) | none / none |
| 5 | **Recruiting & Portal** | `7b8950ba` (now "Recruiting") | **Paid:** PRIVATE, visible, any paid plan | commitments, offers, visits, the transfer portal, staff intel, Signing Day threads | rename (slug becomes recruiting-portal) and new teaser; **keep the description, which already fits, so no description email**; paid gating at open (owner app) | none / none |
| 6 | **GatorBait VIP Lounge** | `a6400ba5` (now "GatorBait Gold VIP Lounge") | **Paid:** PRIVATE, visible, any paid plan | Buddy's Porch (questions for The Buddy Martin Show), the monthly AMA with Buddy Martin, staff game-day threads | rename (slug becomes gatorbait-vip-lounge); new teaser and description ("every paid plan," not "Gold only"); paid gating at open | none / 1 to Brenden |

Three groups get hidden with privacy SECRET. Nothing is deleted, and members and history stay:

- **Game Day Threads** (`1b1232f0`): game threads move into the sport rooms, the way Swamp Talk, Alligator Alley and TideFans run them.
- **The Insider Board** (`590d01c2`): it folds into the VIP Lounge. Do not move its two members by API, because that emails them.
- **GatorBait Media Group** (`13047ff1`): already SECRET.

### 6.2 Why this shape

- **It is both of Brenden's options at once.** The popular boards split by major sport, not by every sport. Thirteen single-sport rooms would open as thirteen empty rooms, and every room has one member today.
- **Basketball gets its own room.** It is the most common sport-specific room after football (FSU, Georgia, Indiana, Michigan State, Oklahoma State, USC, VolNation). FSU and USC each run one room for the men's and women's programs together.
- **Two paid rooms, matching the standing orders.**
  - Recruiting & Portal is the money lane, and GOLD already sells a "Recruiting hot board."
  - The VIP Lounge covers every paid plan and finally delivers the chat-room and AMA promises in section 3.3.
- **One rule a buyer can remember:** any paid GatorBait plan unlocks both paid rooms.
- **The 13 Cyber Weekend buyers would be the first in.** START-HERE recorded 10 GATOR49 purchases and 3 RENEW49 sign-ups on Nov. 28, so the paid rooms would open with a starter crowd.
- **Buddy leads.** The VIP Lounge's headline features are his, per the owner direction that Buddy Martin is the editorial lead.
- **No duplicates.** Board threads link to the one canonical `/post/` URL and never repost article text, which also keeps paid copy paid.

### 6.3 Which plans unlock the paid rooms (decision 3)

| | Plans |
|---|---|
| **Include** (9 paid plans) | ALL ACCESS ANNUAL, ALL ACCESS MONTHLY, MAGAZINE ANNUAL, MAGAZINE MONTHLY, GATORBAIT GOLD, All Access Annual Specialty Rate, and the three Support GatorBait tiers ($25, $50, $100) |
| **Include, but keep its checkout link private** | GatorBait VIP — Lifetime Comp: it costs $0 and can be bought by anyone holding its private link, but it is the comp plan for VIPs |
| **Exclude** | Free Reader Access ($0) |

- **Magazine plans.** "All paid plans" includes them. Magazine stays a separate product on the site; this only gives Magazine buyers the rooms.
- **Archived plans.** The picker may not list the 13 archived plans. Anyone still holding one would be locked out, so check the picker. Moving those holders is a plan or membership change and needs Brenden.

### 6.4 The Nov. 28 "site stays wide open" order

- The four free rooms fit it. Anyone can read them, and posting needs only the free account, as on every competitor.
- The two paid rooms are member-only access. That makes them an exception Brenden must approve (decision 2).

---

## 7. Platform decision: Wix Groups

| Need | Wix Groups | Wix Forum | Third-party (for example, the Discourse idea in `skills/gatorbait-community/SKILL.md`) |
|---|---|---|---|
| **Available** | Installed, nine groups, live | Discontinued March 1, 2026; data deleted; not installed | A new outside service with a recurring cost. The Nov. 29 order says no new third-party plugins, so it needs Brenden's money yes. |
| **Paid-plan gating** | Native: Private, Visible, "Only pricing plan holders." Expiry removal is automatic (it sends an email). The **API can't set it**: Update Group has no access-restriction field, so it is an owner-app or dashboard step. | n/a | Separate login and billing integration to build |
| **Moderation** | Room admins; delete posts and comments; remove members; rules; AI spam protection (on in all nine); private-room join control; membership questions; site-level member blocking. **No pre-approval of posts:** Wix lists it as an open feature request. No word filter. | n/a | Strong (trust levels, filters) |
| **Notifications** | 24 preinstalled automations plus per-member in-app and push settings. Tune them before launch (section 4). | n/a | Its own email system, a second sender to manage |
| **Phone** | Renders inside the GatorBait shell on mobile web (verified at 390 px); native in Spaces, where no custom code runs. The native route's `width=320` is tracked separately. | n/a | Separate app or web view; not in Spaces |
| **SEO** | Free rooms are indexable with self-canonicals; renamed slugs forward | n/a | Separate domain or subfolder work |
| **Fit with the custom shell** | Works with the existing embeds; needs the band-label fix and a room switcher (step 6) | n/a | A separate look to theme |
| **Limits** | No posts API, so no bot posting ("discuss this story" threads are made by hand). The API can't upload a cover. No live group chat (The Stands is not deployed). 200 KB per post. | | |

**Verdict: Wix Groups.** It is the only option that is installed, gates by plan natively, lives in Spaces and needs no new vendor. Its weak spots are no post pre-approval and email defaults that are too loud. Moderators and the email guard in step 1 handle both.

---

## 8. Build plan: exact documented calls

### 8.1 Ground rules

- Jarvis is the only writer, and every live write is claimed in #34 first.
- Re-read each object before writing it, and save the rollback before writing.
- Read back after every write.
- No site publish.
- No Groups write until decision 1 is answered.

### 8.2 Docs used

- Groups: [Query Groups](https://dev.wix.com/docs/api-reference/crm/community/groups/groups/query-groups) · [Update Group](https://dev.wix.com/docs/api-reference/crm/community/groups/groups/update-group) · [Create Group](https://dev.wix.com/docs/api-reference/crm/community/groups/groups/create-group) (not needed)
- Rules: [List Rules](https://dev.wix.com/docs/api-reference/crm/community/groups/rules/list-rules) · [Create Or Replace All Rules](https://dev.wix.com/docs/api-reference/crm/community/groups/rules/create-or-replace-all-rules)
- Members: [List Join Group Requests](https://dev.wix.com/docs/api-reference/crm/community/groups/member-management/join-requests/list-join-group-requests) · [Add Group Members](https://dev.wix.com/docs/api-reference/crm/community/groups/member-management/members/add-group-members) · [Remove Group Members](https://dev.wix.com/docs/api-reference/crm/community/groups/member-management/members/remove-group-members) · [Assign Role](https://dev.wix.com/docs/api-reference/crm/community/groups/member-management/roles/assign-role)
- Automations: [Query Automations](https://dev.wix.com/docs/api-reference/business-management/automations/automations/automations-v2/query-automations) · [Get Automation](https://dev.wix.com/docs/api-reference/business-management/automations/automations/automations-v2/get-automation) · [Update Automation](https://dev.wix.com/docs/api-reference/business-management/automations/automations/automations-v2/update-automation) · [Activation status recipe](https://dev.wix.com/docs/api-reference/business-management/automations/skills/automations-activation-status)
- Redirects: [Redirects recipe](https://dev.wix.com/docs/api-reference/business-management/seo/redirects/skills/manage-url-redirects-on-a-wix-site) · [List Redirects](https://dev.wix.com/docs/api-reference/business-management/seo/redirects/redirect-v1/list-redirects)
- Embeds: [List Custom Embeds](https://dev.wix.com/docs/api-reference/business-management/custom-embeds/list-custom-embeds)
- Pricing plans: [Query Plans](https://dev.wix.com/docs/api-reference/business-solutions/pricing-plans/plans-v3/query-plans)
- Help Center: [Managing Group Notifications](https://support.wix.com/en/article/wix-groups-managing-your-group-notifications) · [Managing Groups in the Wix App](https://support.wix.com/en/article/wix-groups-managing-groups-in-the-wix-app)

### Step 0. Read-only preflight (Jarvis; no email)

1. **Query Groups.** `POST https://www.wixapis.com/social-groups-proxy/groups/v2/groups/query`

   ```json
   { "query": { "paging": { "limit": 100 } }, "contentType": "PLAIN_TEXT" }
   ```

   Record `membersCount`, `privacyStatus`, `accessRestriction` and `settings` for all nine groups. Save name, teaser, description, settings and privacy for each room you will touch to `deploy/boards-20261129/rollback/`.
2. **Join requests.** For `a6400ba5` and `590d01c2`: `GET https://www.wixapis.com/social-groups-proxy/join/v2/groups/{groupId}/join-requests?limit=100`. Proceed only if none is pending.
3. **Groups automations.** `POST https://www.wixapis.com/automations-service/v2/automations/query`

   ```json
   { "query": { "filter": { "configuration.trigger.appId": { "$eq": "148c2287-c669-d849-d153-463c7486a694" } }, "cursorPaging": { "limit": 100 } } }
   ```

4. **Redirects.** `GET https://www.wixapis.com/seo-redirects-service/v1/redirects`
5. **Claim in #34.** Groups `74041d23`, `75976f5e`, `40bb6c39`, `73291075`, `7b8950ba`, `a6400ba5`, `1b1232f0`, `590d01c2`; the six automations; redirects `8117f00b` and `8dff165a`; and the embeds in step 6.

### Step 1. Email guard (Brenden's yes, decision 1)

Deactivate each of `295ee17c`, `442a4068`, `0670f59f`, `854d2128`, `da6651ab` and `cdeb34a6`. This follows the documented deactivate procedure; no Validate is needed to deactivate.

1. `GET https://www.wixapis.com/automations-service/v2/automations/{id}?fields=OVERRIDE_SCHEMA`. Stop if `settings.readonly` or `settings.disableStatusChange` is true. The live read shows both false on all 24.
2. `PATCH https://www.wixapis.com/automations-service/v2/automations/{id}` with `{"automation": <the object exactly as fetched, with only configuration.status set to "INACTIVE">}`. The object carries its current `revision`, `origin` and `settings`.
3. Take the **returned** id (the first update of a preinstalled automation can create an override with a new id), GET it, and confirm `INACTIVE`.

Rollback: the same PATCH with `"ACTIVE"`.

### Step 2. Hide the build set, then restructure (canary first)

One PATCH per room: `PATCH https://www.wixapis.com/social-groups-proxy/groups/v2/groups/{group.id}`. Privacy goes to SECRET in the same call, so nothing half-built is visible or joinable.

- **Merge behavior.** A partial `settings` object merges; the Sept. 30 canary kept `allowedToCreatePosts` and `allowedToCommentPosts`.
- **Slugs.** A rename changes the slug, and the old slug keeps forwarding.

**Canary on Gator Football first.** Read it back. Then search Brenden's inbox through the Gmail connector for a Wix Groups notification within 10 minutes. Continue only if the result matches the expectation in section 6.1.

**2a. Gator Football** (`74041d23-8785-41f7-8715-7f5562804685`)

```json
{
  "group": {
    "id": "74041d23-8785-41f7-8715-7f5562804685",
    "privacyStatus": "SECRET",
    "teaser": "The main board. Florida football every day: games, coaching, the depth chart and the week ahead. Free to read; sign in to post.",
    "description": "The main GatorBait board for Florida football: games, coaching, the depth chart and the week ahead. Every game gets one pinned game thread that opens in game week and closes after the GatorBait recap. Free to read; sign in with your free GatorBait account to post. Recruiting and the transfer portal live in Recruiting & Portal, open to every paid GatorBait plan. Basketball lives in Gator Hoops, the other Gator sports in Other Gator Sports, and everything else in The GatorBait Pub. No politics, no religion.",
    "settings": {
      "membersCanInvite": false,
      "allowedToInviteMembers": "OWNER_AND_ADMINS",
      "groupDetailsChangedPostEnabled": false,
      "welcomeMemberPostEnabled": false,
      "showMemberList": true,
      "aiSpamProtectionEnabled": true
    }
  },
  "contentType": "PLAIN_TEXT"
}
```

The invite settings stop member-to-member invite emails. The other settings are the live values, restated.

**2b. Gator Hoops** (`75976f5e-289c-493d-b7ab-ebc869b49e61`)

```json
{
  "group": {
    "id": "75976f5e-289c-493d-b7ab-ebc869b49e61",
    "privacyStatus": "SECRET",
    "name": "Gator Hoops",
    "memberTitle": "Gators",
    "teaser": "Florida basketball, men's and women's. One pinned thread per game.",
    "description": "Florida men's and women's basketball: games, rotations, the SEC race and March. Every game gets one pinned game thread. Basketball recruiting and the transfer portal go in Recruiting & Portal. Free to read; sign in with your free GatorBait account to post. No politics, no religion.",
    "settings": {
      "membersCanInvite": false,
      "allowedToInviteMembers": "OWNER_AND_ADMINS",
      "groupDetailsChangedPostEnabled": false,
      "welcomeMemberPostEnabled": false,
      "showMemberList": true,
      "aiSpamProtectionEnabled": true
    }
  },
  "contentType": "PLAIN_TEXT"
}
```

**2c. Other Gator Sports** (`40bb6c39-cf82-4b35-a7fc-6ae0124393b3`)

```json
{
  "group": {
    "id": "40bb6c39-cf82-4b35-a7fc-6ae0124393b3",
    "privacyStatus": "SECRET",
    "name": "Other Gator Sports",
    "memberTitle": "Gators",
    "teaser": "Baseball, softball, gymnastics and every other Gator sport. One thread per game or meet.",
    "description": "Florida baseball, softball, gymnastics, track and field, swimming and diving, tennis, golf, soccer, volleyball and lacrosse. One thread per game, meet or tournament keeps it easy to follow. Free to read; sign in with your free GatorBait account to post. No politics, no religion.",
    "settings": {
      "membersCanInvite": false,
      "allowedToInviteMembers": "OWNER_AND_ADMINS",
      "groupDetailsChangedPostEnabled": false,
      "welcomeMemberPostEnabled": false,
      "showMemberList": true,
      "aiSpamProtectionEnabled": true
    }
  },
  "contentType": "PLAIN_TEXT"
}
```

**2d. The GatorBait Pub** (`73291075-3751-42b5-b877-ec5ec9349045`). Hide only, plus the invite settings. No copy change.

```json
{
  "group": {
    "id": "73291075-3751-42b5-b877-ec5ec9349045",
    "privacyStatus": "SECRET",
    "settings": { "membersCanInvite": false, "allowedToInviteMembers": "OWNER_AND_ADMINS" }
  },
  "contentType": "PLAIN_TEXT"
}
```

**2e. Recruiting & Portal** (`7b8950ba-2fec-470a-a9c9-3aeaf85989bb`). Name and teaser only. **Do not send `description`.**

```json
{
  "group": {
    "id": "7b8950ba-2fec-470a-a9c9-3aeaf85989bb",
    "privacyStatus": "SECRET",
    "name": "Recruiting & Portal",
    "teaser": "Commitments, offers, visits and the transfer portal, with GatorBait staff intel. Open to every paid GatorBait plan.",
    "settings": { "membersCanInvite": false, "allowedToInviteMembers": "OWNER_AND_ADMINS" }
  },
  "contentType": "PLAIN_TEXT"
}
```

**2f. GatorBait VIP Lounge** (`a6400ba5-8553-44a6-b627-c8cb3377c171`). It goes from PRIVATE to SECRET, so confirm 0 pending requests first.

```json
{
  "group": {
    "id": "a6400ba5-8553-44a6-b627-c8cb3377c171",
    "privacyStatus": "SECRET",
    "name": "GatorBait VIP Lounge",
    "memberTitle": "VIPs",
    "teaser": "For every paid GatorBait plan: Buddy's Porch, the monthly AMA with Buddy Martin and game days with the staff.",
    "description": "The GatorBait VIP Lounge is open to every paid GatorBait plan. Each game week, Buddy's Porch collects your questions for Buddy Martin to take on The Buddy Martin Show. Buddy hosts a monthly AMA here, and GatorBait staff join the game-day threads. What's said in the Lounge stays in the Lounge. No politics, no religion."
  },
  "contentType": "PLAIN_TEXT"
}
```

**2g. Game Day Threads** (`1b1232f0-0dca-47ad-b500-cf12c9a3da41`) and **The Insider Board** (`590d01c2-5170-4fb8-8f26-2ec65e40b8ab`). These stay hidden after launch. The Insider Board goes from PRIVATE to SECRET, so confirm 0 pending requests first.

```json
{ "group": { "id": "<id>", "privacyStatus": "SECRET" }, "contentType": "PLAIN_TEXT" }
```

**Rollback.** PATCH the saved name, teaser, description, settings and privacy back. A rename back restores the old slug, and the forwarding slugs keep old links working.

### Step 3. Rules (no email expected)

Read with `GET https://www.wixapis.com/social-groups/v2/rules/{groupId}`. Write the **full** list with `PUT https://www.wixapis.com/social-groups/v2/rules/{groupId}`, body `{"rules":[{"title":"...","description":"..."}]}`. The PUT replaces every rule.

- **Gator Football and Gator Hoops:** copy the "One game, one thread" rule object from Game Day Threads (`1b1232f0`) and append it to each room's current list.
- **Other Gator Sports:** append

  ```json
  { "title": "One event, one thread", "description": "Every game, meet or tournament gets one thread. Post in it instead of starting another." }
  ```

- **Every other room:** the rules already fit. No write.

Rollback: PUT the saved list.

### Step 4. Pinned posts and cleanup (UI only; there is no posts API)

A staff admin does this in the Wix dashboard (Groups, then the room, then Posts, then Create Post, then pin it from the post menu) or in the Wix app.

- **Clean up first.** Delete each room's March 16 auto-welcome post, which names the old room. Deleting sends no email.
- **Pins, one to three per room:**

  | Room | Pinned posts |
  |---|---|
  | Gator Football | "Welcome and rules: read first"; "Don't repost paid content"; the current game thread once a game is set |
  | Gator Hoops | Welcome; the next game thread |
  | Other Gator Sports | Welcome; one thread per spring sport as seasons open |
  | The GatorBait Pub | Welcome, including the reason for no politics and no religion |
  | Recruiting & Portal | Welcome; the 2027 class tracker (link the `/recruiting` desk, don't repost it); the 2028 offers list; the Signing Day thread for Wed., Dec. 2; a portal tracker when the window opens |
  | GatorBait VIP Lounge | **Buddy writes or approves the welcome;** "Buddy's Porch: questions for this week's show"; the next AMA date |

- **Email.** A post emails every room member except the author (`0670f59f`). With step 1 done, it emails no one. Without step 1, posts made while the author is the room's only member also email no one.
- **Staff posting.** Staff other than Brenden need to be added to the room first: Add Group Members, `POST https://www.wixapis.com/social-groups-proxy/members/v2/groups/{groupId}/members` with `{"memberIds":[...]}`. Each added staffer gets one "you were added" email, or an invite if their profile is private.

### Step 5. Moderators (Brenden names them; each gets one email)

- **Assign Role.** `POST https://www.wixapis.com/social-groups-proxy/roles/v2/groups/{groupId}/roles/assign` with `{"memberIds":["<id>"],"role":{"value":"ADMIN"}}`.
- **Email.** Each new admin gets "you are now a group admin" (`537ddb60`). Staff only.
- **Proposal:** Brenden and Buddy on every room, plus one staffer for game windows. Section 9 has the ladder.

### Step 6. Shell, routing and links (Jarvis's lane; no email)

- Test at 320, 390, 430 and 1366 px before and after each change, and keep one writer per object.
- Embeds use the existing guarded in-place PATCH at the current revision, ESSENTIAL, under 15,000 characters, with the rollback HTML saved first.

| | Change | Object | Notes |
|---|---|---|---|
| 6a | Split the label rule: `/^\/groups(\/\|$)/` keeps "Football Stats" while the stand-in holds; `/^\/group\//` becomes "Message Board" | Light Theme `c66d5b7f` (rev 18, 14,824 characters) | about +40 characters |
| 6b | Point the "Message Board" button to `/message-board` | Keep Reading `59e31550` (rev 11) | |
| 6c | Un-hide the existing mobile-menu "Message Board" link and point it to `/message-board` | `fdc2127a` (rev 93, 14,991 characters) | about −18 characters net. **Same object as the pending phone-sizing proposal:** combine or sequence; one writer. |
| 6d | Repoint `/message-board` (`8117f00b`) to `/group/gator-football/discussion`; repoint `/forums` (`8dff165a`) the same way | Redirects | See the procedure below. |
| 6e | Add "Message Board" to desktop navigation and the footer | Header `7fee4de6` (rev 39, 14,684 characters, 316 to spare); footer `f8b950c9` | |
| 6f | Add a room switcher on `/group/*`: a strip under the band linking the six rooms, paid ones marked "Members." Optionally hide the empty cover block at phone widths. | a new small embed, or Site Pages `af792630` (rev 3, 10,906 characters) | Web only; Spaces shows the native Groups list. |
| 6g | If Game Center is ever re-enabled, change its `/groups/<slug>` links to `/group/<slug>/discussion` | Game Center `fdf0a3e3` (disabled) | |
| 6h | Re-show the homepage community box with "open now" copy and room links | Home Code `622d8ece` | Small and reversible; Jarvis's call under the Sept. 29 lock lift. A bigger new homepage section is a material change and needs Brenden's yes. |
| 6i | Add one "Talk about it" link to the VIP Lounge or the right room | Magazine loader `1dd74333` ("In this issue") | |

**6d redirect procedure.** There is no update method. The documented change flow:

1. Get Redirect: `GET https://www.wixapis.com/seo-redirects-service/v1/redirects/{id}`.
2. Delete Redirect: `DELETE https://www.wixapis.com/seo-redirects-service/v1/redirects/{id}`.
3. Create Redirect: `POST https://www.wixapis.com/seo-redirects-service/v1/create-redirect`

   ```json
   { "redirect": { "id": "8117f00b-5cd2-4710-aa98-8685d060e527", "from": "/message-board", "to": "/group/gator-football/discussion", "options": { "groupRedirect": false } } }
   ```

- **Collision check.** List Redirects first. No redirect starts at the new target today, so nothing is deleted as a side effect. Redirects replace rather than chain.
- **301 caching.** These are 301s and browsers cache them hard; re-test with a fresh query string.
- **Rollback:** recreate the old targets, `/groups` and `/`.

**Leave `/groups` as the stats stand-in for now.** The clean fix is Brenden's call and is not needed for launch:

1. Add a blank Wix page `florida-football-stats` and do a full site publish.
2. Remove `groups` from the stats embed's route guard.
3. Delete the redirect and the scroll guard.
4. Re-apply page SEO (Lesson 47).

After that, `/groups` returns to the native room list, sequenced as in CURRENT-STATE.

### Step 7. Open (Brenden's yes, decisions 2 to 4)

1. **Brenden, in the Wix app, for each paid room:** Manage, then Groups, then [Recruiting & Portal], then Edit. Set Privacy to Private, Visibility to Visible, then Only pricing plan holders, then Select Pricing Plans. Pick the decision-3 list and Save. Repeat for the GatorBait VIP Lounge.
   - The same setting is in the dashboard group settings.
   - There is no API for it.
   - This step makes the paid rooms visible, so do it at open time.
2. **Jarvis reads back:** Query Groups shows `privacyStatus: PRIVATE` and `accessRestriction.type: PAID_PLANS` on both paid rooms.
3. **Jarvis opens the four free rooms:** SECRET to PUBLIC, one call per room.

   ```json
   { "group": { "id": "<id>", "privacyStatus": "PUBLIC" }, "contentType": "PLAIN_TEXT" }
   ```

   SECRET rooms have no pending requests to auto-approve, so there are no approval emails.
4. **Jarvis ships 6a to 6f and the redirects.**
5. **Verify on the live site** at 320, 390, 430 and 1366 px:
   - rooms render in the shell;
   - the band says "Message Board";
   - the switcher links work;
   - a signed-out visitor sees the plan prompt on the paid rooms;
   - Brenden's paid account can join;
   - `/message-board` lands on Gator Football;
   - Gmail shows no Groups notification emails from the writes.
6. **Record** the receipt in #34 the same day, update CURRENT-STATE, and add a LESSONS line: "Editing a Wix Groups description emails every member of that room (automation `295ee17c`); feed auto-posts are a different switch."

### Step 8. Launch announcements (separate yeses)

- **Soft launch, no email (Jarvis):**
  - the navigation links (6c, 6e) and Keep Reading (6b);
  - the homepage box (6h) and the Magazine link (6i);
  - a "Talk it over in Recruiting & Portal (members)" line in new Recruiting Desk stories. In published stories, edit in place and keep `firstPublishedDate`, so no new alert goes out.
- **Any announcing email:** a standalone blog post fires automation `e4ff0da9`, which sends an email and a Spaces push to the full list. That needs Brenden's yes (decision 5). **Recommendation:** no standalone promo; announce inside the Signing Day coverage, so it is one email per real story.
- **Spaces (Brenden):** add the Groups screen to the member app in the Mobile App editor. It is owner-only with no API. Push for board activity follows each member's own settings.
- **Social:** one post through the claim registry (Jarvis's social lane).

---

## 9. Moderation and spam

- **Already set:**
  - AI spam protection on in all nine groups;
  - "No politics or religion" plus the core rules in every room;
  - "Do not contact recruits," "Protect minors" and "Link your source" in Recruiting & Portal.
- **Step 2 adds:** invites limited to owner and admins, which cuts invite emails and spam invites.
- **Sign-ups:**
  - email confirmation on every sign-up stays on (Brenden, Nov. 29);
  - the robot check stays off (Nov. 28 order);
  - Brenden switched membership to "Everyone" on Nov. 29. Jarvis is confirming that from real sign-ups. If members still queue as PENDING, fans can't post, so confirm before opening.
- **People:**
  - one named moderator on duty for every game window and show night;
  - staff post in the threads on their own stories, linking the `/post/` URL.
- **Ladder:**
  1. remove the post;
  2. warn;
  3. remove the member from the room (Remove Group Members, `DELETE https://www.wixapis.com/social-groups-proxy/members/v2/groups/{groupId}/members?memberIds=<id>`; no email);
  4. block from the site (the Members recipe, [Find and Manage Site Members](https://dev.wix.com/docs/api-reference/crm/members-contacts/members/skills/find-and-manage-site-members)).

  Doxxing, threats and contacting recruits go straight to removal.
- **No pre-approval.** Wix Groups can't hold posts for review, so moderation happens after posting. Staff watch game threads and the Signing Day thread live.
- **Kill test, agreed up front:**
  - Fewer than 30 member posts across the free rooms in the first three weeks: fold Other Gator Sports into Gator Hoops ("Hoops & Other Sports" again) and leave football, the Pub and the two paid rooms.
  - Hide, never delete.

## 10. Launch checklist

- [ ] Decisions 1 to 4 answered (section 11).
- [ ] Step 0 preflight saved (rollbacks, member counts, pending requests = 0).
- [ ] Step 1 automations INACTIVE, read back by the returned ids (or decision 1 is no and Brenden was told about the four emails).
- [ ] Step 2 canary on Gator Football passed, then the other rooms.
- [ ] Step 3 rules written and read back.
- [ ] Step 4: old welcome posts deleted; pinned welcome and rules posts in all six rooms; the VIP welcome from Buddy.
- [ ] Step 5 moderators assigned.
- [ ] Sign-ups confirmed as "Everyone" (no PENDING queue).
- [ ] Step 7: paid gating set in the app and read back as `PAID_PLANS`; free rooms PUBLIC.
- [ ] Step 6: band label, Keep Reading, mobile menu, header and footer links, room switcher, `/message-board` and `/forums` redirects; verified at 320, 390, 430 and 1366 px.
- [ ] Homepage box and Magazine link (6h, 6i).
- [ ] Spaces: Groups screen added in the Mobile App editor (Brenden).
- [ ] Signing Day thread pinned in Recruiting & Portal before 7 a.m. ET Wed., Dec. 2.
- [ ] #34 receipt, CURRENT-STATE and the LESSONS line.

---

## 11. Brenden's decisions

One recommendation each. Everything else is Jarvis's call.

1. **Turn off six Wix Groups email automations:** new post, new poll, new members joined, the admin email per join, description changed and cover changed. Keep the weekly digest.
   - Why: otherwise every post emails every member of the room, and every room edit emails everyone in it.
   - **Recommendation: yes.** Hard line: automations.
2. **Make Recruiting & Portal and the VIP Lounge paid rooms.** This is an exception to the Nov. 28 "no gating" order for these two rooms only; the four other rooms stay free to read. **Recommendation: yes.**
3. **Unlock both paid rooms with every paid plan:**
   - ALL ACCESS (annual, monthly and the $49 specialty rate);
   - MAGAZINE (annual and monthly);
   - GOLD;
   - the $25, $50 and $100 support tiers;
   - the Lifetime Comp (keep its checkout link private).

   Free Reader Access is not included. **Recommendation: yes.** Hard line: memberships.
4. **Open the boards** (going public, with the `/message-board` redirect and navigation links) on Tue., Dec. 1, ahead of Signing Day. **Recommendation: yes,** once 1 to 3 are done and QA passes. Otherwise open the week after Signing Day.
5. **Any email announcing the boards,** whether a standalone post or a campaign plus Spaces push. **Recommendation: no.** Announce inside the Signing Day coverage and through site links.
6. **Only if decision 1 is no:** accept four "group description was updated" emails to your own inbox during the restructure. You are the only member of those rooms. **Recommendation: yes.**
7. **Later, not needed for launch:** the clean `/groups` fix, which takes a blank Editor page and a full site publish. **Recommendation: after the bowl game.**

**Brenden-only tasks** (not yes or no):

- the paid-gating taps in the Wix app at open, about five minutes;
- the Spaces Groups screen;
- naming the room moderators;
- Buddy's VIP welcome and AMA date (Buddy).

---

## 12. Not verified

- **Name, teaser, settings and privacy edits.** That they send no email is inferred from the live automation conditions, not tested. The step 2 canary plus a Gmail check settles it.
- **API-added members.** Whether Add Group Members counts as "addedByAdmin" (and so emails) is assumed yes. Do not bulk-add.
- **"Joined manually."** What `howJoined: manually` covers for the admin email is unconfirmed.
- **Archived plans.** Whether the 13 archived plans appear in the group's plan picker, and whether any member still holds one, was not read (no subscriber data).
- **Joining a paid room.** The exact experience for a plan holder (automatic or a Join tap) and the visitor prompt: test with Brenden's paid account at step 7.
- **Existing members after gating.** Whether The Insider Board's and the VIP Lounge's current members keep access is unread. Both are staff or test accounts today.
- **Weekly digest and plan-expiry emails.** Wording and sender were not reviewed.
- **Phone viewport.** Board pages under the `width=320` native viewport are the separate phone-sizing item and are not certified here.
- **On3 premium posts.** The labeling was observed Sept. 30. On3 thread pages blocked automated fetches today.
- **247Sports.** The full board index is behind a CAPTCHA. Its structure here comes from 247's own fetchable pages.
- **TideFans.** Its board list is behind a bot check.
- **Rivals on On3.** That the Rivals team boards now run on On3 rests on the Sept. 30 observation that `florida.forums.rivals.com` resolved to On3's Swamp Talk.

## 13. Sources

**Live reads (Nov. 29, 2026):**

- Wix: Query Groups, List Rules, List Membership Questions, List Join Group Requests, Query Automations, Get Automation, Query Plans (v3), List Redirects, List Custom Embeds, and GetSiteContext (installed apps).
- Public renders of `www.gatorbaitmedia.com`:
  - `/groups`, `/message-board`;
  - eight `/group/<slug>/discussion` rooms;
  - four pre-rename slugs;
  - board pages at 390 and 1366 px.

**Wix docs:**

- [Groups introduction](https://dev.wix.com/docs/api-reference/crm/community/groups/introduction)
- [Group object](https://dev.wix.com/docs/api-reference/crm/community/groups/groups/group-object)
- [Update Group](https://dev.wix.com/docs/api-reference/crm/community/groups/groups/update-group)
- [Join requests](https://dev.wix.com/docs/api-reference/crm/community/groups/member-management/join-requests/introduction)
- [Forum API introduction (deprecation notice)](https://dev.wix.com/docs/api-reference/business-solutions/forum/introduction)
- [Managing Group Notifications](https://support.wix.com/en/article/wix-groups-managing-your-group-notifications)
- [Managing Groups in the Wix App](https://support.wix.com/en/article/wix-groups-managing-groups-in-the-wix-app)
- [Creating a New Group](https://support.wix.com/en/article/wix-groups-creating-a-new-group)
- [Subscription-based posts](https://support.wix.com/en/article/wix-groups-creating-subscription-based-posts)
- [Post approval feature request](https://support.wix.com/en/article/wix-groups-request-adding-a-moderation-tool-for-posts-approval)
- [Groups feed](https://support.wix.com/en/article/wix-groups-about-the-groups-feed)
- [Pricing Plans: connecting content](https://support.wix.com/en/article/pricing-plans-connecting-a-plan-to-content-and-services)
- [Redirects recipe](https://dev.wix.com/docs/api-reference/business-management/seo/redirects/skills/manage-url-redirects-on-a-wix-site)
- [Automations activation status](https://dev.wix.com/docs/api-reference/business-management/automations/skills/automations-activation-status)

**Boards:**

- [On3 board index](https://www.on3.com/boards/)
- [GatorsOnline Swamp Talk](https://www.on3.com/boards/forums/swamp-talk.56/)
- [Swamp247 Alligator Alley](https://247sports.com/college/florida/board/florida-gators-message-board-forum-14/)
- [247Sports Message Boards 101](https://247sports.com/college/pittsburgh/board/59427/contents/247sports-message-boards-101-246297467/)
- [VolNation forums](https://www.volnation.com/forum/)
- [TigerDroppings](https://www.tigerdroppings.com/)
- [TideFans forums](https://www.tidefans.com/forums/)

**Repo and log:**

- `docs/START-HERE.md`
- `skills/master-control/references/CURRENT-STATE.md`
- `deploy/boards/PLAN.md` and `deploy/boards/updates.json` (Sept. 30; parts superseded here)
- `skills/gatorbait-community/SKILL.md` (its Discourse direction is superseded by the Nov. 29 no-new-plugins order)
- Issue #34 comments 5916039220, 5916082361, 7243189844, 7249450065, 7249493125, 7249904900, 7258280067, 7259207739
