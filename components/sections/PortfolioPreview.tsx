import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/data/greendot';

export function PortfolioPreview() {
  const featured = PROJECTS.slice(0, 3);

  return (
    <section
      id="projects"
      className="gd-section border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-alabaster)]"
    >
      <div className="gd-container">
        <div className="gd-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-4">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              Selected Projects &amp; Concepts
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              Completed builds &amp; concept spaces across clinics, rooftops &amp; hospitality.
            </h2>
          </div>

          <Link
            href="/projects"
            className="gd-interactive inline-flex min-h-[48px] shrink-0 items-center justify-center self-start rounded-[2px] bg-[var(--gd-bg-dark)] px-6 py-3 text-[0.875rem] font-semibold text-[var(--gd-ink-light)] hover:bg-[var(--gd-accent)] md:self-auto"
          >
            Browse All Projects →
          </Link>
        </div>

        {/* 3-Project Architectural Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-3">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="gd-reveal gd-card-hover group flex flex-col border-b border-[var(--gd-hairline)] pb-7"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[var(--gd-bg-stone)]"
              >
                <Image
                  src={project.image.url}
                  alt={project.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="gd-img-reveal gd-card-img object-cover transition-transform duration-500 ease-out"
                />
              </Link>

              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[var(--gd-accent)]">
                  {project.location}
                </p>
                <span className="text-xs font-medium text-[var(--gd-ink-muted)]">
                  {project.status} · {project.sectorLabel}
                </span>
              </div>

              <h3 className="gd-h3 mt-2 text-[var(--gd-ink)]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors group-hover:text-[var(--gd-accent)]"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-2.5 flex-1 text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                {project.summary}
              </p>

              <dl className="gd-tabular mt-6 grid grid-cols-2 gap-y-3 border-t border-[var(--gd-hairline)] pt-4 text-xs sm:grid-cols-3 sm:gap-y-0">
                <div className="col-span-2 sm:col-span-1 sm:pr-3">
                  <dt className="uppercase tracking-wider text-[var(--gd-ink-muted)]">
                    System
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--gd-ink)]">
                    {project.system}
                  </dd>
                </div>
                <div className="border-t border-[var(--gd-hairline)] pt-2.5 pr-3 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
                  <dt className="uppercase tracking-wider text-[var(--gd-ink-muted)]">
                    Area
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--gd-ink)]">
                    {project.area}
                  </dd>
                </div>
                <div className="border-l border-t border-[var(--gd-hairline)] pl-3 pt-2.5 sm:border-t-0 sm:pt-0">
                  <dt className="uppercase tracking-wider text-[var(--gd-ink-muted)]">
                    Handover
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--gd-accent)]">
                    {project.handover}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

