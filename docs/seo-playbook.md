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
- FAQPage is valid markup but earns no Google rich result: Google deprecated the FAQ rich result on May 8, 2026 and it stopped appearing in Search on May 7, 2026 (Search Central changelog). Keep it, do not count it as a win, and do not spend time chasing it.
- Cloudflare agent readiness check: run once, fix failed items (to do).
- Microsoft Clarity (free) for behaviour data (to do, needs a sign-in).

## Authority (earned, not bought)
- Reference-grade guides others cite, helpful answers on Q&A sites where links are allowed and fit, short personal notes to relevant blogs and newsletters. Targets are estimates, not promises.

## Article workflow (adapted from the "SEO engine with agents" outline, 2026-11-30)
Six stages. Only four steps need a human. Everything else is research and drafting work, done with free tools only. No paid API without Ramy's OK.

1. Research. Seed keyword (human). Pick it from a named trend source. Read the top 5 results for it and list what they cover and what they miss (SERP gap analysis). Check Search Console for queries we already show for.
2. Brief. One angle that fills a gap, a target reader, a "short answer" sentence, 4-6 headings, an FAQ list from real questions. Angle approval is a human step when Ramy wants it; otherwise the writer decides and logs it.
3. Draft. Original wording, original steps. Real-experience input (human step): where Ramy has hands-on IT knowledge, his notes go in first. No invented experience, quotes or numbers.
4. Visuals. Licensed or credited image only, with alt text and a credit line. Check the picture at desktop and phone width before publishing.
5. QA. Every factual claim needs a named source. A claim with no source is removed. Check links return 200, count words, check meta description, FAQ schema and no copied passages.
6. Publish. Insert, wait for the deploy, fetch the live page, add to sitemap, request indexing (daily limit), submit via IndexNow. Final review approval is a human step for anything sensitive.

## Context brief (paste at the start of every new task)
- Site: technify.space. Plain-language guides on software, IT support, security and privacy, cloud and AI tools.
- Author: Ramy Radad, IT System Specialist (real hands-on IT work). Guides are prepared with AI writing tools and checked against vendor docs.
- Sections: Security & Privacy, IT Support, Software, Cloud, AI Tools.
- Audience: English readers in the US, UK, Canada, Australia, Germany and the Nordics. Small teams, home users, IT beginners.
- Rules: original wording, named sources, credited images, no affiliate links yet, no social profiles, no paid tools without Ramy's OK.
- Target keywords: kept in the inventory file, updated each Friday from Search Console queries.
- Competitors: found per topic from the top 5 results (SERP gap analysis). Do not copy them.

## Search intent mapping (before planning any article)
Tag every planned article with one of four intents and write to match it.
1. Informational: "what is", "how does". Short answer first, then explanation.
2. Navigational or problem fix: "fix X error". Numbered steps, expected result per step.
3. Commercial investigation: "best", "vs", "alternatives". Honest criteria, no fake rankings, disclose any affiliate link.
4. Transactional: "buy", "price", "deal". Only if we have a real product view. Usually skip.
Cover stage 1 and 2 first. Add a stage 3 page only when we have first-hand views.

## Monthly routine (30 minutes, first Friday)
1. Search Console, last 28 days: clicks, impressions, CTR, average position for the site and the top 10 pages. Use real numbers only. Note data lag.
2. Queries with impressions but low CTR: improve the title and meta description of that page. Queries at positions 8-20: add a missing section or FAQ answer.
3. Check for unwanted or unknown edits: sitemap, robots.txt, new URLs, page titles, outbound links, comments.
4. Pick one weakest page (low impressions, thin, or outdated) and fix it. Respect the rule: max 3 pages changed a week, no edits on pages changed in the last 14 days.
5. Write a short monthly report: numbers, what changed, what to do next. Label any forecast as an estimate.
6. Paid keyword-gap tools are out of scope unless Ramy approves a purchase. Use Search Console, Bing Webmaster and Google autocomplete instead.

## Entity and answer rules (blog version of local SEO)
- Keep one name, one description and one author identity everywhere: Technify, plain-language IT guides, Ramy Radad. Organization and WebSite schema match the footer and About page.
- sameAs only lists real profiles that exist and that Ramy approved. Today there are none, so none are listed.
- Answer real reader questions in plain full sentences (short answer block and FAQ) so search and AI answers can quote them. Each answer must be true and sourced.
- Link out to real primary sources (vendor docs, standards bodies, government guidance).
- No bought links, no fake reviews or comments. Reviews and testimonials only if real.
- Skipped on purpose: Google Business Profile, local grid rank, NAP and citations. Revisit only if the site offers a real local service.

