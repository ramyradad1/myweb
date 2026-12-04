import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';
import { articleDates } from '@/lib/article-dates';
import { HUB_CATEGORIES, categoryToSlug } from '@/lib/categories';

// Revalidate sitemap every 600 seconds (10 minutes) to reduce unnecessary re-crawls
export const dynamic = 'force-dynamic';
export const revalidate = 600;

const BASE_URL = 'https://technify.blog';

type ArticleRow = {
  slug?: string | null;
  publishedAt?: string | null;
  createdAt?: string | null;
  category?: string | null;
  updatedAt?: string | null;
  updated_at?: string | null;
};

async function loadArticles(): Promise<ArticleRow[]> {
  // updatedAt and createdAt are optional. A missing column must not drop the sitemap.
  const selects = [
    'slug, publishedAt, createdAt, category, updatedAt',
    'slug, publishedAt, createdAt, category',
    'slug, publishedAt, category',
  ];
  let lastError: unknown = null;
  for (const columns of selects) {
    const { data, error } = await supabase
      .from('articles')
      .select(columns)
      .order('publishedAt', { ascending: false });
    if (!error && data) return data as ArticleRow[];
    lastError = error;
  }
  console.error('Failed to fetch articles for sitemap:', lastError);
  return [];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fixed date for static pages - update this when you actually change static content
  const staticLastModified = new Date('2026-11-29T00:00:00Z');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: staticLastModified,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/articles`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/author/ramy-radad`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/affiliate-disclosure`,
      lastModified: staticLastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: staticLastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: staticLastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const articles = await loadArticles();

  const now = Date.now();
  const articleRoutes: MetadataRoute.Sitemap = articles
    .filter((article) => Boolean(article.slug))
    .map((article) => {
      const dates = articleDates(article);
      const ageInDays = (now - dates.published.getTime()) / (1000 * 60 * 60 * 24);
      const priority = ageInDays < 7 ? 0.8 : ageInDays < 30 ? 0.7 : 0.6;

      return {
        url: `${BASE_URL}/articles/${article.slug}`,
        lastModified: dates.modified,
        changeFrequency: 'weekly' as const,
        priority,
      };
    });

  const latestByCategory = new Map<string, Date>();
  for (const article of articles) {
    if (!article.category || !HUB_CATEGORIES.includes(article.category as (typeof HUB_CATEGORIES)[number])) {
      continue;
    }
    const modified = articleDates(article).modified;
    const prev = latestByCategory.get(article.category);
    if (!prev || modified.getTime() > prev.getTime()) {
      latestByCategory.set(article.category, modified);
    }
  }

  const categoryRoutes: MetadataRoute.Sitemap = Array.from(latestByCategory.entries()).map(([cat, lastModified]) => ({
    url: `${BASE_URL}/category/${categoryToSlug(cat)}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...articleRoutes, ...categoryRoutes];
}
