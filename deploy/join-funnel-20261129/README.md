# Join Funnel (built Nov. 29, 2026; not deployed)

Brenden, Nov. 29: he saw a Heyflow ad on Facebook that opens one clean screen (a bold headline, three numbered benefits, a "Create your profile" card with an email field and one big button) and wants the same for GatorBait's Facebook and Instagram ad traffic. This is that screen. Nothing on Wix was created or changed to build it.

- `embed.html`: the whole embed (14,583 characters, ASCII only, limit 15,000). Barlow only; navy `#08143A`, orange `#FA4616`, white card.
- `qa.mjs`: Playwright check. It loads the real site and adds the embed inside the test browser only (route interception at `</body>`, the same place as BODY_END). Every non-GET request is answered locally, Facebook is blocked and `fbq` is a stub, so nothing is ever submitted or tracked.
- `qa/`: screenshots and `qa-final.json` from the final run.
- Learning file (hypothesis, metric, day-7 pass/fail, next A/B tests, design rounds): [`docs/learning/join-funnel.md`](../../docs/learning/join-funnel.md).

It does not touch `sports-live/homepage.js`, Home Code `622d8ece`, the game-day band `96ef5a04` or `aadfc60d`.

## What it does

- Runs only when the URL has a `join` parameter (`/?join=fb`, `/?join`, any page) or the path is `/join`. Otherwise it returns on its first line and adds nothing.
- Covers the screen with a fixed overlay (`#gbm-join`, z-index 2147483000) and locks page scroll underneath. No site chrome shows. The page under it is not changed, so closing it shows the normal homepage with no reload.
- Close (the X, or Escape) removes `join` from the URL and keeps `utm_*`, `fbclid` and `gclid`. On `/` it uses `history.replaceState` (no reload); on any other path, including `/join`, it goes to `/` with those parameters.
- On success it shows "You're in.", asks the reader to tap the confirmation link, and offers "Go to the Recruiting Desk" (`/recruiting?src=join`, the live 301 to the Recruiting section).
- On success it fires `fbq('track', 'Lead', {content_name: 'GatorBait free email', content_category: 'join-fb'})`, only if `fbq` is a function. It also dispatches a `gbm:join` DOM event and a `gbm_join` dataLayer push (when a dataLayer exists) for `shown`, `submitted` and `failed`.
- It sets `localStorage['gbm-capture-pending']`, the key the live signup block (capture-2026.2) reads, so the site's other signup prompts stay quiet for that reader.
- It is not a `role="dialog"`/`aria-modal` node on purpose. The live brand script (`gbm-official-brand-script-v1`) adds its own close button (z-index 2147483647) to any such node whose text says "subscribe", and auto-closes it when `sessionStorage.gbmNewsletterClosed` is set. QA round 1 caught this: that button sat over the funnel's X. The overlay is `role="region"` with `aria-labelledby`, keeps focus inside itself, and closes on Escape.

## How submission works (same path as the live signup block)

Captured on Nov. 29 from live `/magazine` (the `gbc-home-e-top` block) with Playwright. Every non-GET request was answered inside the test browser, so nothing reached Wix. The live block is `capture-candidate.js` from `deploy/capture-experience-20261026/` at commit `c83906f` (branch `codex/capture-experience-20261026`, not on `main`), version `capture-2026.2`. The design notes are in `deploy/capture-2026/README.md`.

1. `POST https://www.wixapis.com/oauth2/token` with `{"clientId":"1565816d-bbbc-45c1-b82a-31f10d3e2c71","grantType":"anonymous"}`: an anonymous visitor token from the site's headless OAuth client (a public client ID, no secret). Cached in `sessionStorage['gbm-capture-token']`, shared with the live block.
2. `POST https://www.wixapis.com/form-submission-service/v4/submissions` with that token, `{"submission":{"formId":"6babfee8-147f-428a-9e14-6b72f6225835","submissions":{"email_gatorbait":"<email>","subscribe_gatorbait":true,"signup_source":"join-fb"}}}`. Form `6babfee8` is "GatorBait Email List".
3. If Wix rejects `signup_source` (`UNKNOWN_VALUE_ERROR`, status under 500), it resends once without it, exactly like the live block.
4. Wix creates or updates the contact. The form's consent field is mapped to the email subscription with **double confirmation**, so the contact is PENDING until the reader clicks Wix's confirmation email, then SUBSCRIBED. The form's user automation (`fea566c1`) adds the list's audience labels. No new backend, form or automation.

`signup_source` is `join-` plus the `join` value (letters, digits and hyphens, up to 16): `/?join=fb` gives `join-fb`, `/join` gives `join-direct`.

Consent: the live block uses an unchecked checkbox. The funnel uses one field and a consent line under the button ("By tapping Get GatorBait free, you agree to receive GatorBait Media email updates about the Florida Gators. We'll send a link to confirm. Unsubscribe anytime." plus the privacy link), as Brenden's Heyflow brief asks. The double opt-in confirmation still applies. If Brenden or Jarvis wants the checkbox here too, it is a small change.

The same honeypot field and the same email and spam checks as the live block run before any request.

