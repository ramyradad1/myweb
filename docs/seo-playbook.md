# Technify SEO playbook

Owner: Ramy Radad. Site: https://technify.space. Last updated: 2026-11-30.
Rule zero: Google-policy-clean growth only. No spam, bought links, link schemes, scraped or spun content, fake stats or comments, and no publishing under our name on third-party platforms to borrow their ranking.

## Every article
- Original, useful, written for readers. Sources named. Images licensed and credited.
- Starts with a short answer (2-3 sentences), clear headings, an FAQ section with 2+ real questions (FAQPage schema is generated from the FAQ section), a "Sources and further reading" section with links we opened and confirmed.
- Written meta description (aim for 110-160 characters). Internal links to 2-3 related guides.
- Where Ramy has real sysadmin experience, add one original, true data point or example. Never invent numbers.
- Topic chosen from a named source (Search Console queries, Google Trends, vendor news, community questions). Write a new how-to, never a rewrite of the source.
- After publishing: confirm the URL returns 200 and is public, push it through IndexNow, request indexing in Search Console the next day within the daily limit.

## Weekly Friday review (about 30 minutes)
1. Search Console, last 7 days vs the previous 7 days: clicks, impressions, average position, top pages and queries.
2. Use the query filter with regex for questions, for example `^(how|what|why|can|does|is|which|should)` , and write answer-first pages for real questions we do not cover yet.
3. Change at most 3 pages per week.
4. Treat each change as a 3-week test before judging it.
5. Do not edit a page that was changed less than 14 days ago.
6. Do not touch pages that are winning (rising clicks or top-3 positions).
7. Write the changes and results in the change log below.

## Technical checks
- Home, /articles and newest article return 200; latest deploy is Ready.
- Sitemap lists every published URL; IndexNow key file is live.
- Schema present: Organization + WebSite (home), Article + FAQPage + BreadcrumbList (articles).
- Cloudflare agent readiness check: run once, fix failed items (to do).
- Microsoft Clarity (free) for behaviour data (to do, needs a sign-in).

## Authority (earned, not bought)
- Reference-grade guides others cite, helpful answers on Q&A sites where links are allowed and fit, short personal notes to relevant blogs and newsletters. Targets are estimates, not promises.

## Audit of an outside analysis (2026-11-30)
- False: no meta descriptions; no schema; no alt text; no search bar.
- True and fixed: article meta descriptions came from truncated body text instead of the written description; no authoritative outbound links (added for 11 of 16 articles).
- True, in progress: articles are about 550-700 words; expand the weakest with real sourced material only.
- True, decided: no brand social profiles (Ramy's decision); named human author needs Ramy's approval and real bio.

## Change log
- 2026-11-29: site rebuilt (design, nav, TOC, related posts, light/dark theme); 16 articles; categories Security & Privacy, IT Support, Software, Cloud, AI Tools; IndexNow and Bing sitemap; Search Console requests for 3 URLs; FAQ schema; brand schema; old scraping code removed; keep-alive cron.
- 2026-11-30: meta description bug fixed; Sources sections added to 11 articles.
