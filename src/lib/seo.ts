export const SITE_URL = 'https://technify.blog';

export const SITE_OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: 'Technify, practical software, IT support and security guides',
} as const;

export const PUBLISHER_LOGO = {
  '@type': 'ImageObject' as const,
  url: `${SITE_URL}/favicon.ico`,
  width: 256,
  height: 256,
};

const SAME_INSTANT_MS = 60_000;

export function absoluteUrl(value: string | null | undefined, fallbackPath = '/opengraph-image'): string {
  const raw = (value || '').trim();
  if (!raw) return `${SITE_URL}${fallbackPath}`;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith('//')) return `https:${raw}`;
  return `${SITE_URL}${raw.startsWith('/') ? raw : `/${raw}`}`;
}

export function isRamyRadad(author: string | null | undefined): boolean {
  return /^ramy radad\b/i.test((author || '').trim());
}

export function personAuthor(author: string | null | undefined) {
  const name = (author || '').trim() || 'Technify Editorial';
  if (isRamyRadad(name)) {
    return {
      '@type': 'Person' as const,
      name: 'Ramy Radad',
      jobTitle: 'IT System Specialist',
      url: `${SITE_URL}/author/ramy-radad`,
    };
  }
  return { '@type': 'Person' as const, name };
}

export function metadataAuthors(author: string | null | undefined): { name: string; url?: string }[] {
  const person = personAuthor(author);
  return [{ name: person.name, ...('url' in person && person.url ? { url: person.url } : {}) }];
}

function parseTimestamp(value: unknown): Date | null {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date;
  }
  return null;
}

/**
 * datePublished is the original publication time.
 * dateModified is a later timestamp only when the row actually has one:
 * an updatedAt/updated_at/modifiedAt field, or a publishedAt that the content
 * refresher moved forward while createdAt stayed put.
 * When nothing has changed, the two values are equal.
 */
export function articleTimestamps(row: Record<string, unknown>): { published: string; modified: string } {
  const publishedAt = parseTimestamp(row.publishedAt ?? row.published_at);
  const createdAt = parseTimestamp(row.createdAt ?? row.created_at);
  const explicit = [
    row.updatedAt,
    row.updated_at,
    row.modifiedAt,
    row.modified_at,
    row.dateModified,
    row.lastModified,
    row.lastUpdated,
  ]
    .map(parseTimestamp)
    .find((date): date is Date => date instanceof Date);

  const published = publishedAt || createdAt || explicit || new Date();

  if (explicit && explicit.getTime() - published.getTime() > SAME_INSTANT_MS) {
    return { published: published.toISOString(), modified: explicit.toISOString() };
  }

  if (createdAt && publishedAt && publishedAt.getTime() - createdAt.getTime() > SAME_INSTANT_MS) {
    return { published: createdAt.toISOString(), modified: publishedAt.toISOString() };
  }

  return { published: published.toISOString(), modified: published.toISOString() };
}

export function isPublicArticleStatus(status: unknown): boolean {
  if (typeof status !== 'string' || status.trim() === '') return true;
  const normalized = status.trim().toLowerCase();
  return normalized !== 'draft' && normalized !== 'archived' && normalized !== 'deleted';
}

export function articleOgImage(slug: string, version: string, alt: string) {
  return {
    url: `${SITE_URL}/articles/${slug}/opengraph-image?v=${encodeURIComponent(version)}`,
    width: 1200,
    height: 630,
    alt,
  };
}
