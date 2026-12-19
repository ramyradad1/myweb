import { Metadata } from 'next';
import Link from 'next/link';
import styles from '../../legal.module.css';
import { supabase } from '@/lib/supabase';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Technify Team',
  description: 'Guides by the Technify Team, how they are made, and how to report a mistake.',
  alternates: { canonical: 'https://technify.blog/author/technify-team' },
};

interface TeamArticle {
  slug: string;
  title: string;
  publishedAt: string | null;
}

async function getTeamArticles(): Promise<TeamArticle[]> {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('slug, title, publishedAt')
      .eq('status', 'published')
      .eq('author', 'Technify Team')
      .order('publishedAt', { ascending: false });
    if (error) throw error;
    return (data ?? []).filter((a) => a.slug && a.title);
  } catch (err) {
    console.error('Failed to fetch Technify Team articles:', err);
    return [];
  }
}

export default async function AuthorPage() {
  const articles = await getTeamArticles();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Organization',
      name: 'Technify Team',
      url: 'https://technify.blog/author/technify-team',
    },
  };
  return (
    <div className={styles.container}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className={styles.header}>
        <h1 className={styles.title}>Technify Team</h1>
      </header>
      <div className={styles.content}>
        <section className={styles.section}>
          <h2>How the guides are made</h2>
          <p>
            Guides are prepared with the help of AI writing tools, then checked against vendor
            documentation and public standards. Sources are linked at the end of each guide. Technify does
            not copy other sites. If you find a mistake, please tell us on the{' '}
            <Link href="/contact">contact page</Link> and we will correct it.
          </p>
        </section>
        <section className={styles.section}>
          <h2>Guides by the Technify Team</h2>
          {articles.length > 0 ? (
            <ul>
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  {article.publishedAt && (
                    <>
                      {' '}
                      <time dateTime={article.publishedAt}>
                        {new Date(article.publishedAt).toISOString().slice(0, 10)}
                      </time>
                    </>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p><Link href="/articles">Browse all guides</Link></p>
          )}
        </section>
      </div>
    </div>
  );
}
