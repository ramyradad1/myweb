import { ImageResponse } from 'next/og';

export const alt = 'Technify, practical software, IT support and security guides';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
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
            fontSize: 68,
            fontWeight: 800,
            color: '#1f1c18',
            lineHeight: 1.12,
            maxWidth: 980,
          }}
        >
          Practical guides for software, IT support and security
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