## GEO: being cited by AI answers (standing goal, added 2026-11-30)
Sources: Google, "AI features and your website" (developers.google.com/search/docs/appearance/ai-features): no special optimization or special schema is required for AI Overviews; normal SEO, indexed and snippet-eligible pages. OpenAI crawler docs (platform.openai.com/docs/bots): OAI-SearchBot is for search results, GPTBot is for training, and each is set separately in robots.txt. Perplexity docs (docs.perplexity.ai/guides/bots): PerplexityBot surfaces and links sites in Perplexity search.
Plan:
1. Answer-first blocks: every article starts with a 2-3 sentence short answer, then FAQ with plain-sentence answers. Done on all 16 articles.
2. Entity and author: Organization, WebSite and Person (Ramy Radad) schema, author page, consistent name everywhere. Done.
3. Schema checks: Article and FAQPage validated with Google's Rich Results Test on 5 articles. Not done yet.
4. Crawlers (decision for Ramy, not changed yet): robots.txt is managed by Cloudflare and blocks training bots (GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended, Bytespider and others). It does not block OAI-SearchBot, PerplexityBot, ChatGPT-User or Googlebot, so search-style citation is already allowed. Tradeoff: allowing training bots may raise the chance models know the brand, but it lets companies train on our content with no link back. Recommendation: keep training blocked for now, keep search bots allowed. Re-check in 3 months.
5. llms.txt: not present (404). It is a proposed convention, and Google says no special files are needed. Low cost, low proven value. Add a short one only if Ramy wants it, and do not expect ranking gains.
6. Original data: add Ramy's real hands-on examples (one per article where he has them). Never invented numbers.
7. Outside mentions: earned only. Useful guides others cite, real answers in forums as a person with a real account and disclosure, no spam, no bought links.
8. Monthly GEO test (first Friday, 20 minutes): ask 10 target questions in ChatGPT, Gemini, Perplexity and Google (AI Overviews). Log date, tool, question, whether technify.space is cited or linked, and who is cited instead. Keep the log in docs/geo-log.md.
Numeric targets (estimates, not promises): month 1 baseline logged, expected 0 of 10 cited. Month 3: 1-2 of 10 cited in at least one tool. Month 6: 3-5 of 10. 100 percent of articles with short answer, FAQ, sources and valid schema.

## Audit of an outside analysis (2026-11-30)
- False: no meta descriptions; no schema; no alt text; no search bar.
- True and fixed: article meta descriptions came from truncated body text instead of the written description; no authoritative outbound links (added for 11 of 16 articles).
- True, in progress: articles are about 550-700 words; expand the weakest with real sourced material only.
- True, decided: no brand social profiles (Ramy's decision); named human author needs Ramy's approval and real bio.

## Change log
- 2026-11-29: site rebuilt (design, nav, TOC, related posts, light/dark theme); 16 articles; categories Security & Privacy, IT Support, Software, Cloud, AI Tools; IndexNow and Bing sitemap; Search Console requests for 3 URLs; FAQ schema; brand schema; old scraping code removed; keep-alive cron.
- 2026-11-30: meta description bug fixed; Sources sections added to 11 articles.
- 2026-11-30: added article workflow section; legal pages share one readable layout.
- 2026-11-30: added context brief, search intent mapping, monthly routine, entity and answer rules.
- 2026-11-30: added GEO plan.

## Hridoy Reh thread items (Ramy's order, 2026-11-30)
Standing rules from the thread Ramy sent, applied to every article and review:
- Internal links: every new article links in-body to 3-5 related articles; older articles get contextual links added when a related new article ships. Descriptive anchor text, no "click here".
- Keyword alt text: every image carries descriptive alt text that includes the topic keyword where natural; no empty alt, no keyword stuffing.
- Keyword gap: find keywords where weak results (forums, Reddit, small blogs) rank on page 1; use free sources only (live SERP checks, Search Console query data, Google Trends). Each gap keyword gets a named source and a decision: new article, expand existing, or skip (SERP too strong).
- Search Console monitor + re-optimize loop: weekly review (scheduled wake, Sundays 8-10 AM Riyadh). Targets: pages with impressions at position 8-30, or queries with impressions and zero clicks. Edit caps still apply (max 3 existing pages/week, none edited in the last 14 days).

### First keyword-gap list (2026-11-30, free SERP checks)
1. "no internet secured windows 11" (+ variants: invalid IP, after update) - SERP is 8/8 Reddit. We already rank ~position 21 with fix-no-internet-secured-windows-11. Decision: expand and re-optimize the existing article (FAQ, more variants).
2. "best password manager for small business" - SERP is small low-authority blogs. High CPC. Decision: new doc-sourced comparison article.
3. "vpn for travel" - SERP 8/8 Reddit. Decision: new how-to (choose + set up), linked from what-is-a-vpn-do-you-need-one.
4. "dmarc setup google workspace" - SERP ~7/8 Reddit + one Google doc. Decision: new step-by-step guide, linked from spf-dkim-dmarc-explained-small-business-email.
5. Cloud cost niche-down (e.g. surprise AWS bill causes) - indie blogs rank among AWS pages. Decision: one niche article; the broad "reduce cloud costs" SERP is AWS-dominated, skip broad.
6. "chatgpt data privacy small business" - SERP is all OpenAI official pages. Decision: skip new article; strengthen ai-tools-privacy-checklist-small-teams with vendor citations.

### Internal-link audit fixes (2026-11-30)
- 8 in-body links added across 6 older articles: two-factor -> password manager; vpn -> password manager + two-factor; spf/dkim -> phishing; activation -> speed-up + no-internet; speed-up -> activation; no-internet -> speed-up + activation.
- Alt-text audit: 74 images across all 18 articles, 100% descriptive alt; nothing missing.

## Quality gate over volume (Ramy's order, 2026-11-30)
From the post Ramy sent about an AI-content site hit in August: the 4/day pace holds only while every article is genuinely useful and citable - named sources, real steps, no filler, no thin posts to hit the count. If quality would drop, publish fewer and say so with numbers.
After each publishing day: check Search Console for manual actions, security issues, indexing drops and impression drops. Report any drop to Ramy at once; if indexing or impressions fall, raise cutting the pace.

## Change log (continued)
- 2026-11-30: Hridoy thread items adopted; internal-link fixes live; first keyword-gap list recorded; weekly Search Console re-optimization wake scheduled.
- 2026-11-30: own-made SVG heroes live on the two newest articles; /llms.txt added; mobile nav wraps instead of hiding links.
- 2026-11-30: quality-gate-over-volume rule and daily Search Console manual-action/indexing check adopted.
