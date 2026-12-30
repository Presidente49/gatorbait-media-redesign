# Design index, Dec. 29, 2026

One current version of each design. Start from it and improve it; do not start over. Checked against main at `11cc37ea`, saved branches, issue #34 and the public pages at 390 px. "Live" means a file or receipt says so, or it was seen on the site. Git dates here are not reliable, so dates come from folder names and notes.

**Old means do not start from it. Old never means delete or move:** the live site still loads files from some of these folders.

| Item | Use this one | Status and source | Older | Best next change |
|---|---|---|---|---|
| Story email | `deploy/story-alert-magazine-card-20261203` (Dec. 3) | Live (its README; members still get it, `docs/NOW.md`). New design awaits Brenden's verdict. | 5 | Keep one orange button. Turn the Store and Subscribe buttons into small links. |
| Welcome email | `newsletter/2026-10-10-welcome-form-signups.mjml` (Oct. 10) | Unknown. `docs/NOW.md`: waiting on the approved story email. | 1 | Replace the old Homecoming issue with a welcome that never goes out of date. |
| Sign-up page (/join) | `deploy/join-funnel-20261129` (Nov. 29) | Live: seen Dec. 29. Its README still says not deployed. | 3 | Put a real photo of Buddy Martin beside the promise. It is all text now. |
| Magazine email | `newsletter/2026-11-02-postgame-magazine-v2.mjml` (Nov. 2) | Unknown. | 15 | Cut it to the cover, one lead story and one button. |
| Magazine cover | `deploy/postgame-cover-20261102` (Nov. 2) | Supplied by Brenden (its README). Best model for the next cover. Live now: the Dec. 24 Christmas cover, saved only on a branch. | 7 | Copy its method: one full photo and flat words. Drop the thick 3D edges used on the Dec. 23 and 24 covers. |
| Magazine pages | `deploy/magazine-20261223` (Dec. 23) | Live layout (`deploy/width-speed-20261223`), now holding the Christmas issue. Bowl issue built, not live. | 23 | Make the story titles flat. They carry a hard blue shadow. |
| Homepage | `deploy/home-speed-20261223` (Dec. 23) | Live (`deploy/width-speed-20261223`). Base: `home-light-redesign-20261031`. | 18 | Use one story-row style. The top is clean on cream; Latest stories switches to heavy blue boxes. |
| Latest news page | `deploy/all-news-compact-20261201` (Dec. 1) | Live on every news list except GatorBait News (`deploy/news-front-page-20261218`). | 3 | Keep the topic and the "Just in" tag on one line. |
| Story page | `deploy/story-front-20261122` (Nov. 22) | Live: its layout seen Dec. 29. | 6 | Set titles in sentence case and a little larger. They are all capitals, against the Dec. 29 rule. |
| Footer | `deploy/footer-v16-20261223` (Dec. 23) | Live, revision 49 (issue #34, Dec. 23). Being redesigned. | 2 | Shorten it. It fills about a screen and a half on a phone. |
| Sale bar | `deploy/holiday-sale-bar-20261210` (Dec. 10) | Live (issue #34), but the saved file is old: it says HOLIDAY49, the live bar says MEMBER49. Being redesigned. | 1 | Make it one slim, calm line. Save the live copy first. |
| Sale cards | `deploy/gift-path-20261218` (Dec. 18) | Closest saved copy. Brenden approved the live home card (issue #34, Dec. 22); its own file was not found. | 3 | Use the home card's look everywhere. The Magazine band takes about 200 px above the cover. |
| Show cover | `deploy/show-art/tbms-20261203-lsu-sec-statement.jpg` (Dec. 3) | Supplied by Brenden, used that night (its README). | 3 | Cut to four words and add a real photo of the guest. |
| Story cover | `deploy/covers/buddy-road-south-20261224` (Dec. 24) | Chosen for Buddy's Dec. 24 story (issue #34). On branch `claude/buddy-road-south-cover-20261224` only. | 10 | Save it to main. Next time let the words sit in the crowd, not on a blue fade. |
| Link preview card | `deploy/home-share-card-20261205` (Dec. 5) | Live (its README). | 2 | Fill the frame with the photo and make the metal lettering flat. |
| Social post | `deploy/act-explainer-20261222` (Dec. 22) | Used in the published story (its README). | 4 | Cut the words by half. Make the photo clear instead of blue. |
| Game graphic | `deploy/gameday-live-20261031` (Oct. 31) | Unknown if posted. | 4 | Put a real photo behind the score, as the Oct. 10 program did. |
| Spaces app | `marketing/spaces/app-buttons-20261230` (Dec. 30) | **Awaiting his yes.** Seven centered buttons on real photos. Older sets rejected Dec. 29 and earlier Dec. 30. | 0 | Add Shop Gear when a product photo exists; swap the Magazine cover each issue. |
| Merch | `deploy/revenue-journey-20261015/merch` (Oct. 15) | Review only, not for sale (its page). Merch is on hold (CURRENT-STATE, line 49). | 0 | Lead with the classic script on one shirt, not a page of words. |
| Print Magazine | `print-stage/gatorbait-magazine-texas-postgame-2026-10-18-print-v3.pdf` (Oct. 18) | Unknown. | 4 | Cut the cover from six side lines to three. |

## Do these first

1. **Story page titles:** sentence case. It touches every story.
2. **Homepage:** one story-row style from top to bottom.
3. **Magazine:** flat titles and flat cover words, starting with the bowl issue.

## Not settled

- Not on main: the live Christmas Magazine, the story-end card (`claude/story-ask-20261225`) and the best story cover.
- Saved code is behind the live site for the sale bar and home sale card.
- The Dec. 5 house look (metal letters with thick blue sides) is still written in `docs/START-HERE.md`; the Dec. 29 rules replace it.

## Old versions, by item

In `deploy/` unless another path comes first.

- **Story email:** story-email-template-20261121, newsroom-stack-email-20261019, confirmed-signup-email-footer-20261019, blog-email-renewals-20261019; `newsletter/templates/` gatorbait-gazette-alert-v1.mjml
- **Welcome email:** `docs/` DRIP-TRIAL-SEQUENCE-DRAFT-2026-11-02.md
- **Sign-up page (/join):** capture-2026, magazine-subscribe-20261103, signin-prompt-20261121
- **Magazine email:** `newsletter/` 2026-11-02-postgame-magazine.mjml, 2026-10-31-postgame-georgia.mjml, 2026-10-31-florida-georgia-gameday-magazine.mjml, 2026-10-30-florida-georgia-magazine.mjml, 2026-10-18-postgame-texas.mjml, 2026-10-18-magazine-cover-email.mjml, 2026-10-17-game-day-texas.mjml, 2026-10-11-postgame-sc-magazine.mjml, 2026-10-10-gameday-program.mjml, 2026-10-09-friday-pregame-magazine.mjml, 2026-09-25-ole-miss-magazine.mjml, 2026-09-23-buddy-four-story.mjml, 2026-09-18-florida-auburn-magazine.mjml; `newsletter/templates/` gatorbait-magazine-colorlib-v1.mjml; email-mag-cover-20261018
- **Magazine cover:** `assets/creative/` magazine-20261223; `assets/magazine/` duke-pregame-20261201; signing-day-magazine-20261202, mag-cover-swap-20261018, postgame-cover-20261018; `deploy/swamp-night-20261017/` cover; `assets/covers/` magazine-2026-10-09-rebound-at-the-swamp.jpg
- **Magazine pages:** magazine-latest-20261205, duke-pregame-magazine-20261201, magazine-light-20261102, postgame-georgia-20261031, mag-phone-pdf-20261019, mag-desktop-scale-20261018, mag-live-20261018, mag-live-20261018b, mag-live-20261018d, mag-live-20261018e, magazine-cover-open-20261005, magazine-urban; `deploy/magazine-2026/` friday-pregame, postgame-fsu, postgame-missouri, postgame-sc, postgame-texas, postgame-texas-web, postgame-vanderbilt, pregame-fsu, pregame-kentucky, pregame-texas, pregame-vanderbilt
- **Homepage:** home-light-redesign-20261031, home-magazine-restyle-20261206, homepage-rows-20261205, home-breaking-bar-20261203, home-recruiting-band-20261129, front-page-package-20261028, homepage-story-rhythm-20261021, homepage-freshness-20261019, homepage-mobile-style-20261019, color-blue-20261018, swamp-night-20261017, homepage-byline-20261005, homepage-compact-dates-20261005, homepage-magazine-card-20261005, homepage-rotation-20261004, homepage-show-archive-20261004, mobile-photo-stories-20261004, front-page-2026
- **Latest news page:** news-front-page-20261218, newspaper-20261103, latest-feed-20261018
- **Story page:** post-header-flash-20261102, story-kit-fix-20261027, funnel-repair-20261014, story-nav-2026, post-template; `deploy/broadcast-2026/` story
- **Footer:** navigation-v2-20261223, shell-2026
- **Sale bar:** `deploy/pricing-2026/` cyber-weekend
- **Sale cards:** plans-holiday-notice-20261212, paywall-card-20261218, subscribe-renewal-20261218
- **Show cover:** ap-art-buddy-20261210, yt-art-20261204; `tools/` thumbnails
- **Story cover:** `deploy/covers/` brantley-retirement-centered-20261222.jpg, brantley-retirement-gold-20261222.jpg, brantley-retirement-editorial-20261222.jpg, brantley-retirement-clean-20261222.jpg, brantley-retirement-wildcat-20261222.jpg, brantley-retirement-v2-20261222.jpg, brantley-retirement-20261222.jpg, out; `deploy/ap-art-20261206/` exports, roundup
- **Link preview card:** category-cards-20261205; `deploy/dept-ideas/` share
- **Social post:** sec-recap-card-20261205, rankings-20261108; `deploy/franz-baylor-20261019/` social; `deploy/dept-ideas/` social
- **Game graphic:** `sports-live/gameday/` final-2026-10-10.jpg, halftime-2026-10-10.jpg, program-cover-2026-10-10.jpg; `deploy/dept-ideas/` design
- **Print Magazine:** `print-stage/` gatorbait-magazine-texas-postgame-2026-10-18-print-v2.pdf, gatorbait-magazine-texas-postgame-2026-10-18-phone-v1.pdf, gatorbait-magazine-georgia-postgame-2026-10-31-phone-v1.pdf; `sports-live/gameday/` gatorbait-gameday-2026-10-10.pdf

Left out: speed, data and repair folders that hold no separate design, plus early previews (`flagship/`, `gazette-preview/`, `newsroom-preview/`, `broadcast-preview/`).
