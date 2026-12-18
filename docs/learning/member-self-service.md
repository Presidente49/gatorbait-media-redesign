# Member self-service loop: My Subscriptions page (opened Dec. 17, 2026)

**Why it opened.** Brenden, Dec. 17: a member followed the desk's steps for the $49 renewal, opened My Account, then My Subscriptions, and found the plan section "all blank boxes", so he could not read back his plan name. "Fix this." Two days earlier another member could not open the cancel option on the same page and said he would call his card company to stop payment. The live footer's "Cancel my subscription" link goes to this page.

**Hypothesis.** The page fails for a large share of members, not one. Wix lists a known issue, "Pricing Plans Subscriptions Fail to Load for Some Users" (Known Issue, Investigating, last updated Nov. 11, 2026), and its only workaround is to delete and reinstall the Pricing Plans app. 499 of the site's 614 active subscriptions (81%, read Dec. 17) are older orders made before Pricing Plans moved to Wix eCommerce (`onEcom` false), like the first member's. Not confirmed: nobody on the desk can open the page as a member, and it is private to signed-out visitors (phone: login popup; one desktop load: 403).

**Metric.** Member emails per week that say the page is blank, will not open or will not let them cancel (Gmail search, counts only). Also card disputes on plan charges (Wix dashboard, not read yet; Brenden's call to share).

**Pass/fail.** Pass: 14 days with no such email, or Wix confirms a fix and a member with an older order sees their plan. Fail: a second week with new reports, or any card dispute that traces to a failed cancel.

**Guardrails.** Do not delete and reinstall Pricing Plans: 614 active subscriptions and live billing sit on it, and Wix does not say what the reinstall keeps. Do not change a plan, a price, a coupon or an order to work around the page. Cancels are done by Brenden's say, from our side, on a member's written request.

**Change one thing (in order).**
1. Desks stop asking members to read their plan on My Subscriptions. The desk looks the member up by email in Wix (Members, then Orders), reads the plan name, amount and next payment date from there, and tells the member. Done Dec. 17 (rule on #34).
2. Find the account first. A member can hold several logins and the plan sits on one (the Dec. 16 case: four logins, the plan under an Apple private-relay login, and the desk had sent them to an AOL login that holds nothing). Tell the member which login holds the plan.
3. Footer link: "Cancel my subscription" should say how to cancel without the page ("Email us and we cancel it the same day") until Wix fixes it. Needs Brenden's yes; `@Codex` owns the footer (PR #781 points "Manage subscription" at the same page).
4. Wix support ticket with a member example (ask the member for a screenshot and the browser).
5. If Wix says the page settings are ours: check the page's Display and Design tabs in the Editor (Mac session).

## Log

- Dec. 17, 10:30 a.m. ET: Brenden's report. Read-only checks: the member's login is approved and active; he holds one order, active and paid, $99 a year, next payment Mar. 13, 2027, bought Mar. 13, 2022 as "GATORBAIT ANNUAL" on the plan now named ALL ACCESS ANNUAL (public, buyable, members may cancel); the plan record has its name, description, perks and terms, so nothing is missing in the data. The desk had already written to him at 10:16 and 10:20 a.m. with his plan from our side.
- Dec. 17: counts of active subscriptions by order type, from the Orders list (13 pages of 50): 614 active; 115 on eCommerce, 499 older. By plan: ALL ACCESS ANNUAL 351 (98 on eCommerce; 253 older, of which 237 online and 16 recorded by hand); GATORBAIT ANNUAL 132, all older (99 recorded by hand, 33 online); the rest are monthly and Magazine plans.
- Dec. 17: the cancelled-by-email cases check out in Wix: the Dec. 15 member is gone from the member list; the Dec. 16 monthly plan is cancelled and the annual plan is active to Nov. 4, 2027. A second, hand-recorded annual order under another login was also cancelled at 9:53 a.m. ET (its payment status read unpaid).
