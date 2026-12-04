import { Metadata } from 'next';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export const metadata: Metadata = {
  title: 'Search',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://technify.blog/search' },
};

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const term = (q || '').replace(/[%,()]/g, ' ').trim().slice(0, 80);
  let results: { slug: string; title: string; metaDescription: string | null; category: string | null }[] = [];
  if (term.length >= 2) {
    const { data } = await supabase
      .from('articles')
      .select('slug, title, metaDescription, category')
      .or(`title.ilike.%${term}%,metaDescription.ilike.%${term}%,content.ilike.%${term}%`)
      .order('publishedAt', { ascending: false })
      .limit(20);
    results = data || [];
  }
  return (
    <div className="container" style={{ padding: '6rem 1.5rem', maxWidth: 800 }}>
      <h1>Search</h1>
      <form action="/search" method="get" style={{ margin: '1.5rem 0' }}>
        <input
          name="q"
          defaultValue={term}
          placeholder="Search guides and news"
          aria-label="Search guides and news"
          style={{ width: '70%', padding: '0.8rem 1rem', borderRadius: 8, border: '1px solid rgba(128,128,128,0.4)', background: 'transparent', color: 'inherit', font: 'inherit' }}
        />{' '}
        <button type="submit" className="btn btn-primary">Search</button>
      </form>
      {term.length >= 2 && results.length === 0 && <p>No articles found for &quot;{term}&quot;.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {results.map((r) => (
          <li key={r.slug} style={{ marginBottom: '1.5rem' }}>
            <Link href={`/articles/${r.slug}`} style={{ fontSize: '1.25rem', fontWeight: 600 }}>{r.title}</Link>
            <p style={{ opacity: 0.8 }}>{r.metaDescription}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
