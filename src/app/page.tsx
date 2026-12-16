import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';
import ArticleCard from '@/components/ArticleCard';
import NewsletterForm from '@/components/NewsletterForm';
import { supabase } from '@/lib/supabase';
import { categoryPath, displayCategory, HUB_CATEGORY_NAMES } from '@/lib/categories';
import { SITE_OG_IMAGE, SITE_URL } from '@/lib/seo';

interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
  views: number;
}

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Technify | Practical Software, IT Support and Security Guides',
  alternates: { canonical: 'https://technify.blog' },
  description:
    'Technify is an independent tech blog with original guides on Windows, software, IT support and online security, by Ramy Radad, IT System Specialist.',
  openGraph: {
    title: 'Technify | Practical Tech Guides',
    description: 'Original guides on software, IT support and security.',
    url: 'https://technify.blog',
    siteName: 'Technify',
    images: [SITE_OG_IMAGE],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Technify | Practical Tech Guides',
    description: 'Original guides on software, IT support and security.',
    images: [SITE_OG_IMAGE.url],
  },
};

const TOPIC_DESCRIPTIONS: Record<string, string> = {
  'Security & Privacy': 'VPN tests, antivirus reviews, ransomware protection, and hardening.',
  'Software Guides': 'Clean Windows workflows, app setups, and productivity fixes.',
  'IT Support': 'Step-by-step troubleshooting for networks, email, and systems.',
  'AI Tools': 'Hands-on testing of practical AI assistants and automation.',
  'News & Analysis': 'Key tech shifts explained without hype or recycled fluff.',
  'Mobile': 'Android and iOS optimization, security, and everyday utilities.',
  'Technology': 'Hardware standards, protocols, and foundational tech concepts.',
  'PC & Gaming': 'Latency tuning, GPU drivers, and Windows gaming setups.',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapArticleRow(row: any): ArticleItem {
  const pubDate = row.publishedAt ? new Date(row.publishedAt) : null;
  const dateStr = pubDate ? pubDate.toISOString() : '';
  return {
    id: row.id,
    title: row.title || 'Untitled',
    excerpt: row.metaDescription || row.title || 'Practical guide on Technify.',
    imageUrl: row.heroImage || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
    category: displayCategory(row.category),
    date: dateStr,
    readTime: '5 min read',
    slug: row.slug || row.id,
    views: Number(row.views) || 0,
  };
}

async function getHomeData(): Promise<{
  featured: ArticleItem | null;
  editorPicks: ArticleItem[];
  latestGrid: ArticleItem[];
  popular: ArticleItem[];
  counts: Record<string, number>;
  totalCount: number;
}> {
  try {
    const [latestRes, popularRes, catsRes] = await Promise.all([
      supabase
        .from('articles')
        .select('id, title, slug, metaDescription, heroImage, category, publishedAt, views')
        .eq('status', 'published')
        .order('publishedAt', { ascending: false })
        .limit(10),
      supabase
        .from('articles')
        .select('id, title, slug, metaDescription, heroImage, category, publishedAt, views')
        .eq('status', 'published')
        .order('views', { ascending: false })
        .limit(6),
      supabase
        .from('articles')
        .select('category')
        .eq('status', 'published'),
    ]);

    const latest = (latestRes.data || []).map(mapArticleRow);
    const popularPool = (popularRes.data || []).map(mapArticleRow);

    const featured = latest[0] || null;
    const editorPicks = latest.slice(1, 4);
    const latestGrid = latest.slice(4, 10).length > 0 ? latest.slice(4, 10) : latest.slice(1, 7);

    const featuredSlug = featured?.slug;
    const popular = popularPool.filter((a) => a.slug !== featuredSlug).slice(0, 3);

    const counts: Record<string, number> = {};
    for (const row of catsRes.data || []) {
      const normalized = displayCategory(row.category);
      counts[normalized] = (counts[normalized] || 0) + 1;
    }

    return {
      featured,
      editorPicks,
      latestGrid,
      popular,
      counts,
      totalCount: (catsRes.data || []).length,
    };
  } catch (err) {
    console.error('Failed to fetch homepage data:', err);
    return {
      featured: null,
      editorPicks: [],
      latestGrid: [],
      popular: [],
      counts: {},
      totalCount: 0,
    };
  }
}

export default async function Home() {
  const { featured, editorPicks, latestGrid, popular, counts, totalCount } = await getHomeData();

  const siteNavigationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    hasPart: [
      { '@type': 'WebPage', name: 'Articles', url: `${SITE_URL}/articles` },
      { '@type': 'WebPage', name: 'Security & Privacy', url: `${SITE_URL}${categoryPath('Security & Privacy')}` },
      { '@type': 'WebPage', name: 'IT Support', url: `${SITE_URL}${categoryPath('IT Support')}` },
      { '@type': 'WebPage', name: 'Software Guides', url: `${SITE_URL}${categoryPath('Software Guides')}` },
      { '@type': 'WebPage', name: 'AI Tools', url: `${SITE_URL}${categoryPath('AI Tools')}` },
      { '@type': 'WebPage', name: 'News & Analysis', url: `${SITE_URL}${categoryPath('News & Analysis')}` },
      { '@type': 'WebPage', name: 'About Us', url: `${SITE_URL}/about` },
    ],
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationJsonLd) }}
      />

      {/* Masthead */}
      <section className={styles.masthead}>
        <div className={styles.mastheadMeta}>
          <span className={styles.mastheadBadge}>
            Independent Tech Publication • {totalCount > 0 ? `${totalCount} Practical Guides` : 'Updated Daily'}
          </span>
        </div>
        <h1 className={styles.mastheadTitle}>
          Fix it right, with <span className={styles.titleHighlight}>Technify</span>
        </h1>
        <p className={styles.mastheadSub}>
          Plain-language guides on Windows, IT troubleshooting, cybersecurity, and practical software — tested and maintained by Ramy Radad.
        </p>
        <div className={styles.mastheadActions}>
          <Link href="/articles" className={styles.primaryCta}>
            Browse all guides →
          </Link>
          <Link href="/tools/vpn-comparison" className={styles.secondaryCta}>
            Compare VPN plans
          </Link>
        </div>
      </section>

      {/* Featured + Editor's Picks */}
      {featured && (
        <section className={styles.leadSection} aria-label="Featured guides">
          <div className={styles.leadGrid}>
            <div className={styles.leadPrimary}>
              <ArticleCard {...featured} priority />
            </div>
            <div className={styles.leadSidebar}>
              <div className={styles.sidebarLabel}>Just Published</div>
              <div className={styles.compactStack}>
                {editorPicks.map((item) => (
                  <ArticleCard key={item.id} {...item} compact />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Browse by Topic */}
      <section className={styles.section} aria-labelledby="topics-heading">
        <div className={styles.sectionHeaderRow}>
          <div>
            <h2 id="topics-heading" className={styles.sectionTitle}>Browse by topic</h2>
            <p className={styles.sectionSub}>Explore tested hubs across security, systems, and software</p>
          </div>
          <Link href="/articles" className={styles.sectionLink}>All guides →</Link>
        </div>
        <div className={styles.topicGrid}>
          {HUB_CATEGORY_NAMES.map((hub) => (
            <Link key={hub} href={categoryPath(hub)} className={styles.topicCard}>
              <div className={styles.topicTop}>
                <h3 className={styles.topicName}>{hub}</h3>
                <span className={styles.topicCount}>{counts[hub] ?? 0}</span>
              </div>
              <p className={styles.topicDesc}>{TOPIC_DESCRIPTIONS[hub] || 'Step-by-step guides and analysis.'}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Guides */}
      {popular.length > 0 && (
        <section className={styles.section} aria-labelledby="popular-heading">
          <div className={styles.sectionHeaderRow}>
            <div>
              <h2 id="popular-heading" className={styles.sectionTitle}>Most read guides</h2>
              <p className={styles.sectionSub}>Reader favorites sorted by views</p>
            </div>
          </div>
          <div className={styles.grid}>
            {popular.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        </section>
      )}

      {/* Latest Guides Grid */}
      {latestGrid.length > 0 && (
        <section className={styles.section} aria-labelledby="latest-heading">
          <div className={styles.sectionHeaderRow}>
            <div>
              <h2 id="latest-heading" className={styles.sectionTitle}>Latest guides</h2>
              <p className={styles.sectionSub}>Recently updated tutorials, comparisons, and security fixes</p>
            </div>
            <Link href="/articles" className={styles.sectionLink}>View archive →</Link>
          </div>
          <div className={styles.grid}>
            {latestGrid.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        </section>
      )}

      {/* Editorial Standards Strip */}
      <section className={styles.trustSection} aria-labelledby="standards-heading">
        <div className={styles.sectionHeaderRow}>
          <div>
            <h2 id="standards-heading" className={styles.sectionTitle}>How we write</h2>
            <p className={styles.sectionSub}>Three editorial rules every Technify guide follows</p>
          </div>
        </div>
        <div className={styles.trustGrid}>
          <div className={styles.trustCard}>
            <div className={styles.trustNum}>01</div>
            <h3 className={styles.trustTitle}>Tested or sourced</h3>
            <p className={styles.trustDesc}>
              How-to steps come from vendor documentation or hands-on checks. Claims name their sources clearly.
            </p>
          </div>
          <div className={styles.trustCard}>
            <div className={styles.trustNum}>02</div>
            <h3 className={styles.trustTitle}>Written in plain English</h3>
            <p className={styles.trustDesc}>
              No padded filler. Direct answers upfront, scannable commands, and clearly separated edge cases.
            </p>
          </div>
          <div className={styles.trustCard}>
            <div className={styles.trustNum}>03</div>
            <h3 className={styles.trustTitle}>Kept up to date</h3>
            <p className={styles.trustDesc}>
              When Windows updates, pricing, or security guidance changes, we update the guide and its modified date.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className={styles.newsletterBox} aria-labelledby="newsletter-heading">
        <div className={styles.newsletterCopy}>
          <h2 id="newsletter-heading" className={styles.newsletterTitle}>Get practical fixes weekly</h2>
          <p className={styles.newsletterDesc}>
            One concise email with new Windows guides, security alerts, and tested tools. No spam.
          </p>
        </div>
        <div className={styles.newsletterFormWrap}>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
