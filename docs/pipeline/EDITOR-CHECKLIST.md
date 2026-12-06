# Editor checklist for Technify articles (the editor rules)

The editor reviews against this list and annotates. The editor never rewrites and is never the writer. Every rejection also becomes one new line in WRITER-RULES.md so the same miss never ships twice.

## Voice and originality
1. Matches VOICE.md: byline, no invented experience, illustrative scenarios labelled, straight quotes, no em dashes, no non-ASCII, no banned vocabulary.
2. Passes the own-text scan: every sentence is written for Technify, not paraphrased from a source or another site.

## Sourcing
3. Every factual claim traces to a page in the Sources list, and that page was opened on the day of writing (date is in the intro and in How we checked).
4. Source-silent details say "not stated". No guessed numbers, dates, prices, or terms.
5. Vendor claims are attributed to the vendor, not stated as our finding.
6. No claims about named people or companies without a cited source. No gossip.

## Structure
7. Intro answers the question first and carries the check date.
8. Comparison table present when items are compared; verdict uses only facts already shown; FAQ present; How we checked lists what was not verified; 3-5 internal links to live Technify articles.

## SEO
9. Slug is lowercase-hyphenated, contains the target keyword, and is not already taken (check the keyword map).
10. Title and meta description fit the keyword map entry; no keyword stuffing; no duplicate title or near-duplicate topic of a live article (cannibalization check).
11. Category is one of the five indexable hubs unless agreed otherwise; tags link nowhere new.
12. Body uses one h1 (the page title) and h2 sections only; images carry alt text; hero is a real licensed photo with credit line, license and alt text (items 27-30).
13. No affiliate links before AdSense approval. No links to Technify Inc or any employer property.
14. Internal links point to live slugs only (verify each one exists).

## AEO (answer-engine readiness, from the OpenAEO method)
17. Title and at least one h2 use buyer language, the words a buyer types, not only category words.
18. Intro answers the question in the first two sentences and says who is answering (Technify, by Ramy Radad) where it reads naturally, so an AI citation can attach a name.
19. Tables hold plain-text facts readable without JavaScript; verdicts give facts for every item, never facts only for some.
20. Article JSON-LD valid; datePublished and dateModified real; no stale prices or plan terms (the same-day source rule).
21. Mobile check before release and after deploy: open the page at 390px width, scroll the whole article. Every table must sit inside the column and scroll sideways with a visible scrollbar or shadow; no text or image may push the page wider than the screen. Check any new tool or checklist page the same way. Record the check in READY. (Added Dec 5 after the VPN table overflowed on phones.)

## Policy
15. AdSense-safe: original, sourced, credited, no fake engagement, no link schemes, no pay-per-post.
16. Title and slug are frozen after publish unless data justifies a change (20+ impressions and CTR under 2%, then a 90-day quiet period).

## Skills-based standard (Ramy, Dec 5, 2026; applies to every article, ours and Muse's; reference: docs/pipeline/REFERENCE-ARTICLE.md)
22. A 40-60 word self-contained answer block sits under the intro and under each content h2.
23. FAQ questions are h3 headings with plain answers. No JSON-LD pasted into the body (the template emits Article and FAQ schema).
24. Dated freshness line in the intro (sources opened on a stated date) and a "How we checked" section that lists what was NOT verified.
25. Every source is opened the day of writing and listed with its URL. No update date is written that the page does not show. Source conflicts are stated and resolved to the primary source.
26. Every quote is verbatim or clearly paraphrased with attribution. Counts and lists (steps, signers, versions) are checked against the source text before publish.

## Real images (Ramy, Dec 6, 2026; applies to every article, ours and Muse's)
27. The hero is a real photo from a freely licensed source (Unsplash, Pexels, Pixabay, Wikimedia Commons with CC0/CC BY/CC BY-SA/public domain, or a press kit that allows reuse). Open the source page and confirm the license yourself.
28. Credit line under the photo names the author, source and license with a link to the original page. Alt text describes the picture in 8-20 plain words.
29. The photo is honest: generic topic image, caption does not claim it is the product, breach or person unless the source shows that. No unlicensed, scraped, AI-generated-as-real, or logo-as-decoration images. At most 1 hero plus 2 inline photos.
30. Image file is committed in public/images/articles/, 1200x630 hero, under 200 KB, and the live page shows the image and the credit line (check at 390px and desktop).
