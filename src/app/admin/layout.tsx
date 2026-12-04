import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: { absolute: 'Technify admin' },
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: '/admin' },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
