'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ProjectCaseStudy, ProjectSector } from '@/types/greendot';

const FILTER_TABS: Array<{ id: 'all' | ProjectSector; label: string }> = [
  { id: 'all', label: 'All Sectors' },
  { id: 'rooftop', label: 'Rooftop Studios' },
  { id: 'cafes', label: 'Cafés & Retail' },
  { id: 'hospitality', label: 'Coastal Farmhouses' },
  { id: 'commercial', label: 'Studio Annexes' },
];

export function ProjectFilterGrid({
  projects,
}: {
  projects: ProjectCaseStudy[];
}) {
  const [activeSector, setActiveSector] = useState<'all' | ProjectSector>('all');

  const filtered =
    activeSector === 'all'
      ? projects
      : projects.filter((p) => p.sector === activeSector);

  return (
    <div>
      {/* Horizontal Touch-Scrollable Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by sector"
        className="gd-scroll-pills mt-8 flex gap-2 overflow-x-auto border-b border-[var(--gd-hairline)] pb-4"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeSector === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSector(tab.id)}
              className={`gd-interactive min-h-[44px] shrink-0 rounded-[2px] border px-4 py-2 text-[0.8125rem] font-semibold tracking-wide transition-colors ${
                isActive
                  ? 'border-[var(--gd-bg-dark)] bg-[var(--gd-bg-dark)] text-[var(--gd-ink-light)]'
                  : 'border-[var(--gd-hairline)] bg-[var(--gd-bg-alabaster)] text-[var(--gd-ink-muted)] hover:border-[var(--gd-ink)] hover:text-[var(--gd-ink)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 2x2 Project Grid */}
      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="gd-card-hover group flex flex-col border-b border-[var(--gd-hairline)] pb-8"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-[var(--gd-bg-alabaster)]"
            >
              <Image
                src={project.image.url}
                alt={project.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="gd-card-img object-cover transition-transform duration-500 ease-out"
              />
            </Link>

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[var(--gd-accent)]">
                {project.location}
              </p>
              <span className="text-xs font-medium text-[var(--gd-ink-muted)]">
                {project.sectorLabel}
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

            {/* 3-Column 1px Spec Footer */}
            <dl className="gd-tabular mt-6 grid grid-cols-3 border-t border-[var(--gd-hairline)] pt-4 text-xs">
              <div>
                <dt className="uppercase tracking-wider text-[var(--gd-ink-muted)]">
                  System
                </dt>
                <dd className="mt-1 font-semibold text-[var(--gd-ink)]">
                  {project.system}
                </dd>
              </div>
              <div className="border-l border-[var(--gd-hairline)] pl-3">
                <dt className="uppercase tracking-wider text-[var(--gd-ink-muted)]">
                  Area
                </dt>
                <dd className="mt-1 font-semibold text-[var(--gd-ink)]">
                  {project.area}
                </dd>
              </div>
              <div className="border-l border-[var(--gd-hairline)] pl-3">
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
  );
}

