import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';
import ArticleCard from '@/components/ArticleCard';
import { supabase } from '@/lib/supabase';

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

// Revalidate every 60 seconds so Google always sees fresh content
export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Technify | Practical Software, IT Support and Security Guides',
  alternates: { canonical: 'https://technify.blog' },
  description: 'Technify is an independent tech blog with original guides on Windows, software, IT support and online security, by Ramy Radad, IT System Specialist.',
  openGraph: {
    title: 'Technify | Practical Tech Guides',
    description: 'Original guides on software, IT support and security.',
    url: 'https://technify.blog',
    siteName: 'Technify',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Technify Editorial',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Technify | Practical Tech Guides',
    description: 'Original guides on software, IT support and security.',
    images: ['https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&h=630&q=80'],
  },
};

async function getLatestArticles(): Promise<Article[]> {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .order('publishedAt', { ascending: false })
      .limit(6);

    if (error) throw error;

    if (data && data.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return data.map((article: any) => {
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
          category: article.category || 'Technology',
          date: dateStr,
          readTime: `${readMins} min read`,
          slug: article.slug || article.id,
        };
      });
    }
  } catch (err) {
    console.error('Failed to fetch latest articles:', err);
  }
  return [];
}

export default async function Home() {
  const latestArticles = await getLatestArticles();

  const siteNavigationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    'hasPart': [
      { '@type': 'WebPage', 'name': 'Articles', 'url': 'https://technify.blog/articles' },
      { '@type': 'WebPage', 'name': 'Security & Privacy', 'url': 'https://technify.blog/category/Security%20%26%20Privacy' },
      { '@type': 'WebPage', 'name': 'IT Support', 'url': 'https://technify.blog/category/IT%20Support' },
      { '@type': 'WebPage', 'name': 'Software', 'url': 'https://technify.blog/category/Software' },
      { '@type': 'WebPage', 'name': 'About Us', 'url': 'https://technify.blog/about' }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationJsonLd) }}
      />
      <section className={styles.heroCompact}>
        <h1 className={styles.heroCompactTitle}>
          Fix it right, with <span className={styles.titleHighlight}>Technify</span>
        </h1>
        <p className={styles.heroCompactSub}>
          Technify is an independent tech blog: plain-language guides for Windows, email, networks and online security.
        </p>
      </section>

      {/* Latest Articles */}
      <section className={styles.articlesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Latest guides</h2>
        </div>
        <div className={styles.grid}>
          {latestArticles.map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>
        <div className={styles.centerBtn}>
           <Link href="/articles" className="btn btn-primary">
             View all guides →
           </Link>
         </div>
      </section>

      {/* How it Works / Editorial Process */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>How we write</h2>
          <p className={styles.subtitle}>Three rules every article follows</p>
        </div>
        
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>1</div>
            <h3 className={styles.cardTitle}>Tested or sourced</h3>
            <p className={styles.cardDesc}>
              How-to steps come from vendor documentation or hands-on checks. News names its sources, and rumors are labeled as rumors.
            </p>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>2</div>
            <h3 className={styles.cardTitle}>Written in our own words</h3>
            <p className={styles.cardDesc}>
              We do not copy other sites. Each article is written for readers and credits its images.
            </p>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>3</div>
            <h3 className={styles.cardTitle}>Updated when things change</h3>
            <p className={styles.cardDesc}>
              When a guide goes out of date, we fix it and say so.
            </p>
          </div>
        </div>
      </section>

    </>
  );
}

