import { Metadata } from 'next';
import Link from 'next/link';
import styles from '../../legal.module.css';

export const metadata: Metadata = {
  title: 'Ramy Radad, IT System Specialist',
  description: 'Ramy Radad is an IT System Specialist with hands-on experience in Windows, Microsoft 365 and everyday IT support. He publishes the guides on Technify.',
  alternates: { canonical: 'https://technify.space/author/ramy-radad' },
};

export default function AuthorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: 'Ramy Radad',
      jobTitle: 'IT System Specialist',
      url: 'https://technify.space/author/ramy-radad',
    },
  };
  return (
    <div className={styles.container}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className={styles.header}>
        <h1 className={styles.title}>Ramy Radad</h1>
        <p className={styles.subtitle}>IT System Specialist</p>
      </header>
      <div className={styles.content}>
        <section className={styles.section}>
          <h2>About</h2>
          <p>
            Ramy is an IT System Specialist. His day-to-day work is hands-on IT support and system
            administration: Windows PCs, Microsoft 365 and the small problems that stop people from
            getting their work done. He publishes Technify to share fixes and explanations in plain language.
          </p>
        </section>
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
