import { Metadata } from 'next';
import Link from 'next/link';
import styles from '../../legal.module.css';

export const metadata: Metadata = {
  title: 'Technify Team',
  description: 'How the guides on Technify are made, and how to report a mistake.',
  alternates: { canonical: 'https://technify.blog/author/technify-team' },
};

export default function AuthorPage() {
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
          <h2>Guides</h2>
          <p><Link href="/articles">Browse all guides</Link></p>
        </section>
      </div>
    </div>
  );
}
