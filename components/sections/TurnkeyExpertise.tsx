import Image from 'next/image';
import { GOVERNANCE_COMMITMENTS, TURNKEY_CONTINUUM } from '@/data/greendot';

export function TurnkeyExpertise() {
  return (
    <section
      id="turnkey"
      className="gd-dark-band gd-section bg-[var(--gd-bg-dark)] text-[var(--gd-ink-light)]"
    >
      <div className="gd-container space-y-16 md:space-y-20">
        <div className="gd-reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="space-y-5">
            <p className="gd-eyebrow text-[#A8D5C2]">
              Outside to Inside · One Team
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink-light)]">
              One continuous build from empty space to finished room.
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[var(--gd-ink-light-muted)]">
              Most builds lose weeks and money in the gap between construction
              workers and interior carpenters. We build the outer structure and
              finish the interiors together as one seamless job.
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--gd-bg-dark-elevated)]">
            <Image
              src="/images/turnkey-integration.jpg"
              alt="Seamless architectural transition from exterior steel-and-glass veranda to warm interior lounge"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="gd-img-reveal object-cover"
            />
          </div>
        </div>

        {/* 4-Column Exterior-to-Interior Continuum */}
        <div className="gd-reveal grid grid-cols-1 gap-8 border-t border-[var(--gd-hairline-dark)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {TURNKEY_CONTINUUM.map((item) => (
            <div key={item.title} className="space-y-2.5">
              <h3 className="gd-h3 text-[var(--gd-ink-light)]">{item.title}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-light-muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Commercial Governance Strip */}
        <div className="gd-reveal border-t border-[var(--gd-hairline-dark)] pt-12">
          <p className="gd-eyebrow mb-6 text-[var(--gd-ink-light-muted)]">
            Our Promise · Clear &amp; Honest Terms
          </p>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {GOVERNANCE_COMMITMENTS.map((gov) => (
              <div
                key={gov.title}
                className="border-t border-[var(--gd-hairline-dark)] pt-4"
              >
                <h3 className="gd-h3 text-[var(--gd-ink-light)]">{gov.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--gd-ink-light-muted)]">
                  {gov.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

