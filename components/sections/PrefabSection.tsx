import Link from 'next/link';
import { PREFAB_ADVANTAGES, PREFAB_ENVELOPE_LAYERS } from '@/data/greendot';

const WALL_CROSS_SECTION_LAYERS = [
  {
    code: '01',
    name: 'Exterior Cement Board',
    spec: '12 mm Fibre-Cement',
    role: 'Fire, termite & weather resistant outer skin',
    swatch: 'bg-[#C8C2B6]',
    width: 'w-4',
  },
  {
    code: '02',
    name: 'Vapour Barrier',
    spec: 'Moisture Membrane',
    role: 'Blocks humidity & monsoon dampness',
    swatch: 'bg-[#5C6460]',
    width: 'w-2',
  },
  {
    code: '03',
    name: 'Galvanised Steel Frame',
    spec: 'LGSF Structural Stud',
    role: 'Corrosion-resistant skeleton, up to 65% lighter',
    swatch: 'bg-[#1B4D3E]',
    width: 'w-5',
  },
  {
    code: '04',
    name: 'Rockwool Insulation',
    spec: 'Thermal & Acoustic Core',
    role: 'Blocks heat gain & dampens traffic noise',
    swatch: 'bg-[#D8A85A]',
    width: 'w-7',
  },
  {
    code: '05',
    name: 'Interior Cement Board',
    spec: '12 mm Backing Board',
    role: 'Rigid impact-resistant inner substrate',
    swatch: 'bg-[#C8C2B6]',
    width: 'w-4',
  },
  {
    code: '06',
    name: 'Gypsum / MR Board',
    spec: 'Smooth Interior Finish',
    role: 'Moisture-resistant paint-ready surface',
    swatch: 'bg-[#EFECE6] border border-[#DDD8CE]',
    width: 'w-4',
  },
] as const;

export function PrefabSection() {
  return (
    <section
      id="prefab"
      className="gd-section border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-alabaster)]"
    >
      <div className="gd-container space-y-16 md:space-y-20">
        {/* Top Intro + Wall Cross-Section Diagram */}
        <div className="gd-reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="space-y-5">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              How Prefab Works
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              Strong, cool, and weatherproof—without heavy bricks.
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[var(--gd-ink-muted)]">
              Our rooms are nothing like basic tin sheds. Every wall is built
              as an engineered multi-layer cross-section—combining 12mm exterior
              cement boards, a vapour barrier, galvanised LGSF steel, rockwool
              insulation, and smooth interior gypsum or MR boards.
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

          <figure className="rounded-[2px] border border-[var(--gd-hairline)] bg-white p-5 sm:p-7">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--gd-hairline)] pb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[var(--gd-ink-muted)]">
              <span>LGSF Wall Cross-Section</span>
              <span className="text-[var(--gd-accent)]">
                Outside → Inside
              </span>
            </div>

            {/* Visual Layered Bar */}
            <div
              className="mb-5 flex h-12 w-full overflow-hidden rounded-[2px] border border-[var(--gd-hairline)]"
              aria-hidden="true"
            >
              {WALL_CROSS_SECTION_LAYERS.map((layer) => (
                <div
                  key={layer.code}
                  className={`h-full flex-1 ${layer.swatch}`}
                  title={`${layer.name} (${layer.spec})`}
                />
              ))}
            </div>

            <ol className="divide-y divide-[var(--gd-hairline)]">
              {WALL_CROSS_SECTION_LAYERS.map((layer) => (
                <li
                  key={layer.code}
                  className="flex flex-col gap-1 py-2.5 text-sm sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1.5 h-3 w-3 shrink-0 rounded-[1px] ${layer.swatch}`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[var(--gd-ink)]">
                        {layer.code}. {layer.name}
                      </p>
                      <p className="text-xs text-[var(--gd-ink-muted)]">
                        {layer.role}
                      </p>
                    </div>
                  </div>
                  <span className="gd-tabular pl-6 text-xs font-medium text-[var(--gd-accent)] sm:shrink-0 sm:pl-0 sm:text-right">
                    {layer.spec}
                  </span>
                </li>
              ))}
            </ol>

            <figcaption className="mt-4 border-t border-[var(--gd-hairline)] pt-3 text-xs text-[var(--gd-ink-muted)]">
              Up to <strong className="text-[var(--gd-ink)]">65% lighter</strong>{' '}
              than conventional brick &amp; RCC (~10–15 kg/m² for PUF panels vs.
              200–300 kg/m² for brick).
            </figcaption>
          </figure>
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

