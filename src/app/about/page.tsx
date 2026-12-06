import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About us, the author and editorial standards',
  description: 'Technify publishes practical guides on software, IT support and security, and tech news with named sources.',
  alternates: { canonical: 'https://technify.blog/about' },
};

export default function AboutPage() {
  return (
    <div>
      <section className={styles.pageHeader}>
        <h1 className={styles.title}>About Technify</h1>
        <p className={styles.subtitle}>Plain-language help for people who just want their computer, network and accounts to work.</p>
      </section>
      <div className="container">
        <section className={styles.section}>
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>What we publish</h2>
            <p>
              Technify covers three things: step-by-step fixes for Windows and everyday IT problems, security and privacy
              explainers (email authentication, VPNs, passwords, scams), and news about software and AI tools.
            </p>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.contentBlock}>
            <p>
              Independent, not affiliated with any other company named Technify.
            </p>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>About the author</h2>
            <p>
              <strong>Ramy Radad, IT System Specialist.</strong> Technify is written and run by Ramy Radad, who works in IT systems
              and writes these guides on software, IT support and security. You can reach him at{' '}
              <a href="mailto:ramyradad10@gmail.com">ramyradad10@gmail.com</a> or through the <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>How we write</h2>
            <p>
              Every article is written for readers, not copied from other sites. How-to steps are based on vendor documentation or
              hands-on checks, and we say when something depends on your version. News names its sources. If something is a rumor or
              a leak, we label it as one and do not present it as fact. Photos come from Unsplash or other licensed sources and are credited.
            </p>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>Corrections and contact</h2>
            <p>
              If a step does not work or a fact is wrong, tell us through the <Link href="/contact">contact page</Link> and we will fix it and
              update the article. Our <Link href="/privacy">privacy policy</Link> explains what data we collect, and our{' '}
              <Link href="/terms">terms</Link> explain how the site may be used.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
