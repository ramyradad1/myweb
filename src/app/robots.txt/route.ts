import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

// robots.txt with Content Signals (contentsignals.org):
// search=yes, ai-input=yes (AI answers may cite/link), ai-train=no - the site owner's decision, Dec 1 2026.
export function GET() {
  const body = [
    'User-Agent: *',
    'Allow: /',
    'Allow: /articles/',
    'Allow: /category/',
    'Allow: /about',
    'Allow: /contact',
    'Allow: /privacy',
    'Allow: /terms',
    'Disallow: /admin/',
    'Disallow: /api/cron/',
    'Disallow: /api/indexnow/',
    'Content-Signal: search=yes, ai-input=yes, ai-train=no',
    '',
    'Host: https://technify.blog',
    'Sitemap: https://technify.blog/sitemap.xml',
    '',
  ].join('\n');

  return new NextResponse(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
