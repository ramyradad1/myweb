import { Metadata } from 'next';
import styles from './page.module.css';
import ArticlesFilter from '@/components/ArticlesFilter';
import { supabase } from '@/lib/supabase';
import { displayCategory } from '@/lib/categories';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'All Articles',
  description: 'Step-by-step guides on Windows, email, networks and online security from Technify.',
  alternates: {
    canonical: '/articles',
  },
};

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

async function getAllArticles(): Promise<Article[]> {
  try {
    const { data: snapshot, error } = await supabase
      .from('articles')
      .select('*')
      .order('publishedAt', { ascending: false });
    
    if (error) throw error;
    
    if (snapshot && snapshot.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return snapshot.map((data: any) => {
        const pubDate = data.publishedAt ? new Date(data.publishedAt) : null;
        const dateStr = pubDate ? pubDate.toISOString() : '';
        const contentStr = typeof data.content === 'string' ? data.content : '';
        const contentLength = contentStr.length;
        const readMins = Math.max(1, Math.ceil(contentLength / 1100));
        const excerpt = data.metaDescription || contentStr.replace(/<[^>]*>/g, '').substring(0, 160) + '...' || data.title;

        return {
          id: data.id,
          title: data.title || 'Untitled',
          excerpt,
          imageUrl: data.heroImage || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&q=80',
          category: displayCategory(data.category),
          date: dateStr,
          readTime: `${readMins} min read`,
          slug: data.slug || data.id,
        };
      });
    }
  } catch (err) {
    console.error('Failed to fetch articles:', err);
  }
  return [];
}

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <div>
      <header className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.title}>All guides</h1>
          <p className={styles.subtitle}>
            Step-by-step guides on Windows, email, networks and online security.
          </p>
        </div>
      </header>

      <main className="container">
        <ArticlesFilter articles={articles} />
      </main>
    </div>
  );
}
