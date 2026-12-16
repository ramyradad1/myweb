'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import ThemeToggle from './ThemeToggle';
import { categoryPath, HUB_CATEGORY_NAMES } from '@/lib/categories';

const CATEGORIES = [...HUB_CATEGORY_NAMES];

export default function Navbar() {
  const pathname = usePathname();
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTopicsOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setTopicsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTopicsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (pathname?.startsWith('/admin')) return null;

  const cls = (active: boolean) => (active ? styles.activeLink : styles.link);
  const isTopicActive = pathname?.startsWith('/category/');

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark} aria-hidden="true">⚡</span>
          <span className={styles.logoText}>Technify</span>
        </Link>

        <nav className={styles.navLinks} aria-label="Main">
          <Link href="/articles" className={cls(pathname === '/articles')}>
            All guides
          </Link>

          <div className={styles.dropdown} ref={dropdownRef}>
            <button
              type="button"
              className={`${cls(Boolean(isTopicActive))} ${styles.dropdownTrigger}`}
              aria-expanded={topicsOpen}
              aria-haspopup="menu"
              onClick={() => setTopicsOpen((v) => !v)}
            >
              Topics
              <svg
                className={`${styles.chevron} ${topicsOpen ? styles.chevronOpen : ''}`}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {topicsOpen && (
              <div className={styles.dropdownMenu} role="menu">
                {CATEGORIES.map((c) => {
                  const href = categoryPath(c);
                  return (
                    <Link
                      key={c}
                      href={href}
                      role="menuitem"
                      className={pathname === href ? styles.dropdownItemActive : styles.dropdownItem}
                      onClick={() => setTopicsOpen(false)}
                    >
                      {c}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link href="/tools/vpn-comparison" className={cls(pathname === '/tools/vpn-comparison')}>
            VPN Tools
          </Link>
          <Link href="/services" className={cls(pathname === '/services')}>
            Services
          </Link>
          <Link href="/about" className={cls(pathname === '/about')}>
            About
          </Link>
        </nav>

        <div className={styles.actions}>
          <form action="/search" method="get" className={styles.search} role="search">
            <svg
              className={styles.searchIcon}
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="search" name="q" placeholder="Search guides..." aria-label="Search guides" />
          </form>

          <ThemeToggle />

          <button
            type="button"
            className={styles.menuBtn}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          <form action="/search" method="get" className={styles.mobileSearch} role="search">
            <input type="search" name="q" placeholder="Search guides..." aria-label="Search guides" />
          </form>
          <div className={styles.mobilePrimaryLinks}>
            <Link href="/articles" className={cls(pathname === '/articles')}>All guides</Link>
            <Link href="/tools/vpn-comparison" className={cls(pathname === '/tools/vpn-comparison')}>VPN Tools</Link>
            <Link href="/services" className={cls(pathname === '/services')}>Services</Link>
            <Link href="/about" className={cls(pathname === '/about')}>About</Link>
          </div>
          <div className={styles.mobileTopicsLabel}>Topics</div>
          <div className={styles.mobileTopicsGrid}>
            {CATEGORIES.map((c) => {
              const href = categoryPath(c);
              return (
                <Link key={c} href={href} className={pathname === href ? styles.activeLink : styles.mobileTopicLink}>
                  {c}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
