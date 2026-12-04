const UPDATED_KEYS = [
  'updatedAt',
  'updated_at',
  'modifiedAt',
  'modified_at',
  'dateModified',
  'lastUpdated',
  'lastModified',
] as const;

const NAMED_DATE =
  '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\s+\\d{1,2},\\s+\\d{4}';

const CONTENT_UPDATED = new RegExp(
  `(?:last\\s+updated|updated(?:\\s+on)?|date\\s+modified)\\s*[:\\-]?\\s*(${NAMED_DATE}|\\d{4}-\\d{2}-\\d{2})`,
  'i',
);

const ONE_HOUR = 60 * 60 * 1000;

export function parseDate(value: unknown): Date | null {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  const named = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/);
  if (named) {
    const date = new Date(`${named[1]} ${named[2]}, ${named[3]} 00:00:00 UTC`);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const date = new Date(`${trimmed}T00:00:00Z`);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  const date = new Date(trimmed);
  return Number.isNaN(date.getTime()) ? null : date;
}

function utcDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export interface ArticleDateInput {
  publishedAt?: unknown;
  createdAt?: unknown;
  content?: unknown;
  [key: string]: unknown;
}

/**
 * datePublished is the original publish time.
 * dateModified is a later real update when the row or the article text has one.
 * When nothing was updated, the two values stay equal.
 */
export function articleDates(row: ArticleDateInput, now = Date.now()): { published: Date; modified: Date } {
  const publishedAt = parseDate(row.publishedAt);
  const createdAt = parseDate(row.createdAt);
  let published = publishedAt ?? createdAt ?? new Date(now);
  let modified = new Date(published.getTime());

  if (
    createdAt &&
    publishedAt &&
    publishedAt.getTime() - createdAt.getTime() > ONE_HOUR
  ) {
    published = createdAt;
    modified = publishedAt;
  }

  for (const key of UPDATED_KEYS) {
    const updated = parseDate(row[key]);
    if (updated && updated.getTime() > modified.getTime()) {
      modified = updated;
    }
  }

  if (typeof row.content === 'string') {
    const match = row.content.match(CONTENT_UPDATED);
    if (match) {
      const updated = parseDate(match[1]);
      const horizon = now + 24 * ONE_HOUR;
      if (
        updated &&
        updated.getTime() <= horizon &&
        utcDay(updated) > utcDay(modified)
      ) {
        modified = updated;
      }
    }
  }

  if (modified.getTime() < published.getTime()) {
    modified = new Date(published.getTime());
  }

  return { published, modified };
}

export function sameUtcDay(a: Date, b: Date): boolean {
  return utcDay(a) === utcDay(b);
}
