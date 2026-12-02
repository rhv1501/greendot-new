import Image from 'next/image';
import Link from 'next/link';
import { INTERIOR_PILLARS } from '@/data/greendot';

export function InteriorsSection() {
  return (
    <section
      id="interiors"
      className="gd-section border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-stone)]"
    >
      <div className="gd-container">
        <div className="gd-reveal grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="space-y-6">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              Complete Interiors
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              Interiors built for comfort, style, and everyday use.
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[var(--gd-ink-muted)]">
              A great building still needs a great interior. Whether we are
              finishing a new rooftop room or setting up a commercial shop or
              café, our team handles woodwork, ceilings, lighting, and flooring
              so you can move in right away.
            </p>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--gd-bg-alabaster)]">
              <Image
                src="/images/interior-fitout.jpg"
                alt="GreenDot Build & Interiors bespoke timber acoustic ceiling, custom joinery, and micro-cement flooring"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="gd-img-reveal object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:pt-8">
            <div className="border-t-2 border-[var(--gd-ink)]">
              {INTERIOR_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-b border-[var(--gd-hairline)] py-6"
                >
                  <h3 className="gd-h3 text-[var(--gd-ink)]">{pillar.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="#enquire"
                className="gd-interactive inline-flex min-h-[48px] items-center justify-center rounded-[2px] bg-[var(--gd-bg-dark)] px-6 py-3 text-[0.9375rem] font-semibold text-[var(--gd-ink-light)] hover:bg-[var(--gd-accent)]"
              >
                Discuss Your Interior Requirement →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

