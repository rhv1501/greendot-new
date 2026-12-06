import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND, PROJECTS } from '@/data/greendot';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { ProjectFilterGrid } from '@/components/sections/ProjectFilterGrid';

export const metadata: Metadata = {
  title: 'Prefab Construction Concept Designs & Projects | Chennai',
  description:
    'Explore architectural concept designs of prefabricated construction (LGSF, PUF, Hybrid) and commercial interior fit-outs in Chennai & South India.',
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsArchivePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: BRAND.domain },
    { name: 'Projects', url: `${BRAND.domain}/projects` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-stone)] py-16 md:py-24">
        <div className="gd-container">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--gd-ink-muted)]">
              <li>
                <Link href="/" className="hover:text-[var(--gd-ink)]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[var(--gd-accent)]">
                Projects
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              Completed Projects &amp; Concept Designs
            </p>
            <h1 className="gd-h1 text-[var(--gd-ink)]">
              Architectural Projects &amp; Prefab Shells
            </h1>
            <p className="text-[1.0625rem] leading-relaxed text-[var(--gd-ink-muted)]">
              Every project represents a distinct site constraint solved through
              customized LGSF framing, PUF thermal insulation, and turnkey
              interior fit-outs across Chennai &amp; South India.
            </p>
          </div>

          <ProjectFilterGrid projects={PROJECTS} />
        </div>
      </section>

      <section className="bg-[var(--gd-bg-alabaster)] py-16 md:py-24">
        <div className="gd-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl space-y-3">
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              Have a site with unique constraints?
            </h2>
            <p className="text-[1rem] leading-relaxed text-[var(--gd-ink-muted)]">
              We work backwards from your spatial requirement, site access, and
              budget to engineer the right structural and interior solution.
            </p>
          </div>

          <Link
            href="/#enquire"
            className="gd-interactive inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-[2px] bg-[var(--gd-bg-dark)] px-7 py-3.5 text-[0.9375rem] font-semibold text-[var(--gd-ink-light)] hover:bg-[var(--gd-accent)]"
          >
            Book a site visit →
          </Link>
        </div>
      </section>
    </>
  );
}

