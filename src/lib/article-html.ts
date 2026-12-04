import { categoryToSlug } from './categories';

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Rewrite in-body category links onto the hyphenated slug. */
export function rewriteCategoryHref(href: string): string {
  const match = href.match(/^(https?:\/\/(?:www\.)?technify\.(?:blog|space))?(\/category\/)([^?#]*)(.*)$/i);
  if (!match) return href;
  const slug = categoryToSlug(match[3]);
  if (!slug) return href;
  const origin = match[1] ? 'https://technify.blog' : '';
  return `${origin}/category/${slug}${match[4] || ''}`;
}

/**
 * The page already has one h1. Demote any markdown h1, fill empty image alts,
 * and point category links at the canonical slug.
 */
export function prepareArticleHtml(html: string, imageAlt: string): string {
  let out = html.replace(/<h1(\s[^>]*)?>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>');
  const alt = escapeHtmlAttr(imageAlt.trim() || 'Technify article image');
  out = out.replace(/<img\b([^>]*?)>/gi, (tag, attrs: string) => {
    const altMatch = attrs.match(/\balt\s*=\s*(["'])([^"']*)\1/i);
    if (altMatch && altMatch[2].trim()) return tag;
    if (altMatch) {
      return `<img${attrs.replace(/\balt\s*=\s*(["'])[^"']*\1/i, `alt="${alt}"`)}>`;
    }
    return `<img alt="${alt}"${attrs}>`;
  });
  out = out.replace(/href\s*=\s*(["'])([^"']+)\1/gi, (full, quote: string, href: string) => {
    const rewritten = rewriteCategoryHref(href);
    if (rewritten === href) return full;
    return `href=${quote}${rewritten}${quote}`;
  });
  return out;
}
