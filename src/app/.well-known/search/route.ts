import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// /.well-known/search?q= - keyword search over published guides (Search for Agents convention).
// Read-only: this endpoint only reads public content and never writes to the database.
const RATE_LIMIT = 30;
const WINDOW_MS = 60_000;
const buckets = new Map<string, { count: number; reset: number }>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now > b.reset) {
    buckets.set(key, { count: 1, reset: now + WINDOW_MS });
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) {
        if (now > v.reset) buckets.delete(k);
      }
    }
    return false;
  }
  b.count += 1;
  return b.count > RATE_LIMIT;
}

type Row = {
  title?: string;
  slug?: string;
  metaDescription?: string;
  content?: string;
  category?: string;
  publishedAt?: string;
};

function scoreArticle(a: Row, terms: string[]): number {
  const title = (a.title || '').toLowerCase();
  const desc = (a.metaDescription || '').toLowerCase();
  const content = (a.content || '').toLowerCase();
  let s = 0;
  for (const t of terms) {
    if (title.includes(t)) s += 5;
    if (desc.includes(t)) s += 2;
    if (content) s += Math.min(content.split(t).length - 1, 5);
  }
  return s;
}

export async function GET(req: Request) {
  const headers = {
    'Content-Type': 'text/markdown; charset=utf-8',
    'Cache-Control': 'no-store',
  };

  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  if (isRateLimited(ip)) {
    return new Response(
      '# Rate limit exceeded\n\nThis endpoint allows 30 requests per minute per client. Try again in a minute.\n',
      { status: 429, headers }
    );
  }

  const url = new URL(req.url);
  const q = (url.searchParams.get('q') || '').trim();

  if (!q) {
    return new Response(
      '# Technify search\n\nPass a query with ?q=your+keywords. Returns the top 5 matching guides as Markdown. Read-only; nothing here modifies the site.\n',
      { headers }
    );
  }

  const { data, error } = await supabase
    .from('articles')
    .select('title, slug, metaDescription, content, category, publishedAt, status')
    .eq('status', 'published');

  if (error || !data) {
    return new Response(
      '# Search unavailable\n\nThe content index could not be reached. Please try again later.\n',
      { status: 502, headers }
    );
  }

  const terms = q.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 1);

  const ranked = (data as Row[])
    .map((a) => ({ a, s: scoreArticle(a, terms) }))
    .filter((r) => r.s > 0)
    .sort((x, y) => y.s - x.s)
    .slice(0, 5);

  if (ranked.length === 0) {
    return new Response(
      `# Search results for: "${q}"\n\nNo matching guides found on technify.blog. Try broader keywords, or fetch https://technify.blog/llms-full.txt for every guide in Markdown.\n`,
      { headers }
    );
  }

  const max = ranked[0].s;
  const parts = ranked.map(({ a, s }) => {
    const rel = (s / max).toFixed(3);
    const date = a.publishedAt ? new Date(a.publishedAt).toISOString().slice(0, 10) : '';
    return [
      `## articles/${a.slug}.md (score: ${rel})`,
      '',
      `# ${a.title}`,
      '',
      `${date ? `Published: ${date} - ` : ''}${a.category || ''}`.trim(),
      '',
      (a.metaDescription || '').trim(),
      '',
      `Full guide: https://technify.blog/articles/${a.slug} (Markdown: send header "Accept: text/markdown")`,
    ].join('\n');
  });

  const body = `# Search results for: "${q.replace(/"/g, '\\"')}"\n\n${parts.join('\n\n---\n\n')}\n`;
  return new Response(body, { headers });
}
