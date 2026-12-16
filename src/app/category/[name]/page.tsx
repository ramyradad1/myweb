import { cache } from 'react';
import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import styles from '@/app/articles/page.module.css';
import { supabase } from '@/lib/supabase';
import { categoryLabel, categorySlug, isHubCategory } from '@/lib/categories';
import { SITE_OG_IMAGE, SITE_URL } from '@/lib/seo';
import { REPO_FALLBACK_SLUGS, loadRepoFallbackArticle } from '@/lib/repo-fallback';

export const revalidate = 60;

interface Article {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
}

type Props = {
  params: Promise<{ name: string }>;
};

function canonicalSlug(name: string): string {
  const slug = categorySlug(name);
  if (!slug) notFound();
  if (name !== slug) permanentRedirect(`/category/${slug}`);
  return slug;
}

const getCategoryArticles = cache(async (slug: string): Promise<{ label: string; articles: Article[] }> => {
  const fallbackLabel = categoryLabel(slug);

  try {
    const { data: categoryRows, error: categoryError } = await supabase
      .from('articles')
      .select('category');

    if (categoryError) throw categoryError;

    const names = Array.from(
      new Set(
        (categoryRows || [])
          .map((row) => (typeof row.category === 'string' ? row.category : ''))
          .filter((name) => name && categorySlug(name) === slug)
      )
    );

    // Repo-fallback articles in this category (temporary, Dec 16 2026):
    // category pages otherwise read Supabase only and render empty.
    const fallbackArticles: Article[] = (
      await Promise.all(REPO_FALLBACK_SLUGS.map((s) => loadRepoFallbackArticle(s)))
    )
      .filter((r): r is NonNullable<typeof r> => Boolean(r) && categorySlug(String(r?.category || '')) === slug)
      .sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
      .map((r) => ({
        id: r.slug, title: String(r.title || ''), excerpt: String(r.metaDescription || ''),
        imageUrl: String(r.heroImage || ''), category: fallbackLabel,
        date: r.publishedAt || '', readTime: '5 min read', slug: r.slug,
      }));

    if (names.length === 0) {
      return { label: fallbackLabel, articles: fallbackArticles };
    }

    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .in('category', names)
      .order('publishedAt', { ascending: false });

    if (error) throw error;

    const label = (data || []).find((article) => typeof article.category === 'string' && article.category.trim())?.category
      || names[0]
      || fallbackLabel;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const articles = (data || []).map((article: any) => {
      const pubDate = article.publishedAt ? new Date(article.publishedAt) : null;
      const dateStr = pubDate ? pubDate.toISOString() : '';
      const contentStr = typeof article.content === 'string' ? article.content : '';
      const readMins = Math.max(1, Math.ceil(contentStr.length / 1100));
      const excerpt = article.metaDescription || contentStr.replace(/<[^>]*>/g, '').substring(0, 160) + '...' || article.title;

      return {
        id: article.id,
        title: article.title || 'Untitled',
        excerpt,
        imageUrl: article.heroImage || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&q=80',
        category: article.category || label,
        date: dateStr,
        readTime: `${readMins} min read`,
        slug: article.slug || article.id,
      };
    });

    const seen = new Set(articles.map((a) => a.slug));
    return { label, articles: [...fallbackArticles.filter((a) => !seen.has(a.slug)), ...articles] };
  } catch (err) {
    console.error('Failed to fetch category articles:', err);
    return { label: fallbackLabel, articles: [] };
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const slug = canonicalSlug(name);
  const { label } = await getCategoryArticles(slug);
  const canonical = `${SITE_URL}/category/${slug}`;
  const isHub = isHubCategory(slug);

  return {
    title: `${label} Articles`,
    description: `Browse all ${label} articles and news on Technify - expert-curated analysis and insights.`,
    ...(isHub ? {} : { robots: { index: false, follow: true } }),
    alternates: { canonical },
    openGraph: {
      title: `${label} | Technify`,
      description: `Latest ${label} news, analysis, and expert insights from Technify.`,
      url: canonical,
      siteName: 'Technify',
      type: 'website',
      images: [{ ...SITE_OG_IMAGE, alt: `${label} articles on Technify` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${label} | Technify`,
      description: `Latest ${label} news, analysis, and expert insights from Technify.`,
      images: [SITE_OG_IMAGE.url],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { name } = await params;
  const slug = canonicalSlug(name);
  const { label, articles } = await getCategoryArticles(slug);
  const url = `${SITE_URL}/category/${slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${label} Articles`,
    description: `All ${label} articles on Technify`,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Technify',
      url: SITE_URL,
    },
  };

  const breadcrumbsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: label,
        item: url,
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <header className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.title}>{label}</h1>
          <p className={styles.subtitle}>
            All articles and news related to the {label} sector.
          </p>
        </div>
      </header>

      <main className="container">
        <div className={styles.articlesGrid}>
          {articles.length === 0 ? (
            <div className={styles.emptyGridState}>
              No articles found in this category yet.
            </div>
          ) : (
            articles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
