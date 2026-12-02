'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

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
        ? await supabase.rpc('track_article_view', { p_slug: slug, p_vid: vid })
        : await supabase.rpc('get_article_views', { p_slug: slug });
      if (!cancelled && !res.error && res.data !== null) setViews(Number(res.data));
    };
    run();
    return () => { cancelled = true; };
  }, [slug]);

  return (
    <span style={{ display: 'inline-block', minWidth: '5.5em' }} aria-label={views === null ? 'View count loading' : `${views} views`}>
      {views === null ? '\u00a0' : `\u{1F441}\uFE0F ${views.toLocaleString('en-US')} ${views === 1 ? 'view' : 'views'}`}
    </span>
  );
}
