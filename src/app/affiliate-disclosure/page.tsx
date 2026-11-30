import { Metadata } from 'next';
import styles from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure',
  description: 'How Technify handles affiliate links and sponsored content: what is disclosed, how links are marked, and how it affects our recommendations.',
  alternates: {
    canonical: 'https://technify.space/affiliate-disclosure',
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Affiliate Disclosure</h1>
        <p className={styles.subtitle}>Last updated: November 30, 2026</p>
      </header>

      <div className={styles.content}>
        <section className={styles.section}>
          <h2>Where things stand today</h2>
          <p>
            Technify does not currently use affiliate links and does not publish paid or sponsored articles.
            Every guide is written to help the reader, not to sell a product.
          </p>
        </section>

        <section className={styles.section}>
          <h2>If that changes</h2>
          <p>
            Some guides may later include affiliate links. If you buy through one, Technify may earn a
            commission at no extra cost to you. When that happens we will:
          </p>
          <ul>
            <li>Say so clearly at the top of the article that contains the links.</li>
            <li>Mark affiliate links with the rel attributes nofollow and sponsored, as Google asks.</li>
            <li>Keep our recommendations based on how well a product does the job, not on the commission.</li>
            <li>Label any sponsored content as sponsored.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Questions</h2>
          <p>
            Write to us through the <a href="/contact">contact page</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
