import { Metadata } from 'next';
import Link from 'next/link';
import VpnComparisonTool from '@/components/VpnComparisonTool';
import { VPN_ARTICLE_SLUG, VPN_CHECKED_ON } from '@/lib/vpn-plans';

export const metadata: Metadata = {
  title: 'Free VPN Comparison Tool (2026)',
  description:
    'Compare five free VPN plans - Windscribe, PrivadoVPN, hide.me, Proton VPN and TunnelBear - on data, devices, locations and sign-up. Figures checked on December 5, 2026.',
  alternates: { canonical: 'https://technify.blog/tools/vpn-comparison' },
};

export default function VpnComparisonPage() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1>Free VPN comparison tool</h1>
      <p style={{ maxWidth: 720, lineHeight: 1.7 }}>
        Five free VPN plans compared from their own pages: data limits, devices and server locations for
        Windscribe, PrivadoVPN, hide.me, Proton VPN and TunnelBear. Checked on {VPN_CHECKED_ON}. Use the
        filters to narrow it down, or answer three questions for a recommendation.
      </p>
      <VpnComparisonTool />
      <p style={{ marginTop: '2rem' }}>
        Read the full comparison:{' '}
        <Link href={`/articles/${VPN_ARTICLE_SLUG}`}>Top 5 Free VPN Plans Compared: What You Actually Get (2026)</Link>
      </p>
    </div>
  );
}
