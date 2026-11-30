import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// /llms-full.txt - every published guide as Markdown, generated live.
export async function GET() {
  const header = [
    '# Technify - full guide archive',
    '',
    '> Every published guide on technify.blog in Markdown, generated live from the content database.',
    '> Site index: https://technify.blog/llms.txt - Agent search: https://technify.blog/.well-known/search?q={query}',
    '> Guides are prepared with the help of AI writing tools, then checked against vendor documentation and public standards. Each guide lists its sources.',
    '',
  ].join('\n');

  const headers = {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=300',
  };

  const { data, error } = await supabase
    .from('articles')
    .select('title, slug, content, category, publishedAt, status')
    .eq('status', 'published')
    .order('publishedAt', { ascending: false });

  if (error || !data || data.length === 0) {
    return new Response(`${header}(No guides available right now.)\n`, { headers });
  }

  const parts = data.map((a) => {
    const date = a.publishedAt ? new Date(a.publishedAt as string).toISOString().slice(0, 10) : '';
    return [
      '---',
      '',
      `# ${a.title}`,
      '',
      `URL: https://technify.blog/articles/${a.slug}`,
      `Published: ${date}${a.category ? ` Â· Category: ${a.category}` : ''}`,
      '',
      (a.content || '').trim(),
      '',
    ].join('\n');
  });

  return new Response(`${header}\n${parts.join('\n')}`, { headers });
}
