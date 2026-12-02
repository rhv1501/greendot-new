import Image from 'next/image';
import Link from 'next/link';
import { PREFAB_ADVANTAGES, PREFAB_ENVELOPE_LAYERS } from '@/data/greendot';

export function PrefabSection() {
  return (
    <section
      id="prefab"
      className="gd-section border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-alabaster)]"
    >
      <div className="gd-container space-y-16 md:space-y-20">
        {/* Top Intro + Architectural Image */}
        <div className="gd-reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="space-y-5">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              How Prefab Works
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              Strong, cool, and weatherproof—without heavy bricks.
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[var(--gd-ink-muted)]">
              Our rooms are nothing like basic tin sheds. Every wall and roof
              is built in four smart layers—combining a strong steel skeleton,
              thick heat-blocking insulation, weatherproof outer boards, and
              smooth interior finishes.
            </p>
            <div className="pt-2">
              <Link
                href="#enquire"
                className="gd-interactive inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-[var(--gd-ink)] px-6 py-3 text-[0.875rem] font-semibold text-[var(--gd-ink)] hover:bg-[var(--gd-bg-dark)] hover:text-[var(--gd-ink-light)]"
              >
                Discuss Your Prefab Requirement →
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--gd-bg-stone)]">
            <Image
              src="/images/typology-rooftop.jpg"
              alt="Multi-layer prefabricated LGSF steel and insulated panel construction"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="gd-img-reveal object-cover"
            />
          </div>
        </div>

        {/* 4 Core Prefab Advantages */}
        <div className="gd-reveal grid grid-cols-1 gap-8 border-t-2 border-[var(--gd-ink)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PREFAB_ADVANTAGES.map((item) => (
            <div key={item.title} className="space-y-2.5">
              <p className="gd-serif gd-tabular text-[1.85rem] leading-none text-[var(--gd-accent)]">
                {item.metric}
              </p>
              <h3 className="gd-h3 text-[var(--gd-ink)]">{item.title}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Multi-Layer Envelope Breakdown */}
        <div className="gd-reveal">
          <p className="gd-eyebrow mb-4 text-[var(--gd-ink-muted)]">
            What Goes Into Every Wall &amp; Roof
          </p>

          <div className="border-t border-[var(--gd-hairline)]">
            {PREFAB_ENVELOPE_LAYERS.map((layer) => (
              <div
                key={layer.layer}
                className="grid grid-cols-1 gap-3 border-b border-[var(--gd-hairline)] py-6 lg:grid-cols-[1.2fr_1fr_1.4fr] lg:items-baseline lg:gap-8"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--gd-accent)]">
                    {layer.role}
                  </p>
                  <h3 className="gd-h3 mt-1 text-[var(--gd-ink)]">
                    {layer.layer}
                  </h3>
                </div>

                <div className="text-[0.875rem] font-semibold text-[var(--gd-ink)]">
                  {layer.spec}
                </div>

                <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

