import { NextRequest, NextResponse } from 'next/server';
import { categoryToSlug } from '@/lib/categories';

// Markdown negotiation for articles, and 301s from old category URLs
// (encoded names with spaces or "&") onto hyphenated slugs.
export const config = {
  matcher: ['/articles/:slug', '/category/:path*'],
};

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/category/')) {
    const raw = pathname.slice('/category/'.length);
    const slug = categoryToSlug(raw);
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
