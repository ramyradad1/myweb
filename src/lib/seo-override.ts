// Temporary SEO overrides (Ramy order 13 Dec 2026 17:07): title/meta/FAQ/
// update-date for high-impression zero-click pages while Supabase publisher
// access is repaired (401). Remove this file and its call site in
// src/app/articles/[slug]/page.tsx once the values are written to Supabase.
// Spec: ~/workspace/seo-technify-clicks-urgent-2026-12-13.md (skills:
// seo-specialist + seo-content-writer + schema-markup).
export const SEO_OVERRIDES: Record<
  string,
  {
    title: string;
    metaDescription: string;
    updatedAt?: string;
    faq?: { q: string; a: string }[];
    contentReplacements?: [string, string][];
  }
> = {
  'bitwarden-vs-1password-which-password-manager': {
    title: '1Password vs Bitwarden (2026): Which Should You Use?',
    metaDescription:
      'Bitwarden is free forever; 1Password starts at $2.99/month. Compare 2026 pricing, security, Watchtower, Travel Mode and recovery before you choose.',
    updatedAt: '2026-12-13T00:00:00.000Z',
    faq: [
      {
        q: 'Does Bitwarden have a free plan?',
        a: 'Yes. Bitwarden free includes unlimited passwords on unlimited devices with sync and no time limit. 1Password has no free plan, only a 14-day trial.',
      },
      {
        q: 'Which is cheaper, Bitwarden or 1Password?',
        a: 'Bitwarden Premium is $1.65/month billed annually; 1Password Individual starts at $2.99/month. Bitwarden Families is $3.99/month for 6 people versus 1Password Families from $4.49/month for 5.',
      },
      {
        q: 'Is Bitwarden open source?',
        a: 'Yes, Bitwarden application code is public on GitHub and it offers self-hosting. 1Password is closed source and adds a 34-character Secret Key on new devices.',
      },
      {
        q: 'What does 1Password do better?',
        a: '1Password Watchtower automatically flags weak, reused and leaked passwords, Travel Mode hides selected vaults, and recovery uses an Emergency Kit plus admin-assisted recovery on family and team plans.',
      },
      {
        q: 'Which should you choose in 2026?',
        a: 'Choose Bitwarden for free unlimited use, lowest price, open source or self-hosting. Choose 1Password for smoother apps, automatic breach alerts, Travel Mode and easier recovery.',
      },
    ],
  },
  'do-you-need-antivirus-windows-11-defender-enough': {
    title: 'Windows 11 Defender: Is Paid Antivirus Worth It?',
    metaDescription:
      'Defender scored 6/6 in AV-TEST. See when Windows 11 built-in antivirus is enough, and when a paid suite is actually worth paying for.',
    updatedAt: '2026-12-13T00:00:00.000Z',
  },
  'post-quantum-encryption-vpn-what-changed-december-2026': {
    title: 'Post-Quantum VPN: What Changed in December 2026',
    metaDescription:
      'The NSA accelerated post-quantum migration on Dec 2, 2026. What VPN users should check now, and what can safely wait.',
    updatedAt: '2026-12-13T00:00:00.000Z',
  },
  'windows-365-admin-assistant-should-you-turn-it-on': {
    title: 'Windows 365 Admin Assistant: Turn It On?',
    metaDescription:
      'Should you turn on Windows 365 Admin Assistant? It is on by default for Cloud PC admins. See what it checks, what it cannot change, and how to test it.',
    updatedAt: '2026-12-13T00:00:00.000Z',
  },
  'renew-expired-entra-app-registration-certificate': {
    title: 'Entra App Certificate Expired? Renew It',
    metaDescription:
      'Entra app registration certificate expired? Renew it safely: add the new certificate, update the app, verify the Key ID, then remove the old one.',
    updatedAt: '2026-12-13T00:00:00.000Z',
    contentReplacements: [
      ['Last updated: December 9, 2026', 'Last updated: December 13, 2026'],
    ],
  },
  'fix-aadsts7000222-client-secret-expired': {
    title: 'AADSTS7000222 Fix: Expired Client Secret',
    metaDescription:
      'Fix AADSTS7000222 in Entra: create a new client secret, update the app, verify sign-in, then delete the expired secret safely.',
    updatedAt: '2026-12-14',
  },
  'fix-no-internet-secured-windows-11': {
    title: 'No Internet, Secured on Windows 11? Fix It',
    metaDescription:
      'Windows 11 Wi-Fi says No Internet, Secured? Run these checks in order, from restart and DNS to resetting the network stack.',
    updatedAt: '2026-12-14',
  },
  'aadsts7000215-invalid-client-secret-provided': {
    title: 'AADSTS7000215: Invalid Client Secret Provided, How to Fix It',
    metaDescription:
      'AADSTS7000215 means the secret your app sent is not the value Entra holds for that app. Check the ID-versus-value mistake, a bad copy, or the wrong app.',
    contentReplacements: [
      [
        'listed an invalid or expired secret and special characters in the value, and suggested generating a new secret.',
        'listed an invalid or expired secret and special characters in the value, and suggested generating a new secret. If the secret has expired instead, [fix AADSTS7000222](/articles/fix-aadsts7000222-client-secret-expired).',
      ],
    ],
  },
  'vpn-vs-tailscale-mesh-remote-access': {
    title: 'VPN vs Tailscale-Style Mesh for Remote Access: Setup, Who Sees Traffic, and Prices',
    metaDescription:
      'A traditional VPN routes traffic through a company server. A Tailscale-style mesh links devices directly. Compare setup, traffic visibility, and prices.',
    contentReplacements: [
      [
        'explains the tunnel in plain terms.',
        'explains the tunnel in plain terms. For the accounts behind those sign-ins, see <a href="/articles/bitwarden-vs-1password-which-password-manager">1Password vs Bitwarden 2026</a>.',
      ],
    ],
  },
};
