import { FAQS } from '@/data/greendot';

export function FinalCtaFaq() {
  return (
    <section className="bg-[var(--gd-bg-alabaster)]">
      {/* Frequently Asked Questions */}
      <div id="faq" className="gd-section">
        <div className="gd-container gd-reveal grid grid-cols-1 gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <div className="space-y-3">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              Common Questions
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              Frequently Asked Questions
            </h2>
            <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
              Straightforward answers on roof safety, summer heat, build times,
              and complete interior work across Chennai &amp; South India.
            </p>
          </div>

          <div className="border-t border-[var(--gd-hairline)]">
            {FAQS.map((item) => (
              <details
                key={item.question}
                className="gd-faq-item group border-b border-[var(--gd-hairline)]"
              >
                <summary className="flex min-h-[56px] items-center justify-between gap-4 py-5 text-left text-[1.0625rem] font-semibold text-[var(--gd-ink)] transition-colors hover:text-[var(--gd-accent)]">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="gd-tabular relative flex h-6 w-6 shrink-0 items-center justify-center text-lg font-normal text-[var(--gd-ink-muted)]"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <div className="pb-6 pr-8 text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

