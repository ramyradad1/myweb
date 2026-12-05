import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';
import LeadForm from './LeadForm';

export const metadata: Metadata = {
  title: 'IT Services for Small Businesses',
  description:
    'Hands-on IT help from Ramy Radad, IT System Specialist: Microsoft 365 and Entra administration, email authentication, security checkups, Windows support and backup setup for small businesses in Saudi Arabia and the Gulf.',
  alternates: { canonical: 'https://technify.blog/services' },
};

const WHATSAPP =
  'https://wa.me/201030769960?text=' +
  encodeURIComponent('Hi Ramy, I found the Technify services page. I need help with: ');

export default function ServicesPage() {
  return (
    <div>
      <section className={styles.pageHeader}>
        <h1 className={styles.title}>IT services for small businesses</h1>
        <p className={styles.subtitle}>
          Technify is run by Ramy Radad, an IT system specialist. The same hands-on work behind the guides on this site is
          available as a service for small businesses and home offices.
        </p>
        <a className={styles.cta} href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          Message on WhatsApp
        </a>
      </section>
      <div className="container">
        <section className={styles.section}>
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>What I can help with</h2>
            <ul className={styles.list}>
              <li>
                <strong>Microsoft 365 and Entra ID administration.</strong> Account and license management, MFA and passkey
                rollouts, guest access reviews, and security defaults done properly.
              </li>
              <li>
                <strong>Email authentication.</strong> SPF, DKIM and DMARC setup so your business email reaches inboxes and
                attackers cannot spoof your domain.
              </li>
              <li>
                <strong>Security checkups.</strong> A practical review of routers, passwords, two-factor authentication and
                exposed accounts, with a plain-language list of fixes.
              </li>
              <li>
                <strong>Backup setup.</strong> A 3-2-1 backup plan that is actually tested, so a failed drive or ransomware
                does not become a lost business.
              </li>
              <li>
                <strong>Windows support.</strong> Setup, cleanup and troubleshooting for Windows 10 and 11 PCs, small office
                networks and Wi-Fi problems.
              </li>
            </ul>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>Who this is for</h2>
            <p>
              Small businesses and home offices in Saudi Arabia and the Gulf. Most work is done remotely; on-site visits are
              arranged case by case. If your problem is not in the list above, ask anyway - if I cannot fix it, I will say so
              and point you to someone who can.
            </p>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>How it works</h2>
            <p>
              1. Message me on WhatsApp and describe the problem in a sentence or two. 2. I reply with what it takes, how
              long, and a quote before any work starts. 3. You approve, the work gets done, and you get a short summary of
              what changed. No surprise charges.
            </p>
            <p>
              Prefer email? Use the <Link href="/contact">contact page</Link>. The guides on this site, like the{' '}
              <Link href="/articles/small-business-cybersecurity-checklist">small business cybersecurity checklist</Link> and
              the <Link href="/articles/spf-dkim-dmarc-explained-small-business-email">email authentication guide</Link>, show
              how I work before you spend anything.
            </p>
            <a className={styles.cta} href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Message on WhatsApp
            </a>
          </div>
        </section>
        <section className={styles.section} id="quote">
          <div className={styles.contentBlock}>
            <h2 className={styles.sectionTitle}>Request a quote</h2>
            <p>
              Fill in the form and Ramy replies with what it takes, how long, and a quote before any work
              starts. No surprise charges. Prefer to talk first? The WhatsApp button above still works.
            </p>
            <LeadForm />
          </div>
        </section>
      </div>
    </div>
  );
}
