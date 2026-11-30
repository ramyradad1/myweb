import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://technify.space'),
  title: {
    default: "Technify | Software, IT Support and Security Guides",
    template: "%s | Technify"
  },
  description: "Practical, original guides on software, IT support and security, plus tech and AI news.",
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Technify | Practical Tech Guides',
    description: 'Original guides on software, IT support and security.',
    locale: 'en_US',
    siteName: 'Technify',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // WebSite schema for sitelinks search box and organization identity
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://technify.space/#organization',
        name: 'Technify',
        alternateName: ['Technify Space', 'technify.space'],
        url: 'https://technify.space',
        description: 'Technify publishes original guides on software, IT support and security.',
      },
      {
    '@type': 'WebSite',
    '@id': 'https://technify.space/#website',
    name: 'Technify',
    alternateName: ['Technify Space', 'technify.space'],
    url: 'https://technify.space',
    publisher: { '@id': 'https://technify.space/#organization' },
    inLanguage: 'en',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://technify.space/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
      },
    ],
  };

  return (
    <html lang="en" dir="ltr" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);}catch(e){}` }} />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}></script>
        {process.env.NEXT_PUBLIC_ADSENSE_ID && (
          <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`} crossOrigin="anonymous"></script>
        )}
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
              page_path: window.location.pathname,
            });
          `
        }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main className="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
