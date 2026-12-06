'use client';

import { useEffect, useState } from 'react';

function ago(iso: string, now: number): string {
  const diff = Math.max(0, Math.floor((now - new Date(iso).getTime()) / 1000));
  if (diff < 60) return 'just now';
  const m = Math.floor(diff / 60);
  if (m < 60) return `${m} minute${m === 1 ? '' : 's'} ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hour${h === 1 ? '' : 's'} ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} day${d === 1 ? '' : 's'} ago`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `${mo} month${mo === 1 ? '' : 's'} ago`;
  const y = Math.floor(mo / 12);
  return `${y} year${y === 1 ? '' : 's'} ago`;
}

export default function RelativeTime({ iso, initialNow }: { iso: string; initialNow?: number }) {
  // initialNow is the server's render-time clock, passed by the article page.
  // With it, the " · X ago" suffix is already in the SSR HTML, so the text
  // never grows on hydration and the meta row never re-wraps. Without it
  // (other usages), the suffix appears after mount as before.
  const [now, setNow] = useState<number | null>(initialNow ?? null);

  useEffect(() => {
    if (initialNow === undefined) setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!iso) return <span>Recent</span>;
  const d = new Date(iso);
  const dateStr = d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
  return (
    <time dateTime={iso} title={d.toLocaleString('en-US', { timeZone: 'UTC' }) + ' UTC'}>
      {dateStr}
      {now !== null ? ` · ${ago(iso, now)}` : ''}
    </time>
  );
}
