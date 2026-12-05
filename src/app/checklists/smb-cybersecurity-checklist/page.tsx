import { Metadata } from 'next';
import Link from 'next/link';
import NewsletterForm from '@/components/NewsletterForm';
import ChecklistInteractive from './ChecklistInteractive';

export const metadata: Metadata = {
  title: 'Small Business Cybersecurity Checklist (Printable)',
  description:
    'A printable 10-step cybersecurity checklist for small businesses: two-factor authentication, password manager, updates, tested backups, email protection and a simple incident plan.',
  alternates: { canonical: 'https://technify.blog/checklists/smb-cybersecurity-checklist' },
};

// The 10 steps, in the same words and order as the guide
// "Small Business Cybersecurity Checklist: 10 Key Steps" (Nov 29, 2026).
// Do not add, drop or reorder steps here without updating the guide too.
const STEPS: { title: string; detail: string }[] = [
  {
    title: 'Turn on two-factor authentication everywhere it exists',
    detail: 'Start with email, your bank, your accounting tool, your domain registrar and cloud storage. Prefer an authenticator app or a security key over text messages.',
  },
  {
    title: 'Use a password manager',
    detail: 'Give every person their own login and a unique password for each account. A shared vault lets you share a login without sending it in chat.',
  },
  {
    title: 'Keep software and devices updated',
    detail: 'Turn on automatic updates for Windows or macOS, browsers, phones and office apps. Replace any device that no longer gets security updates.',
  },
  {
    title: 'Back up your data and test the restore',
    detail: 'Follow the 3-2-1 rule: three copies, on two different types of storage, with one copy offsite or offline. Once a quarter, restore a few files to make sure the backup works.',
  },
  {
    title: 'Protect your business email domain',
    detail: 'Set up SPF, DKIM and DMARC so criminals cannot easily send mail that looks like it comes from your domain.',
  },
  {
    title: 'Train people to spot phishing and payment fraud',
    detail: 'Check the sender address and hover over links before clicking. Never approve a sign-in request you did not start. Confirm any change to bank details or urgent payment request by calling a number you already have, not one in the message.',
  },
  {
    title: 'Give people only the access they need',
    detail: 'Use standard accounts for daily work and keep admin accounts for admin tasks. Review who has access to the accounting system, customer data and shared folders every few months.',
  },
  {
    title: 'Encrypt laptops and phones',
    detail: 'Turn on BitLocker on Windows Pro or Device Encryption where available, FileVault on a Mac, and a screen lock with a PIN on phones.',
  },
  {
    title: 'Have an offboarding checklist',
    detail: 'When someone leaves, disable their accounts the same day, remove them from shared vaults and folders, change shared passwords they knew, and collect company devices.',
  },
  {
    title: 'Write a one-page incident plan',
    detail: 'Decide ahead of time who to call if something goes wrong - who is in charge, who to tell (bank, insurer, customers where the law requires it), and how to isolate affected devices. Keep a printed copy.',
  },
];

export default function SmbChecklistPage() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: 800 }}>
      <h1>Small business cybersecurity checklist</h1>
      <p style={{ lineHeight: 1.7 }}>
        Ten steps, in order of impact, from our guide{' '}
        <Link href="/articles/small-business-cybersecurity-checklist">
          Small Business Cybersecurity Checklist: 10 Key Steps
        </Link>
        . Tick each step off as you do it. If you only have an afternoon: turn on two-factor authentication
        for email and banking, set up automatic updates, and check that a recent backup exists and is stored
        off the main network.
      </p>
      <ChecklistInteractive steps={STEPS} />
      <p style={{ marginTop: '2rem', lineHeight: 1.7 }}>
        Prefer a file?{' '}
        <a href="/checklists/smb-cybersecurity-checklist.md" download>
          Download the checklist as Markdown
        </a>
        . To save it as a PDF, use the Print button above and choose Save as PDF in your browser.
      </p>
      <section style={{ marginTop: '2.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
        <h2>Get new guides by email</h2>
        <p>The checklist above is free on this page - no email needed. If you want new guides by email, subscribe below. No spam, unsubscribe any time.</p>
        <NewsletterForm />
      </section>
      <p style={{ marginTop: '2rem' }}>
        Need this done for your business? See <Link href="/services">IT services for small businesses</Link>.
      </p>
    </div>
  );
}
