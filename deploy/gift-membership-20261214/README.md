# Gift Membership add-to-cart fix (Dec. 14, 2026)

Product `adfc8f2e-1722-4f25-a787-5dd794bb5fe4`, "Give a Year of GatorBait (Gift Membership)", $49 (compare at $99), type DIGITAL, SKU GIFT-ALLACCESS-1YR.

Symptom (Muse, Dec. 14): Add to Cart says added, cart opens empty. A book from the same store works.

Cause: the DIGITAL variant had no `digitalProperties.digitalFile`. Wix reads such a product back healthy and silently refuses it at add-to-cart.

Fix: uploaded a private PDF (`GatorBait-Gift-Membership.pdf`, source `gift.html`) to the media manager (file `d3cfa5_5e852c62a42d42e9966df14c521b54e6.pdf`) and attached it to the variant. Price, SKU, stock and both text boxes unchanged (product revision 1 to 4; the required box was briefly optional during testing and restored).

Server-side proof: a throwaway cart with the same catalog reference the storefront uses (variant id plus `customTextFields` keyed by the long box title) returns one line, $49.00. Before the file was attached the same call returned zero lines.

Not proven from this box: a real browser click-through (the site returns a 500 to this container's headless browser). A signed-out test by Muse or Brenden is the last check.

Open: gift code fulfillment is manual (the product page promises a code within one business day). Needs an owner.

Rollback: PATCH the variant without `digitalProperties` (the product returns to its broken state).
