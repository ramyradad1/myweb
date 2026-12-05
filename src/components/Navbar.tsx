'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import ThemeToggle from './ThemeToggle';
import { categoryPath, HUB_CATEGORY_NAMES } from '@/lib/categories';

// Nav links the five hub categories only. 'Software' and 'Cloud' are
// legacy labels whose category pages are intentionally noindex, so they
// must not be linked from the nav.
const CATEGORIES = [...HUB_CATEGORY_NAMES];

export default function Navbar() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  const cls = (active: boolean) => (active ? styles.activeLink : styles.link);

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>⚡</span>
          <span className={styles.logoText}>Technify</span>
        </Link>
        <nav className={styles.navLinks} aria-label="Main">
          <Link href="/articles" className={cls(pathname === '/articles')}>All guides</Link>
          {CATEGORIES.map((c) => {
            const href = categoryPath(c);
            return (
              <Link key={c} href={href} className={cls(pathname === href)}>
                {c}
              </Link>
            );
          })}
          <Link href="/services" className={cls(pathname === '/services')}>Services</Link>
          <Link href="/about" className={cls(pathname === '/about')}>About</Link>
        </nav>
        <form action="/search" method="get" className={styles.search} role="search">
          <input type="search" name="q" placeholder="Search guides" aria-label="Search guides" />
        </form>
        <ThemeToggle />
      </div>
    </header>
  );
}
