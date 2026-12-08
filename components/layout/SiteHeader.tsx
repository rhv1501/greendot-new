'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { BRAND } from '@/data/greendot';

const NAV_LINKS = [
  { label: 'Prefab', href: '/#prefab' },
  { label: 'Interiors', href: '/#interiors' },
  { label: 'Projects', href: '/#projects', matchPath: '/projects' },
  { label: 'About', href: '/#about-greendot' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-[var(--gd-hairline)] bg-[rgba(247,245,240,0.92)] backdrop-blur-md"
        style={{ paddingTop: 'max(0.875rem, env(safe-area-inset-top))' }}
      >
        <div className="gd-container flex items-center justify-between pb-3.5">
          <Link
            href="/"
            className="flex items-center gap-3 text-[var(--gd-ink)] no-underline"
          >
            <Image
              src="/logo.webp"
              alt={`${BRAND.name} logo`}
              width={48}
              height={31}
              className="h-8 w-auto shrink-0 object-contain"
              priority
            />
            <span className="gd-serif text-[1.5rem] leading-none tracking-tight">
              {BRAND.shortName}
            </span>
            <span className="hidden border-l border-[var(--gd-hairline)] pl-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[var(--gd-ink-muted)] md:inline-block">
              {BRAND.tagline}
            </span>
          </Link>

          <nav aria-label="Primary" className="flex items-center">
            <ul className="hidden items-center gap-7 md:flex">
              {NAV_LINKS.map((item) => {
                const isCurrent =
                  item.matchPath && pathname?.startsWith(item.matchPath);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`text-[0.875rem] font-medium transition-colors ${
                        isCurrent
                          ? 'text-[var(--gd-accent)] underline underline-offset-4'
                          : 'text-[var(--gd-ink-muted)] hover:text-[var(--gd-ink)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/#enquire"
                  className="gd-interactive inline-flex min-h-[40px] items-center justify-center rounded-[2px] bg-[var(--gd-bg-dark)] px-4 py-2 text-[0.8125rem] font-semibold tracking-wide text-[var(--gd-ink-light)] hover:bg-[var(--gd-accent)]"
                >
                  Enquire
                </Link>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="gd-interactive inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--gd-hairline)] bg-[var(--gd-bg-alabaster)] text-[var(--gd-ink)] md:hidden"
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        hidden={!menuOpen}
        className="gd-dark-band fixed inset-0 z-50 flex flex-col justify-between bg-[var(--gd-bg-dark)] px-6 text-[var(--gd-ink-light)] md:hidden"
        style={{
          paddingTop: 'max(1.25rem, env(safe-area-inset-top))',
          paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="flex items-center justify-between border-b border-[var(--gd-hairline-dark)] pb-4">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 gd-serif text-[1.5rem] text-[var(--gd-ink-light)]"
          >
            <Image
              src="/logo.webp"
              alt={`${BRAND.name} logo`}
              width={40}
              height={26}
              className="h-7 w-auto object-contain"
            />
            <span>{BRAND.shortName}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="gd-interactive inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--gd-hairline-dark)] text-[var(--gd-ink-light)]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile Primary" className="my-auto py-8">
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <li
                key={item.href}
                className="border-b border-[var(--gd-hairline-dark)] pb-4"
              >
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="gd-serif block text-[1.85rem] leading-tight text-[var(--gd-ink-light)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4">
          <Link
            href="/#enquire"
            onClick={() => setMenuOpen(false)}
            className="gd-interactive flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-[var(--gd-bg-alabaster)] px-5 py-3 text-[0.9375rem] font-semibold text-[var(--gd-ink)]"
          >
            Book a call →
          </Link>
          <p className="text-center text-xs text-[var(--gd-ink-light-muted)]">
            {BRAND.region} · {BRAND.email}
          </p>
        </div>
      </div>
    </>
  );
}

