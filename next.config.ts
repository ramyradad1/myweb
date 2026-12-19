import type { NextConfig } from "next";
import { legacyCategoryRedirects } from "./src/lib/categories";

const nextConfig: NextConfig = {
  devIndicators: false,

  // Force consistent URLs (no trailing slash)
  trailingSlash: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'technify.blog' },
    ],
  },

  // Redirect www to non-www for canonical consistency
  async redirects() {
    return [
      // Domain migration: technify.space moved to technify.blog (301, all paths)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'technify.space' }],
        destination: 'https://technify.blog/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.technify.space' }],
        destination: 'https://technify.blog/:path*',
        permanent: true,
      },
      // Redirect www.technify.blog to apex (canonical)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.technify.blog' }],
        destination: 'https://technify.blog/:path*',
        permanent: true,
      },
      // If an HTTP request reaches the app, send it to HTTPS.
      // Vercel usually answers http://technify.blog with its own edge 308
      // before this runs. This is the in-repo fallback.
      {
        source: '/:path*',
        has: [{ type: 'header', key: 'x-forwarded-proto', value: 'http' }],
        destination: 'https://technify.blog/:path*',
        statusCode: 301,
      },
      {
        source: '/author/ramy-radad',
        destination: '/author/technify-team',
        statusCode: 301,
      },
      // Old category URLs used the display name, including spaces and "&".
      ...legacyCategoryRedirects(),
    ];
  },

  // Optimized cache headers for better PageSpeed score
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        // Cache static assets for 1 year
        source: '/(.*)\\.(ico|png|jpg|jpeg|gif|webp|svg|woff|woff2|ttf|eot)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
