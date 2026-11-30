import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Markdown version of a single article. Reached only through middleware
// when the request's Accept header includes text/markdown.
const AGENT_BLOCK = [
  'agent:',
  '  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."',
  '  endpoint: "https://technify.blog/.well-known/search?q={query}"',
  '  method: "GET"',
  '  documentation: "https://technify.blog/llms.txt"',
].join('\n');

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const { data, error } = await supabase
    .from('articles')
    .select('title, slug, content, category, author, sourceUrl, publishedAt, status')
    .eq('slug', slug)
    .limit(1)
    .single();

  if (error || !data || data.status !== 'published') {
    return new Response('# Not found\n\nThere is no published guide with this address.\n', {
      status: 404,
      headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    });
  }

  const pubDate = data.publishedAt ? new Date(data.publishedAt as string) : null;
  const dateStr = pubDate ? pubDate.toISOString().slice(0, 10) : '';
  const canonical = `https://technify.blog/articles/${data.slug}`;

  const frontmatter = [
    '---',
    AGENT_BLOCK,
    `title: "${String(data.title || '').replace(/"/g, '\\"')}"`,
    dateStr ? `date: "${dateStr}"` : null,
    `canonical: "${canonical}"`,
    data.sourceUrl ? `source: "${data.sourceUrl}"` : null,
    '---',
  ].filter(Boolean).join('\n');

  const header = [
    '',
    `# ${data.title}`,
    '',
    `Published: ${dateStr || 'recently'} - Author: ${data.author || 'Ramy Radad, IT System Specialist'} - Category: ${data.category || 'Guides'}`,
    `Canonical URL: ${canonical}`,
    '',
  ].join('\n');

  const footer = [
    '',
    '---',
    '',
    '*This guide was prepared with the help of AI writing tools, then checked against vendor documentation and public standards. Sources are listed in the Sources section above. (c) Technify - https://technify.blog*',
    '',
  ].join('\n');

  const body = String(data.content || '').trim();

  return new Response(`${frontmatter}\n${header}${body}${footer}`, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'Vary': 'Accept',
    },
  });
}
