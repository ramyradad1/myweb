/** Indexable category hubs. Other category pages stay noindex. */
export const HUB_CATEGORIES = [
  'Software Guides',
  'IT Support',
  'Security & Privacy',
  'AI Tools',
  'News & Analysis',
] as const;

/**
 * Stable, hyphenated category slug.
 * "Security & Privacy" and "Security%20%26%20Privacy" both become "security-privacy".
 */
export function categoryToSlug(name: string): string {
  let decoded = name.trim();
  for (let i = 0; i < 2; i++) {
    try {
      const next = decodeURIComponent(decoded.replace(/\+/g, ' '));
      if (next === decoded) break;
      decoded = next;
    } catch {
      break;
    }
  }
  return decoded
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function categoryPath(name: string): string {
  const slug = categoryToSlug(name);
  return slug ? `/category/${slug}` : '/articles';
}

export function isHubCategory(name: string): boolean {
  return (HUB_CATEGORIES as readonly string[]).includes(name);
}

/** Display names used on the site. Keeps slug resolution working if the database is briefly unavailable. */
const KNOWN_CATEGORIES = [
  ...HUB_CATEGORIES,
  'Software',
  'Cloud',
  'Technology',
];

export function categoryNameFromSlug(slug: string): string | null {
  const normalized = categoryToSlug(slug);
  return KNOWN_CATEGORIES.find((name) => categoryToSlug(name) === normalized) ?? null;
}