## QA (final run, Nov. 29, live site with the embed injected)

`CHROME=/usr/bin/google-chrome PLAYWRIGHT=/opt/node22/lib/node_modules/playwright node deploy/join-funnel-20261129/qa.mjs deploy/join-funnel-20261129/qa final` passed with 0 failures.

| Width (viewport) | Overflow (page / overlay / elements) | Fonts rendered | Barlow weights loaded | X / email / button height | Button on first screen |
|---|---|---|---|---|---|
| 320 (320x568) | 0 / 0 / 0 | Barlow | 400-800 | 44 / 52 / 56 | yes (bottom 451) |
| 390 (390x844) | 0 / 0 / 0 | Barlow | 400-800 | 44 / 52 / 56 | yes (bottom 580) |
| 430 (430x844) | 0 / 0 / 0 | Barlow | 400-800 | 44 / 52 / 56 | yes (bottom 559) |
| 1366 (1366x900) | 0 / 0 / 0 | Barlow | 400-800 | 44 / 52 / 56 | yes (bottom 528) |

- Success state at every width: "You're in.", Recruiting Desk button 52 px tall, no overflow. On phones the card does not move when the success state replaces the form (same top before and after).
- Submit path (mocked): an invalid email sends nothing and shows "Enter a valid email address."; a valid email sends one token request and one submission with exactly the formId and values above; one `Lead` call; the pending key is set.
- Form without the `signup_source` field (mocked 400 `UNKNOWN_VALUE_ERROR`): one resend without it, then success.
- Server error (mocked 500): "That didn't go through. Try again in a minute.", the button is back, no `Lead`.
- No `fbq` on the page: success with no script error.
- Close (X) at 390: overlay gone, scroll unlocked, URL `/?utm_source=facebook&utm_medium=paid_social&utm_campaign=join_test`. Escape at 1366: same.
- Routes: no overlay on `/`, `/magazine` or `/?utm_source=...` without `join`. `/join?utm_...` (today a 404 page; the redirect does not exist yet) shows the funnel, and its X goes to `/?utm_...`.
- Page errors seen: `ReferenceError: wixTagManager is not defined` twice per load, from the site's tag manager because the test blocks its POSTs and Facebook. None came from the funnel.
- The Wix cookie banner stays on top of the funnel, as it should; it covers the trust line on short phones until the reader answers it.
- Limits: Chromium device emulation, not a physical iPhone. The real submission was never exercised, by design; the first real signup after deploy is the end-to-end proof (see Verify).

## Deploy steps (for Jarvis; none done)

1. Merge the PR.
2. Read the current custom embeds first, all pages of the list (`?paging.limit=100`, follow the cursor; the site has about 100). Confirm no other embed is named "GBM - Join Funnel" and that `622d8ece`, `96ef5a04` and `aadfc60d` are untouched.
3. Create one custom embed from `embed.html`, verbatim:
   - name: `GBM - Join Funnel v1`
   - position: **BODY_END**
   - category: **ESSENTIAL** (first-party layout; Lesson 33: never copy a category from an API example)
   - `loadOnce`: **false**
   - pages: all pages (the script checks the URL itself and does nothing without `join`)
   - enabled: true
4. Add the redirect `/join` -> `/?join=fb` (301). Wix keeps the incoming query string on redirects (the `src` parameter survives the `/recruiting` 301 today), so `/join?utm_source=...` should land on `/?join=fb&utm_source=...`; check it in step 6.
5. Publish only if Wix requires it for custom embeds or redirects on this site, and read the response. Remember Lesson 47: a site publish rolls back API-set page SEO; re-apply it if a publish happens.
6. Verify:
   - `curl -s https://www.gatorbaitmedia.com/ | grep -c __GBM_JOIN__` prints 1 or more.
   - `curl -sI "https://www.gatorbaitmedia.com/join?utm_source=facebook" | grep -i location` shows `/?join=fb` with the UTM kept.
   - `LIVE=1 CHROME=/usr/bin/google-chrome PLAYWRIGHT=/opt/node22/lib/node_modules/playwright node deploy/join-funnel-20261129/qa.mjs /tmp/join-live live` passes (served embed, still no real submission).
   - Open `https://www.gatorbaitmedia.com/join` once on a real phone; close it and confirm the normal homepage.
   - First real signup: confirm a contact appears with source `WIX_FORMS`, subscription PENDING, then SUBSCRIBED after the confirmation click, with the audience labels. Use one owner-approved address; do not create test contacts without approval.
   - In Meta Events Manager, confirm `Lead` arrives from that signup.
7. Record the embed id, revision and redirect in issue #34.
8. Point ads at `https://www.gatorbaitmedia.com/join?utm_source=facebook&utm_medium=paid_social&utm_campaign=<name>` (or `instagram`).

## Rollback (kill switch)

Disable the embed `GBM - Join Funnel v1` (set `enabled: false`), then publish if needed. The funnel is the only thing it adds, so every page returns to exactly what it is today; `/join` then lands on the normal homepage via the redirect. Remove the redirect only if ads no longer point at `/join`. Do not edit any other embed to roll this back.
