import { NextRequest, NextResponse } from 'next/server';
import { categorySlug } from '@/lib/categories';

// Markdown negotiation for articles, plus 301s from legacy category URLs
// (URL-encoded names with spaces or "&") onto hyphenated slugs.
// Next.js 16 renamed the middleware file convention to proxy.
export const config = {
  matcher: ['/articles/:slug', '/category/:name'],
};

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/category/')) {
    const raw = pathname.slice('/category/'.length);
    const slug = categorySlug(raw);
    if (slug && raw !== slug) {
      const url = req.nextUrl.clone();
      url.pathname = `/category/${slug}`;
      return NextResponse.redirect(url, 301);
    }
    return NextResponse.next();
  }

  const accept = req.headers.get('accept') || '';
  if (accept.includes('text/markdown')) {
    const url = req.nextUrl.clone();
    url.pathname = `/md${url.pathname}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}
