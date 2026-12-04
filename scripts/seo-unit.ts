import assert from 'node:assert/strict';
import { articleDates, sameUtcDay } from '../src/lib/article-dates';
import { prepareArticleHtml, rewriteCategoryHref } from '../src/lib/article-html';
import { categoryNameFromSlug, categoryPath, categoryToSlug, isHubCategory } from '../src/lib/categories';
import { articleOgImageUrl, ogImage, siteOgImageUrl } from '../src/lib/seo';

const cases: Array<[string, string]> = [
  ['Security & Privacy', 'security-privacy'],
  ['Security%20%26%20Privacy', 'security-privacy'],
  ['Security%2520%2526%2520Privacy', 'security-privacy'],
  ['IT Support', 'it-support'],
  ['IT%20Support', 'it-support'],
  ['AI Tools', 'ai-tools'],
  ['AI%20Tools', 'ai-tools'],
  ['Software Guides', 'software-guides'],
  ['News & Analysis', 'news-analysis'],
  ['News%20%26%20Analysis', 'news-analysis'],
  ['Software', 'software'],
  ['Cloud', 'cloud'],
  ['security-privacy', 'security-privacy'],
];

for (const [input, expected] of cases) {
  assert.equal(categoryToSlug(input), expected, input);
}

assert.equal(categoryPath('Security & Privacy'), '/category/security-privacy');
assert.equal(categoryNameFromSlug('security-privacy'), 'Security & Privacy');
assert.equal(isHubCategory('Security & Privacy'), true);
assert.equal(isHubCategory('Software'), false);
assert.equal(categoryToSlug('security-privacy'), categoryToSlug(categoryToSlug('Security & Privacy')));

assert.equal(
  rewriteCategoryHref('/category/Security%20%26%20Privacy'),
  '/category/security-privacy',
);
assert.equal(
  rewriteCategoryHref('https://www.technify.blog/category/IT%20Support'),
  'https://technify.blog/category/it-support',
);
assert.equal(
  rewriteCategoryHref('https://technify.space/category/AI%20Tools#top'),
  'https://technify.blog/category/ai-tools#top',
);

const html = prepareArticleHtml(
  '<h1>Title</h1><p><img src="/a.png" alt=""><img src="/b.png"><a href="/category/Security%20%26%20Privacy">Security</a></p><h2>Keep</h2>',
  'Windows fix',
);
assert.equal(html.includes('<h1'), false);
assert.match(html, /<h2>Title<\/h2>/);
assert.match(html, /alt="Windows fix"/);
assert.match(html, /href="\/category\/security-privacy"/);

const published = '2026-11-29T17:11:51.881Z';
const unchanged = articleDates({ publishedAt: published, createdAt: published, content: 'No stamp here.' });
assert.equal(unchanged.published.toISOString(), published);
assert.equal(unchanged.modified.toISOString(), published);
assert.equal(sameUtcDay(unchanged.published, unchanged.modified), true);

const refreshed = articleDates({
  createdAt: '2026-11-01T00:00:00.000Z',
  publishedAt: '2026-12-01T00:00:00.000Z',
});
assert.equal(refreshed.published.toISOString(), '2026-11-01T00:00:00.000Z');
assert.equal(refreshed.modified.toISOString(), '2026-12-01T00:00:00.000Z');

const explicit = articleDates({
  publishedAt: published,
  createdAt: published,
  updatedAt: '2026-12-03T12:00:00.000Z',
});
assert.equal(explicit.published.toISOString(), published);
assert.equal(explicit.modified.toISOString(), '2026-12-03T12:00:00.000Z');

const fromBody = articleDates({
  publishedAt: published,
  createdAt: published,
  content: 'Last updated: December 2, 2026\n\nStill true.',
});
assert.equal(fromBody.published.toISOString(), published);
assert.equal(fromBody.modified.toISOString(), '2026-12-02T00:00:00.000Z');

const image = ogImage(articleOgImageUrl('fix-no-internet-secured-windows-11'), 'How to Fix No Internet');
assert.equal(image.url, 'https://technify.blog/articles/fix-no-internet-secured-windows-11/opengraph-image');
assert.equal(image.width, 1200);
assert.equal(image.height, 630);
assert.equal(image.type, 'image/png');
assert.equal(siteOgImageUrl(), 'https://technify.blog/opengraph-image');

console.log('seo-unit: ok');
console.log(JSON.stringify({
  canonicalCategory: 'https://technify.blog/category/security-privacy',
  articleOg: image,
  dates: {
    unchanged: { published: unchanged.published.toISOString(), modified: unchanged.modified.toISOString() },
    refreshed: { published: refreshed.published.toISOString(), modified: refreshed.modified.toISOString() },
    explicit: { published: explicit.published.toISOString(), modified: explicit.modified.toISOString() },
    fromBody: { published: fromBody.published.toISOString(), modified: fromBody.modified.toISOString() },
  },
}, null, 2));
