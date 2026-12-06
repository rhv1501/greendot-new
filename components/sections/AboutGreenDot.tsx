import Link from 'next/link';
import { CONTRAST_LEDGER } from '@/data/greendot';

export function AboutGreenDot() {
  return (
    <section
      id="about-greendot"
      className="gd-section border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-stone)]"
    >
      <div className="gd-container">
        <div className="gd-reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              About GreenDot
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              A simpler, more predictable way to build your space.
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[var(--gd-ink-muted)]">
              Serving Chennai and South India, GreenDot pairs smart
              prefabricated construction with complete interior finishing—giving
              you clear scope, a planned timeline, and zero contractor
              headaches.
            </p>
          </div>

          <Link
            href="#founder"
            className="gd-interactive inline-flex min-h-[48px] shrink-0 items-center justify-center self-start rounded-[2px] border border-[var(--gd-ink)] px-6 py-3 text-[0.875rem] font-semibold text-[var(--gd-ink)] hover:bg-[var(--gd-bg-dark)] hover:text-[var(--gd-ink-light)] lg:self-end"
          >
            Know About Founder →
          </Link>
        </div>

        {/* Dual Pillar Grid (GREEN vs DOT) */}
        <div className="gd-reveal mt-12 grid grid-cols-1 gap-8 border-t-2 border-[var(--gd-ink)] pt-8 md:mt-14 md:grid-cols-2 md:gap-12">
          <div className="space-y-3">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              GREEN · Lighter and cleaner build
            </p>
            <h3 className="gd-h3 text-[var(--gd-ink)]">
              Smart materials with minimal site mess.
            </h3>
            <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
              50–100mm PUF roof and wall panels (~0.21–0.41 W/m²K) and insulated
              LGSF cavities deliver 2–3× the thermal resistance of a 9-inch
              brick wall—keeping your room up to 65% lighter, cutting AC energy
              by 25–40%, and avoiding wet cement waste.
            </p>
          </div>

          <div className="space-y-3 border-t border-[var(--gd-hairline)] pt-6 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              DOT · One point accountability
            </p>
            <h3 className="gd-h3 text-[var(--gd-ink)]">
              One team from your first idea to keys.
            </h3>
            <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
              A clear project plan before we start, regular milestone
              updates, and one team responsible for the structure, wiring, and
              interiors.
            </p>
          </div>
        </div>

        {/* Contrast Ledger */}
        <div className="gd-reveal mt-12 md:mt-14">
          <p className="gd-eyebrow mb-4 text-[var(--gd-ink-muted)]">
            Regular Brick Construction vs. GreenDot
          </p>
          <div className="border-t border-[var(--gd-hairline)]">
            {CONTRAST_LEDGER.map((row) => (
              <div
                key={row.dimension}
                className="grid grid-cols-1 gap-3 border-b border-[var(--gd-hairline)] py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:items-baseline md:gap-8 md:py-6"
              >
                <div className="text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]">
                  {row.dimension}
                </div>
                <div className="text-[0.9375rem] text-[var(--gd-ink-muted)] line-through decoration-[var(--gd-hairline)]">
                  {row.conventional}
                </div>
                <div className="text-[0.9375rem] font-medium text-[var(--gd-accent)]">
                  {row.greendot}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

