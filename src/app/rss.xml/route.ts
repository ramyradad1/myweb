import { supabase } from '@/lib/supabase';
import { isPublicArticleStatus, SITE_URL } from '@/lib/seo';

export const revalidate = 600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  let itemsXml = '';
  let lastBuildDate = new Date().toUTCString();

  try {
    const { data } = await supabase
      .from('articles')
      .select('slug, title, metaDescription, category, author, publishedAt, status')
      .eq('status', 'published')
      .order('publishedAt', { ascending: false })
      .limit(50);

    const rows = (data || []).filter((r) => r.slug && r.title && isPublicArticleStatus(r.status));
    if (rows.length > 0 && rows[0].publishedAt) {
      const d = new Date(rows[0].publishedAt);
      if (!Number.isNaN(d.getTime())) lastBuildDate = d.toUTCString();
    }

    itemsXml = rows
      .map((row) => {
        const url = `${SITE_URL}/articles/${row.slug}`;
        const pub = row.publishedAt ? new Date(row.publishedAt) : new Date();
        const pubStr = Number.isNaN(pub.getTime()) ? new Date().toUTCString() : pub.toUTCString();
        const desc = (row.metaDescription || row.title || '').trim();
        return [
          '    <item>',
          `      <title>${escapeXml(String(row.title))}</title>`,
          `      <link>${escapeXml(url)}</link>`,
          `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
          `      <pubDate>${pubStr}</pubDate>`,
          row.category ? `      <category>${escapeXml(String(row.category))}</category>` : '',
          `      <description>${escapeXml(desc)}</description>`,
          '    </item>',
        ]
          .filter(Boolean)
          .join('\n');
      })
      .join('\n');
  } catch (err) {
    console.error('RSS feed error:', err);
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Technify — Practical Software, IT Support &amp; Security Guides</title>',
    `    <link>${SITE_URL}</link>`,
    '    <description>Plain-language guides on Windows, software, IT support, and online security by Technify Team.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600',
    },
  });
}
