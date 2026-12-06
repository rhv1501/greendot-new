import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND } from '@/data/greendot';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${BRAND.name} collects, uses, and protects your project enquiry details.`,
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[var(--gd-bg-alabaster)] py-16 md:py-24">
      <div className="gd-container max-w-3xl space-y-8">
        <div className="space-y-3 border-b border-[var(--gd-hairline)] pb-6">
          <p className="gd-eyebrow text-[var(--gd-accent)]">Privacy Policy</p>
          <h1 className="gd-h1 text-[var(--gd-ink)]">
            How we handle your enquiry details
          </h1>
          <p className="text-sm text-[var(--gd-ink-muted)]">
            Last updated: 2026 · {BRAND.name}
          </p>
        </div>

        <div className="space-y-6 text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
          <div className="space-y-2">
            <h2 className="gd-h3 text-[var(--gd-ink)]">
              1. Information we collect
            </h2>
            <p>
              When you submit a project enquiry on our website, we collect the
              contact and project details you provide—such as your name, phone
              number, email address, site location, approximate area, target
              budget range, timeline, and project notes.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="gd-h3 text-[var(--gd-ink)]">
              2. How we use your information
            </h2>
            <p>
              We use this information solely to review your site requirements,
              contact you to schedule a site check or consultation, and prepare
              a written project estimate. We do not sell, rent, or share your
              contact details with third-party marketers.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="gd-h3 text-[var(--gd-ink)]">
              3. Data retention &amp; removal
            </h2>
            <p>
              We keep enquiry details only for as long as needed to respond to
              your request or manage an active project. You can request access,
              correction, or deletion of your details at any time by emailing{' '}
              <a
                href={`mailto:${BRAND.email}`}
                className="text-[var(--gd-accent)] underline underline-offset-4"
              >
                {BRAND.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="pt-4">
          <Link
            href="/#enquire"
            className="gd-interactive inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[var(--gd-ink)] px-5 py-2.5 text-[0.875rem] font-semibold text-[var(--gd-ink)] hover:bg-[var(--gd-bg-dark)] hover:text-[var(--gd-ink-light)]"
          >
            ← Back to Enquiry Form
          </Link>
        </div>
      </div>
    </section>
  );
}

