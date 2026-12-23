# Navigation v2, footer v15 and shared buttons (Dec. 22, 2026)

Owner direction: "New buttons and gradients" and "The category menu sucks too. The menu suck and the footer. It's just old looking."

| Piece | Live embed | Source | Rollback |
|---|---|---|---|
| Phone header, phone menu, category strip, desktop header | `efdd45eb` GBM - Navigation v2 | `nav.css`, `nav.js` → `nav.html` | Disable the embed. The old menus return untouched. |
| Footer | `f8b950c9` r48 | `foot.css`, `foot.js` → `foot.html` | Restore the v14 block (r47). The writer promo code after it is unchanged. |
| Shared button style | `9c457b7a` r5, `<style id="gbm-btn-v1">` | `btn.css` | Remove that style block. |
| Story sale card button | `ded7c5e3` r9 | shadow-root `a.gs-btn` rule | Restore the flat #FA4616 rule. |
| Skip link | `0e55ea65` r6, `7fee4de6` r44 | see #34 | Remove `.gbm-skip` from 7fee4de6 first, then the CSS. |
| Reduced motion | `29d559b0` r17, `74c4487f` r19 | see #34 | Remove the added media rule and matchMedia check. |

Build: `python3 -I build.py` in this folder. Each block must stay at or under 15,000 characters.

Notes for the next change
- Older theme embeds set `-webkit-text-fill-color`, so new text needs it reset or it disappears.
- Wix gives `#pageBackground_*` a 980 px minimum width. On phones that made pages slide sideways; `nav.css` clears it.
- A story's own category is in `ul[aria-label="Post categories"]`, not the first category link on the page.
