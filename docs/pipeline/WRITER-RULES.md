# Writer rules for Technify articles

Accumulates one rule per editor miss. Seeded from misses already caught in production:

1. No em dashes, no non-ASCII characters, straight quotes only. (Caught in own-text scans.)
2. Where a source page does not state a detail, write "not stated" in the cell or sentence. Never fill it from general knowledge. (Caught in the VPN and password manager comparisons.)
3. Open every source page on the day you write and put that date in the intro and in How we checked. Stale prices and plan terms are the most common factual error.
4. A vendor's claim about itself ("zero logs", "audited") is written as the vendor's statement, never as our verification.
5. Verdicts and picks use only facts that already appear in the sections above them.
6. Every article ships with 3-5 internal links to live slugs from the keyword map, and each link target is verified to exist before the draft is submitted.
7. One h1 only (the page title). Section headings are h2. Images carry alt text.
8. No affiliate links until AdSense approval. No links to Technify Inc or any employer property.
9. Never invent first-person experience. Hypotheticals are labelled exactly: Example scenario (illustrative, not a real case).
10. Hero image is a REAL, freely licensed photo (Ramy, Dec 6, 2026), see items 17-20. An original SVG credited "Illustration by Technify" is allowed only for diagrams and scorecards inside the body, or when no suitable licensed photo exists (say so in the hand-off). Image files are committed separately before the draft is marked READY.
11. Skills-based standard (Ramy, Dec 5, 2026, applies to every article, ours and Muse's). Follow docs/pipeline/REFERENCE-ARTICLE.md. Directly under the intro and under every content h2, open with a self-contained answer block of 40 to 60 words that makes sense if quoted alone.
12. The intro answers the question in its first two sentences, names who is answering ("the short answer from Technify, by Ramy Radad"), and carries the date the sources were opened.
13. FAQ questions are h3 headings written the way a reader asks them, with a plain answer under each. Do not paste JSON-LD into the body: the template emits Article and FAQ schema.
14. Tables have a header and a separator row, plain-text cells, and "not stated" where a source is silent. Every row gets facts, not facts for only some.
15. Where sources disagree, say so in the article and use the primary source. Quote exact words only when verbatim; otherwise paraphrase and attribute.
16. "How we checked" lists what was opened and what was NOT verified. Sources are a numbered list of URLs opened that day. Never write an update date a page does not show.
17. Real photos only from sources whose license allows free commercial reuse: Unsplash, Pexels, Pixabay (their own license pages), Wikimedia Commons (CC0, CC BY, CC BY-SA, public domain only; no NC or ND), and official press kits that state reuse is allowed. Open the license page on the day, record the exact license name and URL. No image from Google Images, stock sites we have no license for, social posts, news sites, or another site's article.
18. Every photo gets: a credit line under it ("Photo: <photographer or author>, <source site>, <license>") with a link to the original page; descriptive alt text of what is in the picture (not keyword stuffing, 8-20 words); a file saved in public/images/articles/<slug>-hero.jpg (1200x630 crop, under 200 KB, JPEG or WebP) plus any inline photos as <slug>-1.jpg, and so on. If the repo upload is unavailable, use the licensed source's own CDN image URL (sized 1200x630) as heroImage and say so in the hand-off. CC BY and CC BY-SA require the author name, license name and link; keep them in the credit line.
19. The photo must be honest: it shows the topic generally (a laptop, a router, a keyboard, a data center) and the caption never implies it is the exact product, breach, person or incident unless the source shows exactly that. No photos of identifiable real people unless the source is an official press kit for that person or company and the article is about them. No logos or trademarks used as decoration, no altered or AI-generated photos presented as real. Limit to 1 hero plus at most 2 inline photos.
20. Hand-off must list for each image: source page URL, license name and URL, author, download date, alt text, and the file path. The editor rejects any draft where one of these is missing.
21. Body word count is 1,500 to 1,800 words. Count the body before you submit, excluding frontmatter and JSON-LD. Never submit a draft over 1,800 words. If it is over, cut before you submit. (Dec 6, 2026: all 5 backlog drafts were 2,369 to 3,305 words and had to be revised.)
22. The expansion paragraph after an answer block must add only new facts. Never repeat the answer block's facts in the paragraph that follows it. One piece of information appears once. (Dec 6, 2026: all 5 backlog drafts repeated their answer blocks in the expansion paragraphs.)
23. Paraphrase source wording in your own words, or quote it exactly in straight quotes with attribution. Do not copy a source sentence with only small word swaps. That is still copying. (Dec 6, 2026: all 5 backlog drafts had sentences copied near-verbatim from their sources.)
24. Photos show objects only: racks, switches, routers, laptops, keyboards, drives. No identifiable people in any photo. This tightens rule 19: the press-kit exception for people no longer applies. (Dec 6, 2026: site team edit on the 3 shipped articles.)
25. Every cited claim must trace to a page the writer opened that day. Never cite a page you did not open. If a fetch fails, retry another way (browser, text fetch, search) and say in "How we checked" what you tried and what worked. (Dec 6, 2026: PR #17 cited Tailscale pages as 403 and two sites that were not opened. Tailscale pages do open.)
26. No claim you cannot find in an opened source. If the opened sources do not say it, do not write it, or say "not stated". (Dec 6, 2026: PR #18 "new network segment" was changed to "restore on a clean network"; PR #17 "no port forwarding" was removed.)
27. Meta description is under 160 characters. Count it before you submit.
28. When a vendor price page shows an old check date, say so in the article. Do not present an old price check as current.
29. Keep rule 9: the label "Example scenario (illustrative, not a real case)" is never dropped or reworded, even when a section is cut short. It stays as the first line of any hypothetical scenario section.
