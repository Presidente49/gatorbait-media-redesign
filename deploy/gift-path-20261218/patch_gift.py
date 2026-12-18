#!/usr/bin/env python3
"""Swap the Gift Membership product card in the Magazine bundle for the MEMBER49 gift path (Dec. 18, 2026).
Usage: patch_gift.py IN.js OUT.js   (also works on sports-live/magazine-basketball.js and its issue JSON)."""
import sys
OLD = ('"gift":{"kicker":"Gift membership","title":"Give a Year of GatorBait, $49",'
       '"text":"A year of All Access for the Gators fan on your list.","cta":"Give a year",'
       '"url":"/product-page/give-a-year-of-gatorbait-gift-membership"}')
NEW = ('"gift":{"kicker":"Gift All Access","title":"Gift a Gator fan All Access, $49",'
       '"text":"Sign up with your gift person\'s email, then use MEMBER49 at checkout. They get All Access at $49 a year, live the same day.",'
       '"cta":"How to gift it","url":"/post/give-gator-fan-all-access-49-gift-how-to"}')
src = open(sys.argv[1], encoding='utf-8').read()
n = src.count(OLD)
if n != 1:
    sys.exit('expected exactly 1 gift card block, found %d' % n)
open(sys.argv[2], 'w', encoding='utf-8').write(src.replace(OLD, NEW))
print('patched 1 block')
