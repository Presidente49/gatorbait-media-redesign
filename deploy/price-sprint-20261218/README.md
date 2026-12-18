# Price sprint, Dec. 18, 2026

Brenden's yes (Dec. 18): MEMBER49 to Jan. 15, 2027; All Access Annual at $49 on the plan through Dec. 31, back to $99 Jan. 1.

## Done: MEMBER49 expiry
Coupon `3f65e824-50f8-4a0b-8794-53c7de50470b`. PATCH `https://www.wixapis.com/stores/v2/coupons/{id}`, fieldMask `expirationTime`.
- Before: `expirationTime` 1798779599000 (Dec. 31, 2026 11:59:59 p.m. ET). After: 1800075599000 (Jan. 15, 2027 11:59:59 p.m. ET).
- Unchanged: usageLimit 500, limitPerCustomer 1, $50 off (MoneyOff), appliesToSubscriptions true, scope plan `ae41ee7a`, active, 12 used.
- Rollback: same PATCH with `"expirationTime":"1798779599000"`.

## Not done: plan price change (stopped)
Plan `ae41ee7a-c4c2-4bc0-bb73-df1c242ec14a` rev 14, flatRate 99, one variant, promotion text "$99 per year. Renews until canceled.", hundreds of active subscribers.
- Documented Update Plan (PATCH /pricing-plans/v3/plans/{id}) states nothing about existing subscribers. The new-vs-all choice (`cascade` NEW_SUBSCRIPTIONS / ALL_SUBSCRIPTIONS) exists only on a ChangePrice request that has no documented public endpoint. The Wix help article says the dashboard offers that choice and that "all subscriptions" overrides other prices. Not safe to guess on live subscribers.
- Documented alternative: `pricingVariants[].priceOverrides` (FIXED_PRICE "$49", applied at purchase, every billing cycle of the new subscription). Not applied: untested stacking with MEMBER49 ($49 minus $50), plan card would likely still show $99.
- Needs Brenden: do it in the dashboard (Pricing Plans, All Access Annual, Plan pricing, Change Price, "New subscriptions only", $49), then reverse Jan. 1 the same way. Or approve the override route with a price-preview test first.
