# SEO routine for every story

Owner directive, Nov. 29, 2026 (item 4): focus keyword in title, slug, first paragraph and meta; internal links to recruiting, stats and the Magazine; confirm the post appears in the sitemap. It runs on every story before it is called done, and its output goes in the story's after-action (`docs/LEARNING-LOOP.md`).

## 1. Pick one focus keyword

The phrase a Florida fan would type: team plus opponent plus the subject ("Florida Florida State halftime", "Florida basketball Miami"), or the player's full name for a player story. One phrase per story. Set it as the post's SEO focus keyword in Wix when the post is created.

## 2. Place it

- **Title (SEO title):** the keyword near the front. The headline keeps its GatorBait personality (writer skill, Step 4); if the wordplay pushes the keyword out, put the keyword in the SEO title and keep the headline. The browser title runs about 60 characters before ` | GatorBait`; longer titles get cut in search results.
- **Slug:** the keyword in lowercase words with hyphens, no dates or stop-word padding (`florida-won-both-halves-at-florida-state`). Set it before the first publish; a slug change after publish needs an SEO redirect from the old address (LESSONS 116).
- **First paragraph:** the keyword's words in the first sentence or two, in natural order. The lede still leads with the result.
- **Meta description (excerpt / SEO description):** 120 to 160 characters, the keyword once, a concrete fact, no ellipsis.

## 3. Internal links

At least one link in the body to each that fits the story, on meaningful words, not "click here":

- **Recruiting:** the recruiting page once it exists (`/recruiting` does not yet, Nov. 29); until then, our most recent recruiting post. Recruiting stories follow `RECRUITING-DESK.md`.
- **Stats:** `/florida-football-stats` (it redirects to the stats page at `/groups`; that is intended).
- **Magazine:** `/magazine`.
- One or two earlier GatorBait stories on the same subject, by their canonical URL.

Never link Gator Country. Link outside sources (ESPN, FloridaGators.com) where the number came from.

## 4. Structured data and cover

Wix emits `BlogPosting` and `NewsArticle` JSON-LD for each post. It needs the cover attached with its media id, size and alt text, or `og:image` and the article image are empty (LESSONS 108, 129).

## 5. Check the live post

After publishing, and again in the after-action:

```sh
python3 automation/after_action.py <slug> [--keyword "focus keyword"]
```

It fetches the public page and `/sitemap.xml` (read-only) and prints the title, word count, whether the keyword is in the first paragraph, the meta description length, the JSON-LD types, the internal links (recruiting, stats, Magazine) and whether the post is in the blog sitemap. Without `--keyword` it uses the slug's content words.

- Fix any `NO` or `CHECK` with an in-place edit of the post (`UPDATE_PUBLISH`, LESSONS 118); an edit fires no new-post email.
- A post missing from the sitemap right after publish can be Wix's lag (LESSONS 81). Re-run after about an hour before calling it a defect.
- The script proves what the public page serves. It does not prove search ranking, indexing or Google News inclusion.
