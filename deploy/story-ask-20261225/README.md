# Story-end ask (Dec. 25, 2026)

One card at the end of every story instead of three stacked boxes. Brenden approved it: "Yes, put it live on every story page."

| Live object | Before | Now | Fingerprint |
| --- | --- | --- | --- |
| `cc2c3c55-1035-487f-bf15-cf09895731b8` Story end ask v1 | did not exist | rev 2 (Dec. 26), 12,533 characters, HEAD, ESSENTIAL | 1628866207 |
| `ded7c5e3-73d2-42ce-a03a-1afe6d969093` Holiday sale band | rev 9 | rev 10, 12,473 characters | 2188107039 |

`embed.html` is the live code of the new embed. The band has one change, in `post()`: the condition now starts `if(window.__GBM_ASK__||!live()||`, so its story-page sale box stands down when the card is present. Homepage and Magazine bands are unchanged.

## What readers see

- New reader: free email card. After sign-up: "You're on the list" plus the $49 offer.
- Known reader (signed in, already joined, or arriving from our email): the $49 a year card. It switches to general All Access wording on Jan. 1, 2027, ET.
- Locked story: the paywall stays the main ask. The free-email card under it says it does not unlock the story, and "Sign in" opens the paywall's own sign-in box. Added in rev 2 after a signed-out member used the email form five times. Rev 1 (2681786413) is the first commit on this branch.
- The sale bar steps aside while the card is on screen.

GA event: `story_ask`, with `outcome` = `shown_*`, `submitted`, `failed` or `offer_click`.

## Sign-up facts

- Form `6babfee8-147f-428a-9e14-6b72f6225835` is single confirmation: readers are added right away, with no confirm email.
- A test sent from the cloud container is filed as spam with reason `IP_BLOCKLISTED`. That is the container's address, not the form. `check-for-spam` on the same values returns `spam: false`. Do not judge sign-up health from a container test.

## Rollback

Disable embed `cc2c3c55`. The band and the old sign-up box return by themselves.
