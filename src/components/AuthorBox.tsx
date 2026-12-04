import Link from 'next/link';
import { isRamyRadad } from '@/lib/seo';

export default function AuthorBox({ authorName }: { authorName: string }) {
  return (
    <aside
      style={{
        margin: '2rem 0',
        padding: '1.1rem 1.25rem',
        border: '1px solid var(--border, #e5e0d8)',
        borderRadius: 12,
        fontSize: '0.95rem',
        lineHeight: 1.6,
      }}
    >
      <strong>
        {isRamyRadad(authorName) ? (
          <>By <Link href="/author/ramy-radad">Ramy Radad</Link>, IT System Specialist.</>
        ) : (
          <>By {authorName}.</>
        )}
      </strong>{' '}
      Technify guides are based on vendor documentation and hands-on IT work, with sources linked at the end.
      If you spot a mistake, tell us on the <Link href="/contact">contact page</Link>. Read{' '}
      <Link href="/about">how we write</Link>.
    </aside>
  );
}
