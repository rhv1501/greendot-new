import Image from 'next/image';

export function FounderSection() {
  return (
    <section
      id="founder"
      className="gd-section border-y border-[var(--gd-hairline)] bg-[var(--gd-bg-stone)]"
    >
      <div className="gd-container">
        <div className="gd-reveal grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <figure className="space-y-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--gd-bg-alabaster)] md:aspect-[4/5]">
              <Image
                src="/images/founder-hakash.jpg"
                alt="Hakash R, Founder & Project Lead at GreenDot Build & Interiors"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="gd-img-reveal object-cover object-top"
              />
            </div>
            <figcaption className="border-t border-[var(--gd-hairline)] pt-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[var(--gd-ink-muted)]">
              HAKASH R — Founder &amp; Project Lead
            </figcaption>
          </figure>

          <div className="space-y-6">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              Founder &amp; Practice
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              Built on practical construction &amp; project management.
            </h2>

            <p className="text-[1rem] leading-relaxed text-[var(--gd-ink-muted)]">
              Hakash R founded GreenDot Build &amp; Interiors after observing the
              pervasive friction in traditional construction—uncoordinated
              contractors, opaque pricing, chronic delays, and continuous site
              rework. With a background in Construction &amp; Project Management,
              over 5 years of hands-on field experience, and 100+ sites
              delivered spanning urban city centers and remote terrain across
              approximately six states, GreenDot pairs lightweight galvanized
              steel framing, insulated wall and roof panels, and complete
              interior fit-outs around your exact space and budget.
            </p>

            <blockquote className="border-l-2 border-[var(--gd-accent)] py-1 pl-6">
              <p className="gd-serif text-[1.5rem] italic leading-snug text-[var(--gd-ink)] md:text-[1.75rem]">
                &ldquo;Construction shouldn&apos;t feel like a series of unexpected
                compromises. When you start with the client&apos;s actual
                requirement and apply the right pre-engineered system, you turn
                an uncertain journey into a predictable, high-quality
                result.&rdquo;
              </p>
            </blockquote>

            <dl className="gd-tabular grid grid-cols-3 border-t border-[var(--gd-hairline)] pt-6">
              <div className="pr-2 sm:pr-4">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-wider text-[var(--gd-ink-muted)] sm:text-xs">
                  Field Experience
                </dt>
                <dd className="gd-serif mt-1 text-[1.5rem] leading-none text-[var(--gd-ink)] sm:text-[2rem] md:text-[2.5rem]">
                  5+ Yrs
                </dd>
              </div>
              <div className="border-l border-[var(--gd-hairline)] px-2 sm:pl-4 md:pl-6">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-wider text-[var(--gd-ink-muted)] sm:text-xs">
                  Sites Delivered
                </dt>
                <dd className="gd-serif mt-1 text-[1.5rem] leading-none text-[var(--gd-ink)] sm:text-[2rem] md:text-[2.5rem]">
                  100+
                </dd>
              </div>
              <div className="border-l border-[var(--gd-hairline)] pl-2 sm:pl-4 md:pl-6">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-wider text-[var(--gd-ink-muted)] sm:text-xs">
                  Regional Reach
                </dt>
                <dd className="gd-serif mt-1 text-[1.5rem] leading-none text-[var(--gd-ink)] sm:text-[2rem] md:text-[2.5rem]">
                  6 States
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

