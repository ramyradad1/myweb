'use client';

import { useEffect, useState } from 'react';
import { trackArticleView, getArticleViews } from '@/app/actions/comments';

const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|phantom|puppeteer|playwright|selenium|curl|wget|python|node-fetch|axios|preview/i;

function visitorId(): string {
  try {
    let v = localStorage.getItem('tf_vid');
    if (!v || v.length < 16) {
      v = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + String(Date.now())).replace(/-/g, '');
      localStorage.setItem('tf_vid', v);
    }
    return v;
  } catch {
    return '';
  }
}

// Real view counter: one count per browser per article per day. Bots and automated browsers are not counted.
export default function ViewCounter({ slug }: { slug: string }) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const isBot = BOT_RE.test(navigator.userAgent) || (navigator as Navigator & { webdriver?: boolean }).webdriver === true;
    const vid = visitorId();
    const run = async () => {
      const res = !isBot && vid
        ? await trackArticleView(slug, vid)
        : await getArticleViews(slug);
      if (!cancelled && res.success && res.count !== null) setViews(res.count);
    };
    run();
    return () => { cancelled = true; };
  }, [slug]);

  // Reserve the final width up front (covers counts up to 6 digits): the box
  // is the same size while loading and after the count arrives. This alone
  // was PR #10 and made CLS worse, because the row's other growing element
  // (RelativeTime) still grew on hydration; RelativeTime now renders its
  // final text in the SSR HTML (initialNow), so the row layout is identical
  // before and after hydration.
  return (
    <span style={{ display: 'inline-block', minWidth: '9em', minHeight: '1.5em', lineHeight: 1.5, whiteSpace: 'nowrap' }} aria-label={views === null ? 'View count loading' : `${views} views`}>
      {views === null ? '\u00a0' : `\u{1F441}\uFE0F ${views.toLocaleString('en-US')} ${views === 1 ? 'view' : 'views'}`}
    </span>
  );
}
