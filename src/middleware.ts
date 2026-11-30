import { NextRequest, NextResponse } from 'next/server';

// Markdown for Agents: serve a Markdown version of an article when the
// client asks for it explicitly via content negotiation.
// Browsers (Accept: text/html) are unaffected and keep getting the normal page.
export const config = {
  matcher: '/articles/:slug',
};

export function middleware(req: NextRequest) {
  const accept = req.headers.get('accept') || '';
  if (accept.includes('text/markdown')) {
    const url = req.nextUrl.clone();
    url.pathname = `/md${url.pathname}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}
