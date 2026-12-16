/** Display names that are allowed to be indexed as category hubs. */
export const HUB_CATEGORY_NAMES = [
  'Software Guides',
  'IT Support',
  'Security & Privacy',
  'AI Tools',
  'News & Analysis',
  'Mobile',
  'Technology',
  'PC & Gaming',
  'Entertainment',
] as const;

/**
 * Fallback label when an article has no category stored. 'Technology' is
 * not a category on this site (it is not a hub and has no category page),
 * so it must never be shown on a card. 'Software Guides' is a real hub.
 */
export const FALLBACK_CATEGORY = 'Software Guides';

export function displayCategory(name?: string | null): string {
  const value = typeof name === 'string' ? name.trim() : '';
  return value || FALLBACK_CATEGORY;
}

/**
 * Names that already appear in navigation, footer, or old encoded URLs.
 * Used to emit explicit 301s. Any other legacy category path is handled
 * by middleware, which slugifies the segment the same way.
 */
const LEGACY_CATEGORY_NAMES = [
  ...HUB_CATEGORY_NAMES,
  'Software',
  'Cloud',
  'Technology',
];

const KNOWN_LABELS: Record<string, string> = {
  'security-privacy': 'Security & Privacy',
  'it-support': 'IT Support',
  'software-guides': 'Software Guides',
  'ai-tools': 'AI Tools',
  'news-analysis': 'News & Analysis',
  mobile: 'Mobile',
  'pc-gaming': 'PC & Gaming',
  entertainment: 'Entertainment',
  software: 'Software',
  cloud: 'Cloud',
  technology: 'Technology',
};

/**
 * Stable, hyphenated category slug.
 * "Security & Privacy" and "Security%20%26%20Privacy" both become "security-privacy".
 */
export function categorySlug(name: string): string {
  let value = name.trim();
  for (let i = 0; i < 2; i += 1) {
    try {
      const decoded = decodeURIComponent(value.replace(/\+/g, ' '));
      if (decoded === value) break;
      value = decoded;
    } catch {
      break;
    }
  }

  return value
    .replace(/&/g, ' ')
    .replace(/['']/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function categoryPath(name: string): string {
  return `/category/${categorySlug(name)}`;
}

export function categoryLabel(slugOrName: string): string {
  const slug = categorySlug(slugOrName);
  if (KNOWN_LABELS[slug]) return KNOWN_LABELS[slug];
  if (!slug) return slugOrName;
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function isHubCategory(nameOrSlug: string): boolean {
  const slug = categorySlug(nameOrSlug);
  return HUB_CATEGORY_NAMES.some((name) => categorySlug(name) === slug);
}

export function legacyCategoryRedirects(): {
  source: string;
  destination: string;
  statusCode: 301;
}[] {
  const seen = new Set<string>();
  const redirects: { source: string; destination: string; statusCode: 301 }[] = [];

  for (const name of LEGACY_CATEGORY_NAMES) {
    const destination = categoryPath(name);
    const sources = [
      `/category/${name}`,
      `/category/${name.toLowerCase()}`,
      `/category/${encodeURIComponent(name)}`,
      `/category/${encodeURIComponent(name.toLowerCase())}`,
    ];
    for (const source of sources) {
      // Next matches redirect sources without case sensitivity, so a rule
      // whose source is only a different case of the destination loops.
      if (!source || source.toLowerCase() === destination.toLowerCase() || seen.has(source)) continue;
      seen.add(source);
      redirects.push({ source, destination, statusCode: 301 });
    }
  }

  return redirects;
}
