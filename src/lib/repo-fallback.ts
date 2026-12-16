import { readFile } from 'fs/promises';
import path from 'path';

// Temporary fallback (Sebastian decision, 13 Dec 2026): render these repo
// articles only when the slug is absent from Supabase, while publisher
// access is repaired. Supabase always wins. Remove this file and its two
// call sites once the articles are inserted into Supabase.
export const REPO_FALLBACK_SLUGS = [
  'free-vpn-safety-checklist',
  'best-free-antivirus-windows-2026',
  'password-manager-vs-browser-built-in',
  'best-password-managers-2026',
  'best-free-vpn-2026',
  'nordvpn-vs-expressvpn-2026',
  'vite-dev-server-flaw-cve-2026-140097-what-to-do',
  'nemesiis-iis-flaw-what-to-do',
  'ledger-taproot-flaw-move-funds',
  'teamviewer-critical-flaw-update',
  'eve-online-data-breach-what-to-do',
  'fortimanager-flaw-exploited-what-to-do',
  'exchange-owa-zero-day-mitigation',
  'hcp-terraform-breach-what-to-do',
  'how-to-check-if-your-email-was-in-a-data-breach',
  'windows-11-privacy-settings-to-change-first',
  'mailbird-installer-malware-update',
  'softseal-microsoft-365-spoofing',
  'best-backup-software-for-home-users-2026',
  'zotero-mcp-malware-pin-version',
  'akira-ransomware-disrupted',
  'bitlocker-vs-veracrypt-which-encryption',
  'how-to-secure-your-google-account-2026',
  'ios-27-3-update-security-fixes',
  'phone-slow-after-update-fixes',
  'vmware-vcenter-flaw-exploited-patch',
  'onlyoffice-workspace-flaw-upgrade',
  'citrix-netscaler-flaws-patch',
  'deutz-serdia-update-malware',
  'trend-micro-partner-portal-breach',
  'gemini-decision-2-nemotron-decision',
  'claude-code-voice-conversations',
  'galaxy-s27-pro-leak-camera-design',
  'gta-6-pc-unofficial-port-rtx-5080',
  'huawei-mate-80-pro-max-rumor-specs',
  'narnia-magicians-nephew-trailer-aslan',
  'avengers-doomsday-dune-presale-record',
  'hunt-for-gollum-teaser-trailer',
];

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { meta: {} as Record<string, string | string[]>, body: raw };
  const meta: Record<string, string | string[]> = {};
  let listKey: string | null = null;
  for (const line of match[1].split('\n')) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      (meta[listKey] as string[]).push(item[1].trim());
      continue;
    }
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (!kv) continue;
    const value = kv[2].trim().replace(/^"|"$/g, '');
    if (value === '') {
      meta[kv[1]] = [];
      listKey = kv[1];
    } else {
      meta[kv[1]] = value;
      listKey = null;
    }
  }
  return { meta, body: raw.slice(match[0].length) };
}

export async function loadRepoFallbackArticle(slug: string) {
  if (!REPO_FALLBACK_SLUGS.includes(slug)) return null;
  try {
    const raw = await readFile(
      path.join(process.cwd(), 'content', 'articles', `${slug}.md`),
      'utf8'
    );
    const { meta, body } = parseFrontmatter(raw);
    const date = typeof meta.date === 'string' ? meta.date : '2026-12-13';
    return {
      slug,
      title: meta.title,
      metaDescription: meta.metaDescription,
      content: body,
      category: meta.category,
      tags: Array.isArray(meta.tags) ? meta.tags : [],
      author: meta.author,
      heroImage: meta.hero,
      heroCredit: meta.heroCredit,
      status: 'published',
      publishedAt: `${date}T00:00:00.000Z`,
      createdAt: `${date}T00:00:00.000Z`,
      updatedAt: `${typeof meta.lastUpdated === 'string' ? meta.lastUpdated : date}T00:00:00.000Z`,
    };
  } catch {
    return null;
  }
}
