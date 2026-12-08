import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { BRAND, PROJECTS } from '@/data/greendot';
import { buildBreadcrumbJsonLd, buildProjectJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — ${project.location}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${BRAND.name}`,
      description: project.summary,
      images: [
        {
          url: project.image.url,
          alt: project.image.alt,
        },
      ],
    },
  };
}

export default function ProjectMonographPage({
  params,
}: PageProps<'/projects/[slug]'>) {
  return (
    <Suspense
      fallback={
        <div className="gd-container py-24 text-sm text-[var(--gd-ink-muted)]">
          Loading project details...
        </div>
      }
    >
      <ProjectMonographContent params={params} />
    </Suspense>
  );
}

async function ProjectMonographContent({
  params,
}: {
  params: PageProps<'/projects/[slug]'>['params'];
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: BRAND.domain },
    { name: 'Projects', url: `${BRAND.domain}/projects` },
    {
      name: project.title,
      url: `${BRAND.domain}/projects/${project.slug}`,
    },
  ]);

  const projectJsonLd = buildProjectJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, projectJsonLd]),
        }}
      />

      {/* Monograph Header */}
      <section className="border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-stone)] py-14 md:py-20">
        <div className="gd-container">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--gd-ink-muted)]">
              <li>
                <Link href="/" className="hover:text-[var(--gd-ink)]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="hover:text-[var(--gd-ink)]">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[var(--gd-accent)]">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl space-y-4">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              {project.status} · {project.sectorLabel} · {project.location}
            </p>
            <h1 className="gd-h1 text-[var(--gd-ink)]">{project.title}</h1>
            <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-[var(--gd-ink-muted)]">
              {project.summary}
            </p>
            {project.timelineDetail && (
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--gd-ink-muted)]">
                {project.timelineDetail}
              </p>
            )}
          </div>

          {/* 4-Column Specification Strip */}
          <dl className="gd-tabular mt-10 grid grid-cols-2 border-y border-[var(--gd-hairline)] py-5 md:grid-cols-4">
            <div className="py-2 pr-3">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--gd-ink-muted)]">
                System Employed
              </dt>
              <dd className="mt-1 text-[0.9375rem] font-semibold text-[var(--gd-ink)]">
                {project.system}
              </dd>
            </div>
            <div className="border-l border-[var(--gd-hairline)] py-2 pl-4 md:pl-6">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--gd-ink-muted)]">
                Built Area
              </dt>
              <dd className="mt-1 text-[0.9375rem] font-semibold text-[var(--gd-ink)]">
                {project.area}
              </dd>
            </div>
            <div className="border-t border-[var(--gd-hairline)] py-2 pr-3 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--gd-ink-muted)]">
                Turnkey Handover
              </dt>
              <dd className="mt-1 text-[0.9375rem] font-semibold text-[var(--gd-accent)]">
                {project.handover}
              </dd>
            </div>
            <div className="border-l border-t border-[var(--gd-hairline)] py-2 pl-4 pt-4 md:border-t-0 md:pl-6 md:pt-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--gd-ink-muted)]">
                Location
              </dt>
              <dd className="mt-1 text-[0.9375rem] font-semibold text-[var(--gd-ink)]">
                {project.location}
              </dd>
            </div>
          </dl>

          <figure className="mt-10 space-y-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--gd-bg-alabaster)]">
              <Image
                src={project.image.url}
                alt={project.image.alt}
                fill
                priority
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="object-cover"
              />
            </div>
            <figcaption className="text-xs font-medium italic text-[var(--gd-ink-muted)]">
              {project.image.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Case Study Monograph Details */}
      <section className="border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-alabaster)] py-16 md:py-24">
        <div className="gd-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-8">
              <div className="space-y-3 border-t-2 border-[var(--gd-ink)] pt-5">
                <p className="gd-eyebrow text-[var(--gd-accent)]">
                  01 / Initial Problem &amp; Site Conditions
                </p>
                <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                  {project.problem}
                </p>
                <p className="text-sm font-medium text-[var(--gd-ink)]">
                  Site Condition: {project.siteCondition}
                </p>
              </div>

              <div className="space-y-3 border-t border-[var(--gd-hairline)] pt-5">
                <p className="gd-eyebrow text-[var(--gd-accent)]">
                  02 / Client Requirement &amp; Engineering Approach
                </p>
                <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                  <strong className="text-[var(--gd-ink)]">Requirement:</strong>{' '}
                  {project.clientRequirement}
                </p>
                <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                  <strong className="text-[var(--gd-ink)]">Approach:</strong>{' '}
                  {project.engineeringApproach}
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4 border-t-2 border-[var(--gd-ink)] pt-5">
                <p className="gd-eyebrow text-[var(--gd-accent)]">
                  03 / Key Execution Highlights
                </p>
                <ul className="space-y-3">
                  {project.executionHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.9375rem] text-[var(--gd-ink)]"
                    >
                      <Check
                        size={18}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[var(--gd-accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-[var(--gd-hairline)] pt-5">
                <p className="gd-eyebrow text-[var(--gd-accent)]">
                  04 / Result &amp; Handover
                </p>
                <p className="text-[1rem] leading-relaxed text-[var(--gd-ink)]">
                  {project.result}
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--gd-ink-muted)]">
                  Status: {project.timelineStatus}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                <Link
                  href="/#enquire"
                  className="gd-interactive inline-flex min-h-[48px] items-center justify-center rounded-[2px] bg-[var(--gd-bg-dark)] px-7 py-3.5 text-[0.9375rem] font-semibold text-[var(--gd-ink-light)] hover:bg-[var(--gd-accent)]"
                >
                  Build A Similar Project →
                </Link>
                <Link
                  href="/projects"
                  className="gd-interactive inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-[var(--gd-ink)] px-6 py-3.5 text-[0.9375rem] font-semibold text-[var(--gd-ink)] hover:bg-[var(--gd-bg-stone)]"
                >
                  All Case Studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Video & Site Gallery (when available) */}
      {(project.video || (project.gallery && project.gallery.length > 0)) && (
        <section className="border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-stone)] py-16 md:py-24">
          <div className="gd-container space-y-14">
            {project.video && (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
                <div className="space-y-3">
                  <p className="gd-eyebrow text-[var(--gd-accent)]">
                    Execution Process Reel
                  </p>
                  <h2 className="gd-h2 text-[var(--gd-ink)]">
                    {project.video.title}
                  </h2>
                  <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                    {project.video.caption}
                  </p>
                </div>

                <div className="overflow-hidden rounded-[2px] border border-[var(--gd-hairline)] bg-[var(--gd-bg-dark)]">
                  <video
                    src={project.video.url}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full object-contain"
                  />
                </div>
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-6 border-t border-[var(--gd-hairline)] pt-12">
                <div className="space-y-2">
                  <p className="gd-eyebrow text-[var(--gd-accent)]">
                    Site &amp; Execution Gallery
                  </p>
                  <h2 className="gd-h2 text-[var(--gd-ink)]">
                    Planning, framing &amp; finished details
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {project.gallery.map((item) => (
                    <figure key={item.url} className="space-y-2.5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--gd-hairline)] bg-[var(--gd-bg-alabaster)]">
                        <Image
                          src={item.url}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="text-xs font-medium text-[var(--gd-ink-muted)]">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}

