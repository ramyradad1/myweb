import Link from 'next/link';

// Shown only on the SMB guides where a service is the natural next step.
// Slugs are the live article slugs on technify.blog. Anything not listed
// here gets no box at all.
const SMB_CTAS: Record<string, { service: string; title: string; body: string }> = {
  'spf-dkim-dmarc-explained-small-business-email': {
    service: 'email-auth',
    title: 'Need SPF, DKIM and DMARC set up for your business?',
    body: 'Technify sets up email authentication for small businesses in Saudi Arabia and the Gulf - usually remotely, with a quote before any work starts.',
  },
  'small-business-cybersecurity-checklist': {
    service: 'security-checkup',
    title: 'Want this checklist done for your business?',
    body: 'A practical security checkup - routers, passwords, two-factor authentication and exposed accounts - with a plain-language list of fixes.',
  },
  'entra-connect-health-breach-what-admins-should-check': {
    service: 'm365-entra',
    title: 'Need a Microsoft 365 admin to check this for you?',
    body: 'Entra ID administration, MFA and passkey rollouts, and security reviews for small businesses - with a quote before any work starts.',
  },
  'backup-3-2-1-rule-cloud-backup-guide': {
    service: 'backup',
    title: 'Want a 3-2-1 backup plan that is actually tested?',
    body: 'Technify sets up tested backups for small businesses, so a failed drive or ransomware does not become a lost business.',
  },
  'how-to-secure-home-travel-router': {
    service: 'security-checkup',
    title: 'Want your router and network checked properly?',
    body: 'A practical review of routers, passwords and exposed accounts for a home office or small business - with a quote before any work starts.',
  },
};

export default function ServiceCta({ slug }: { slug: string }) {
  const cta = SMB_CTAS[slug];
  if (!cta) return null;

  return (
    <aside
      style={{
        border: '1px solid var(--border)',
        background: 'var(--background-secondary)',
        borderRadius: 12,
        padding: '1.5rem',
        margin: '2rem 0',
      }}
    >
      <h3 style={{ marginTop: 0 }}>{cta.title}</h3>
      <p style={{ color: 'var(--foreground-secondary)' }}>{cta.body}</p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Link className="btn btn-primary" href={`/services?service=${cta.service}#quote`}>
          Request a quote
        </Link>
        <Link className="btn" href="/services">
          See all services
        </Link>
      </div>
    </aside>
  );
}
