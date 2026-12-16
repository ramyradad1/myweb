import Link from 'next/link';
import styles from './Footer.module.css';
import NewsletterForm from './NewsletterForm';
import { categoryPath } from '@/lib/categories';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <h3 className={styles.brandTitle}>
              <span className={styles.brandIcon}>⚡</span> Technify
            </h3>
            <p className={styles.brandDesc}>
              Practical guides on software, IT support and security, plus tech and AI news with sources named.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.columnTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/articles">Latest articles</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/search">Search</Link></li>
              <li><Link href="/checklists/smb-cybersecurity-checklist">SMB cybersecurity checklist</Link></li>
              <li><Link href="/tools/vpn-comparison">VPN comparison tool</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/affiliate-disclosure">Affiliate Disclosure</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className={styles.columnTitle}>Categories</h4>
            <ul className={styles.linkList}>
              <li><Link href={categoryPath('Software Guides')}>Software Guides</Link></li>
              <li><Link href={categoryPath('IT Support')}>IT Support</Link></li>
              <li><Link href={categoryPath('Security & Privacy')}>Security &amp; Privacy</Link></li>
              <li><Link href={categoryPath('AI Tools')}>AI Tools</Link></li>
              <li><Link href={categoryPath('News & Analysis')}>News &amp; Analysis</Link></li>
              <li><Link href={categoryPath('Mobile')}>Mobile</Link></li>
              <li><Link href={categoryPath('Technology')}>Technology</Link></li>
              <li><Link href={categoryPath('PC & Gaming')}>PC &amp; Gaming</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className={styles.columnTitle}>Newsletter</h4>
            <p className={styles.newsletterDesc}>New guides by email. No spam, unsubscribe any time.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Technify </p>

        </div>
      </div>
    </footer>
  );
}
