import { Check, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/greendot';
import { LeadIntakeForm } from './LeadIntakeForm';

const INTAKE_CHECKLIST = [
  'Free site check and roof safety review within 24–48 hours',
  'Clear advice on the best build and interior setup for your budget',
  'Clear project scope and finish date before any work starts',
];

export function LeadIntake() {
  return (
    <section
      id="enquire"
      className="gd-section bg-[var(--gd-bg-alabaster)]"
    >
      <div className="gd-container">
        <div className="gd-reveal grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="space-y-6">
            <p className="gd-eyebrow text-[var(--gd-accent)]">
              Start Your Project
            </p>
            <h2 id="intake-heading" className="gd-h2 text-[var(--gd-ink)]">
              Ready to build without the usual stress?
            </h2>
            <p className="text-[1rem] leading-relaxed text-[var(--gd-ink-muted)]">
              Tell us where your site is, what you want to use the space for,
              and your rough budget. You don&apos;t need to know the technical
              details—we will suggest the best way to build it.
            </p>

            <ul className="space-y-3 border-t border-[var(--gd-hairline)] pt-6">
              {INTAKE_CHECKLIST.map((item) => (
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

            <div className="space-y-4 border-t border-[var(--gd-hairline)] pt-6">
              <div>
                <p className="gd-eyebrow text-[var(--gd-ink-muted)]">
                  Project Desk
                </p>
                <p className="mt-2 text-[0.9375rem] font-medium text-[var(--gd-ink)]">
                  <a
                    href={BRAND.phoneHref}
                    className="underline decoration-[var(--gd-hairline)] underline-offset-4 hover:text-[var(--gd-accent)]"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </p>
                <p className="mt-1 text-[0.9375rem] font-medium text-[var(--gd-ink)]">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="underline decoration-[var(--gd-hairline)] underline-offset-4 hover:text-[var(--gd-accent)]"
                  >
                    {BRAND.email}
                  </a>
                </p>
                <p className="mt-1 text-sm text-[var(--gd-ink-muted)]">
                  {BRAND.region} · South India
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gd-interactive inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-[var(--gd-accent)] px-5 py-2.5 text-[0.875rem] font-semibold text-[var(--gd-ink-light)] hover:bg-[var(--gd-bg-dark)]"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="gd-interactive inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[var(--gd-ink)] px-5 py-2.5 text-[0.875rem] font-semibold text-[var(--gd-ink)] hover:bg-[var(--gd-bg-dark)] hover:text-[var(--gd-ink-light)]"
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>

          <LeadIntakeForm />
        </div>
      </div>
    </section>
  );
}

