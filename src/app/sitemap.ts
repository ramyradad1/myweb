import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';
import { REPO_FALLBACK_SLUGS, loadRepoFallbackArticle } from '@/lib/repo-fallback';
import { categoryPath, HUB_CATEGORY_NAMES, isHubCategory } from '@/lib/categories';
import { articleTimestamps, isPublicArticleStatus, SITE_URL } from '@/lib/seo';

// Revalidate sitemap every 600 seconds (10 minutes) to reduce unnecessary re-crawls
export const dynamic = 'force-dynamic';
export const revalidate = 600;

type SitemapArticle = {
  slug?: string | null;
  publishedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  category?: string | null;
  status?: string | null;
};

async function loadArticles(): Promise<SitemapArticle[]> {
  const columns = 'slug, publishedAt, createdAt, category, status';
  try {
    const withUpdated = await supabase
      .from('articles')
      .select(`${columns}, updatedAt`)
      .order('publishedAt', { ascending: false });

    if (!withUpdated.error && withUpdated.data) {
      return withUpdated.data as SitemapArticle[];
    }

    const plain = await supabase
      .from('articles')
      .select(columns)
      .order('publishedAt', { ascending: false });

    if (!plain.error && plain.data) {
      return plain.data as SitemapArticle[];
    }
  } catch (error) {
    console.error('Failed to fetch articles for sitemap:', error);
  }
  return [];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  // Fixed date for static pages - update this when you actually change static content
  const staticLastModified = new Date('2026-11-29T00:00:00Z');

  const articles = (await loadArticles()).filter(
    (article) => Boolean(article.slug) && isPublicArticleStatus(article.status)
  );

  const articleDates = articles.map((article) => articleTimestamps(article as Record<string, unknown>));
  const newestArticle = articleDates.reduce<Date | null>((latest, dates) => {
    const modified = new Date(dates.modified);
    if (!latest || modified > latest) return modified;
    return latest;
  }, null);

  // 1. Static Routes (NO /admin or /search - they should never be in the sitemap)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: staticLastModified,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: newestArticle || staticLastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/author/ramy-radad`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified: new Date('2026-11-30T00:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: staticLastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: staticLastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const now = Date.now();
  const articleRoutes: MetadataRoute.Sitemap = articles.map((article, index) => {
    const modified = new Date(articleDates[index].modified);
    const ageInDays = (now - modified.getTime()) / (1000 * 60 * 60 * 24);
    const priority = ageInDays < 7 ? 0.8 : ageInDays < 30 ? 0.7 : 0.6;

    return {
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: modified,
      changeFrequency: 'weekly' as const,
      priority,
    };
  });

  // Only indexable hub categories belong in the sitemap (other category pages are noindex).
  const categoryModified = new Map<string, Date>();
  articles.forEach((article, index) => {
    const category = article.category;
    if (!category || !isHubCategory(category)) return;
    const modified = new Date(articleDates[index].modified);
    const key = categoryPath(category);
    const current = categoryModified.get(key);
    if (!current || modified > current) categoryModified.set(key, modified);
  });

  for (const hub of HUB_CATEGORY_NAMES) {
    const path = categoryPath(hub);
    if (!categoryModified.has(path)) categoryModified.set(path, newestArticle || staticLastModified);
  }
  const categoryRoutes: MetadataRoute.Sitemap = Array.from(categoryModified.entries()).map(([path, lastModified]) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: 'daily' as const,
    priority: 0.6,
  }));

  // Temporary repo fallback (13 Dec 2026): include fallback slugs absent
  // from Supabase. Remove with src/lib/repo-fallback.ts.
  const fallbackRoutes: MetadataRoute.Sitemap = (
    await Promise.all(
      REPO_FALLBACK_SLUGS
        .filter((slug) => !articles.some((article) => article.slug === slug))
        .map(async (slug) => {
          const row = await loadRepoFallbackArticle(slug);
          const stamp = row?.updatedAt || row?.publishedAt || row?.createdAt;
          return {
            url: `${baseUrl}/articles/${slug}`,
            lastModified: stamp ? new Date(stamp) : new Date('2026-12-13T00:00:00Z'),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
          };
        })
    )
  );

  return [...staticRoutes, ...articleRoutes, ...fallbackRoutes, ...categoryRoutes];
}
