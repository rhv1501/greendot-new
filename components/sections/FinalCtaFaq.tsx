import Link from 'next/link';
import { FAQS } from '@/data/greendot';

export function FinalCtaFaq() {
  return (
    <section className="bg-[var(--gd-bg-alabaster)]">
      {/* Final Conversion CTA Band */}
      <div className="border-b border-[var(--gd-hairline)] bg-[var(--gd-bg-stone)] py-16 md:py-24">
        <div className="gd-container gd-reveal flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-4">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              Start Your Project
            </p>
            <h2 className="gd-h2 text-[var(--gd-ink)]">
              Have a space in mind? Let&apos;s work backwards from what you want
              to build.
            </h2>
            <p className="text-[1rem] leading-relaxed text-[var(--gd-ink-muted)]">
              Tell us where your site is, what you want to build, and your rough
              budget in Chennai or South India. We will check your site and
              suggest the best structure and interior plan.
            </p>
          </div>

          <Link
            href="#enquire"
            className="gd-interactive inline-flex min-h-[52px] shrink-0 items-center justify-center rounded-[2px] bg-[var(--gd-bg-dark)] px-8 py-4 text-[0.9375rem] font-semibold text-[var(--gd-ink-light)] hover:bg-[var(--gd-accent)]"
          >
            Tell us what you want to build →
          </Link>
        </div>
      </div>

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

