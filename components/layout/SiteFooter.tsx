import Image from 'next/image';
import Link from 'next/link';
import { BRAND } from '@/data/greendot';

const FOOTER_LINKS = [
  { label: 'Prefab', href: '/#prefab' },
  { label: 'Interiors', href: '/#interiors' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/#about-greendot' },
  { label: 'Enquire', href: '/#enquire' },
  { label: 'Privacy Policy', href: '/privacy' },
];

export function SiteFooter() {
  return (
    <footer
      className="gd-dark-band bg-[var(--gd-bg-dark)] pb-24 text-[var(--gd-ink-light)] sm:pb-12"
    >
      <div className="gd-container pt-16 md:pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-[var(--gd-hairline-dark)] pb-14 md:grid-cols-[42%_28%_30%]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.webp"
                alt={`${BRAND.name} logo`}
                width={48}
                height={31}
                className="h-8 w-auto shrink-0 object-contain"
              />
              <span className="gd-serif text-[1.75rem] leading-none">
                {BRAND.shortName}
              </span>
              <span className="border-l border-[var(--gd-hairline-dark)] pl-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[var(--gd-ink-light-muted)]">
                {BRAND.tagline}
              </span>
            </div>
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-[var(--gd-ink-light-muted)]">
              {BRAND.name} — Customized prefabricated construction &amp; turnkey
              interior fit-outs in Chennai &amp; South India. {BRAND.philosophy}
            </p>
          </div>

          <div className="space-y-4">
            <p className="gd-eyebrow text-[var(--gd-ink-light-muted)]">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.9375rem] text-[var(--gd-ink-light)] transition-colors hover:text-[var(--gd-accent-soft)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="gd-eyebrow text-[var(--gd-ink-light-muted)]">
              Practice &amp; Contact
            </p>
            <ul className="space-y-2.5 text-[0.9375rem] text-[var(--gd-ink-light)]">
              <li>{BRAND.region}</li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="underline decoration-[var(--gd-hairline-dark)] underline-offset-4 transition-colors hover:text-[var(--gd-accent-soft)]"
                >
                  {BRAND.phoneDisplay}
                </a>
                {' · '}
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[var(--gd-hairline-dark)] underline-offset-4 transition-colors hover:text-[var(--gd-accent-soft)]"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="underline decoration-[var(--gd-hairline-dark)] underline-offset-4 transition-colors hover:text-[var(--gd-accent-soft)]"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="text-[var(--gd-ink-light-muted)]">
                Led by {BRAND.founder} · 100+ Sites Delivered
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-[var(--gd-ink-light-muted)] sm:flex-row sm:items-center">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <p>Prefabricated Architecture &amp; Turnkey Interiors · South India</p>
        </div>
      </div>
    </footer>
  );
}
