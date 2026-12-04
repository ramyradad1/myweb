import { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import styles from '@/app/articles/page.module.css';
import { supabase } from '@/lib/supabase';
import { categoryNameFromSlug, categoryToSlug, isHubCategory } from '@/lib/categories';
import { ogImage, SITE_ORIGIN, siteOgImageUrl } from '@/lib/seo';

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

async function resolveCategory(param: string): Promise<{ name: string; slug: string; isHub: boolean }> {
  const slug = categoryToSlug(param);
  const known = categoryNameFromSlug(slug);
  if (known) return { name: known, slug, isHub: isHubCategory(known) };
  let name = slug.replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
  try {
    const { data, error } = await supabase.from('articles').select('category');
    if (!error && data) {
      const names = Array.from(
        new Set(
          data
            .map((row) => row.category)
            .filter((category): category is string => typeof category === 'string' && category.length > 0),
        ),
      );
      const match = names.find((category) => categoryToSlug(category) === slug);
      if (match) name = match;
    }
  } catch (err) {
    console.error('Failed to resolve category name:', err);
  }
  return { name, slug, isHub: isHubCategory(name) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const category = await resolveCategory(name);
  const canonical = `${SITE_ORIGIN}/category/${category.slug}`;
  const image = ogImage(siteOgImageUrl(), `${category.name} articles on Technify`);
  return {
    title: `${category.name} Articles`,
    description: `Browse all ${category.name} articles and news on Technify - expert-curated analysis and insights.`,
    ...(category.isHub ? {} : { robots: { index: false, follow: true } }),
    alternates: { canonical },
    openGraph: {
      title: `${category.name} | Technify`,
      description: `Latest ${category.name} news, analysis, and expert insights from Technify.`,
      url: canonical,
      siteName: 'Technify',
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${category.name} | Technify`,
      description: `Latest ${category.name} news, analysis, and expert insights from Technify.`,
      images: [image.url],
    },
  };
}

async function getCategoryArticles(categoryName: string): Promise<Article[]> {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('category', categoryName)
      .order('publishedAt', { ascending: false });

    if (error) throw error;
    const rows = data && data.length > 0
      ? data
      : (await supabase
          .from('articles')
          .select('*')
          .ilike('category', categoryName)
          .order('publishedAt', { ascending: false })).data;

    if (rows && rows.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return rows.map((article: any) => {
        const pubDate = article.publishedAt ? new Date(article.publishedAt) : null;
        const dateStr = pubDate ? pubDate.toISOString() : '';
        const contentStr = typeof article.content === 'string' ? article.content : '';
        const contentLength = contentStr.length;
        const readMins = Math.max(1, Math.ceil(contentLength / 1100));
        const excerpt = article.metaDescription || contentStr.replace(/<[^>]*>/g, '').substring(0, 160) + '...' || article.title;

        return {
          id: article.id,
          title: article.title || 'Untitled',
          excerpt,
          imageUrl: article.heroImage || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&q=80',
          category: article.category || categoryName,
          date: dateStr,
          readTime: `${readMins} min read`,
          slug: article.slug || article.id,
        };
      });
    }
  } catch (err) {
    console.error('Failed to fetch category articles:', err);
  }
  return [];
}

export default async function CategoryPage({ params }: Props) {
  const { name } = await params;
  const category = await resolveCategory(name);
  const articles = await getCategoryArticles(category.name);
  const url = `${SITE_ORIGIN}/category/${category.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${category.name} Articles`,
    description: `All ${category.name} articles on Technify`,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Technify',
      url: SITE_ORIGIN,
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
        item: SITE_ORIGIN,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: category.name,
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
          <h1 className={styles.title}>{category.name}</h1>
          <p className={styles.subtitle}>
            All articles and news related to the {category.name} sector.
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
