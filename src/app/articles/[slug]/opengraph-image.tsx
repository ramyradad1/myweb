import { ImageResponse } from 'next/og';
import { supabase } from '@/lib/supabase';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Technify article cover';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let title = 'Practical tech guides';
  let category = 'Technify';
  try {
    const { data: rows } = await supabase
      .from('articles')
      .select('title,category')
      .eq('slug', slug)
      .limit(1);
    if (rows && rows.length > 0) {
      title = (rows[0].title as string) || title;
      category = (rows[0].category as string) || category;
    }
  } catch {
    // fall through to defaults
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#faf7f2',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 40, fontWeight: 700, color: '#1f1c18' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 64,
                height: 64,
                borderRadius: 14,
                background: '#0b66d6',
                color: '#ffffff',
                fontSize: 34,
                marginRight: 18,
              }}
            >
              T
            </div>
            Technify
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              color: '#0b66d6',
              border: '2px solid #0b66d6',
              borderRadius: 999,
              padding: '8px 24px',
            }}
          >
            {category}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 70 ? 52 : 62,
            fontWeight: 800,
            color: '#1f1c18',
            lineHeight: 1.15,
            maxWidth: 1080,
          }}
        >
          {title}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 28, color: '#6b645a' }}>Ramy Radad, IT System Specialist</div>
          <div style={{ display: 'flex', fontSize: 28, color: '#6b645a' }}>technify.blog</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
