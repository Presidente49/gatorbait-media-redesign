# Sign in opens the login box (Nov. 21, 2026)

Owner direction: Brenden delegated the decision after the site-ops audit found the Sign in links landing on a Wix "403 Forbidden" page.

## What was wrong

Every on-site Sign in link (desktop header "SIGN IN", phone menu "SIGN IN / ACCOUNT") points at `/account/my-account`. For a logged-out visitor that is a full page load, and Wix answers a members-only page with its 403 error page and no login prompt. "Try for free" on `/pricing-plans` was not affected; it reaches checkout.

## The fix

Custom embed **"GBM - Sign in opens the login box v1"**, id `4ac7e692-f068-4cdc-811d-79718251bb7a`, revision 1, position HEAD, `loadOnce: false`, category ESSENTIAL, 1,245 characters. Source: [`embed.html`](embed.html).

- One capture-phase click listener on the document. It acts only on same-origin links whose path is `/account/my-account`, and only when the hidden native Wix login bar reads "Log In" (the visitor is logged out).
- It calls Wix's own `window.wixEmbedsAPI.promptLogin({mode:'login'})`, which opens the standard Wix login box (email, password, Forgot Password, Google, Facebook, Sign up), stops the full page load and closes the phone menu.
- Logged-in members are untouched: the link goes to their account page as before. If `wixEmbedsAPI.promptLogin` is missing, the link behaves as before.
- No change to the Members Area, redirects, automations, pricing plans or any other embed. No site publish.

## Checks

Live site, nothing injected, Chromium at 1366 and 390 px: desktop header on `/`, phone menu on `/`, phone menu on a story page. In each, the handler is present, the login box opens, and its email field is the top element (desktop and phone home). Closing the box (Escape) returns the reader to the page they were on. Wix logs one "ViewTransition" abort while the box opens over a pending route change; it is Wix's own and harmless.

Not exercised: a real login (no member credentials in the session), a physical phone or Safari, and the behavior for an already logged-in member.

## Version 2, same night: the typed addresses

`/signin`, `/login`, `/sign-in` and `/my-account` were redirects to `/account/my-account`, so a logged-out visitor who typed one still got the 403 page (custom embeds do not run on it).

- The four redirects now go to `/?signin=1`.
- The embed (revision 2, 1,806 characters, name "GBM - Sign in opens the login box v2") gained an on-load step: on `?signin=1` it waits for Wix's login bar and `wixEmbedsAPI`, removes the flag from the address bar, then opens the login box for a logged-out visitor or sends a logged-in member to `/account/my-account`.

Checked live at 390 and 1366 px: each of the four addresses answers 301 to `/?signin=1`, the page loads with status 200, the address bar ends at `/` and the Wix login box (Email, Password, Forgot Password, Google, Facebook) is open.

Still not covered: a logged-out visitor who types `/account/my-account` itself. That is the real members page, and a redirect on it would lock members out. Not exercised: a real login and the logged-in branch.

## Rollback

Disable embed `4ac7e692` (`enabled: false`) and point the four redirects back at `/account/my-account` (create-redirect with `forceReplace: true`). To keep the click fix and drop only version 2, restore the version 1 HTML from this folder's Git history.

## Revision 4, Dec. 25, 2026: "use the email you signed up with"

Brenden asked for one line at the bottom of the sign-in box. The embed now also adds: "Make sure you sign in with the email you used to sign up. It may not be your Apple ID email."

- Shows only in log-in mode (heading id starts with `loginHeadline_`), under the Google and Facebook buttons; removed when the reader switches to Sign Up.
- Runs on focus inside the box and briefly after a click. No page-wide observer.
- Live HTML is 2,928 characters. The original script is unchanged from revision 3.
- Checked on a local copy of the box built with Wix's own styles at 320, 390, 430 and 1366 px. Not checked on a physical phone.
- Sign-in methods turned on for the site, read from Wix the same day: Google, Facebook and password. Apple is not on.

Rollback: remove `gbm-signin-tip-css` and `gbm-signin-tip-js` from the embed.

## Dec. 25, 2026, later: signed-in label and account note (rev 5)

A paying member was signed in but thought sign-in had failed: menus said "Sign in" for everyone, and that link opened Wix's account form with empty "Plan Name" and "Active" boxes.

- Signed-in members now see "Account" in the menus. `/account/my-account` opens with a "You're signed in" note that links to the latest stories and the Magazine.
- Logged-out readers see no change.
- Tested on a local page copy at 320, 390, 430 and 1366: signed in, signed in late, signed out. Not tested in a real member session.
- Rev 5, 5,387 characters, hash 1580298814. Rollback: remove `gbm-signedin-css` and `gbm-signedin-js`.
