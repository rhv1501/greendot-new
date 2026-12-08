'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Loader2, Lock, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/greendot';
import { leadFormSchema } from '@/lib/validation';
import type { ProjectTypeOption } from '@/types/greendot';

const PROJECT_TYPES: ProjectTypeOption[] = [
  'Rooftop Extension / Studio',
  'Café / Restaurant Pavilion',
  'Farmhouse / Eco-Resort',
  'Commercial Annex / Office',
  'Turnkey Interior Fit-Out',
  'Custom Prefab Requirement',
];

const LOCATIONS = [
  'Chennai City',
  'ECR / Mahabalipuram',
  'Kanchipuram / Chengalpattu',
  'Other Tamil Nadu',
  'South India Region',
];

const BUDGETS = [
  'Under ₹10 Lakhs',
  '₹10 Lakhs – ₹25 Lakhs',
  '₹25 Lakhs – ₹50 Lakhs',
  'Above ₹50 Lakhs',
  'Flexible / Undecided',
];

const TIMELINES = [
  'Immediately (Within 2 Weeks)',
  'Within 1 – 2 Months',
  'Planning Phase (3+ Months)',
];

type FieldErrors = Partial<Record<string, string>>;

export function LeadIntakeForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [projectType, setProjectType] = useState<ProjectTypeOption>(
    'Rooftop Extension / Studio'
  );
  const [location, setLocation] = useState('Chennai City');
  const [areaSqFt, setAreaSqFt] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [timeline, setTimeline] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot
  const formLoadedAtRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateSingleField = (field: keyof typeof leadFormSchema.shape, value: string) => {
    const partialSchema = leadFormSchema.pick({ [field]: true } as Record<typeof field, true>);
    const result = partialSchema.safeParse({ [field]: value });
    if (!result.success) {
      const msg = result.error.issues[0]?.message;
      if (msg) {
        setErrors((prev) => ({ ...prev, [field]: msg }));
      }
    } else {
      clearFieldError(field);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const payload = {
      projectType,
      location,
      areaSqFt,
      budgetRange,
      timeline,
      name,
      phone,
      email,
      message,
      consent,
      website,
      formLoadedAt: formLoadedAtRef.current,
    };

    const parsed = leadFormSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? '');
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);

      // Route focus to the first invalid field
      const firstInvalidKey = Object.keys(fieldErrors)[0];
      if (firstInvalidKey && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(
          `[name="${firstInvalidKey}"]`
        );
        el?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        const errData = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          errData?.error ?? 'Unable to submit your requirement right now.'
        );
      }

      setSubmittedName(parsed.data.name);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedName(null);
    setAreaSqFt('');
    setBudgetRange('');
    setTimeline('');
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setConsent(false);
    formLoadedAtRef.current = Date.now();
    setErrors({});
    setSubmitError(null);
  };

  if (submittedName) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[2px] border border-[var(--gd-hairline)] bg-white p-8 md:p-10"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <CheckCircle2
            size={32}
            aria-hidden="true"
            className="shrink-0 text-[var(--gd-accent)]"
          />
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="gd-eyebrow text-[var(--gd-accent)]">
                Thank You · Enquiry Received
              </p>
              <h3 className="gd-h3 text-[var(--gd-ink)]">
                We&apos;ve received your requirement, {submittedName}.
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-[var(--gd-ink-muted)]">
                Our team will review your{' '}
                <strong className="text-[var(--gd-ink)]">{projectType}</strong>{' '}
                enquiry for{' '}
                <strong className="text-[var(--gd-ink)]">{location}</strong> and
                get back to you within 24 hours to schedule a free site check.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[var(--gd-hairline)] pt-4">
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="gd-interactive inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-[var(--gd-accent)] px-5 py-2.5 text-[0.875rem] font-semibold text-[var(--gd-ink-light)] hover:bg-[var(--gd-bg-dark)]"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="gd-interactive inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[var(--gd-ink)] px-5 py-2.5 text-[0.875rem] font-semibold text-[var(--gd-ink)] hover:bg-[var(--gd-bg-dark)] hover:text-[var(--gd-ink-light)]"
              >
                <Phone size={16} aria-hidden="true" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="gd-interactive inline-flex min-h-[44px] items-center justify-center rounded-[2px] px-4 py-2.5 text-[0.875rem] font-medium text-[var(--gd-ink-muted)] underline underline-offset-4 hover:text-[var(--gd-ink)]"
              >
                Submit Another Requirement
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="intake-heading"
      className="rounded-[2px] border border-[var(--gd-hairline)] bg-white p-6 md:p-10"
    >
      {/* Honeypot field */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="gd-website">Website</label>
        <input
          id="gd-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* 1. Project Type */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="gd-projectType"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Project Type
          </label>
          <select
            id="gd-projectType"
            name="projectType"
            value={projectType}
            onChange={(e) =>
              setProjectType(e.target.value as ProjectTypeOption)
            }
            className="gd-select"
          >
            {PROJECT_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Site Location */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="gd-location"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Site Location
          </label>
          <select
            id="gd-location"
            name="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="gd-select"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Approximate Area */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="gd-area"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Approx. Area (sq.ft.)
          </label>
          <input
            id="gd-area"
            name="areaSqFt"
            type="text"
            placeholder="e.g. 600 sq.ft."
            value={areaSqFt}
            onChange={(e) => setAreaSqFt(e.target.value)}
            className="gd-input"
          />
        </div>

        {/* 4. Target Budget Range */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="gd-budget"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Target Budget Range
          </label>
          <select
            id="gd-budget"
            name="budgetRange"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="gd-select"
          >
            <option value="">Select budget range</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* 5. Desired Start Timeline */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="gd-timeline"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Expected Start Timeline
          </label>
          <select
            id="gd-timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="gd-select"
          >
            <option value="">Select timeline</option>
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* 6. Full Name */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="gd-name"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="gd-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Anand Kumar"
            value={name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'gd-name-err' : undefined}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError('name');
            }}
            onBlur={(e) => {
              if (e.target.value.trim().length > 0) {
                validateSingleField('name', e.target.value);
              }
            }}
            className="gd-input"
          />
          {errors.name && (
            <p id="gd-name-err" role="alert" className="text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        {/* 7. Phone */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="gd-phone"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input
            id="gd-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'gd-phone-err' : undefined}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError('phone');
            }}
            onBlur={(e) => {
              if (e.target.value.trim().length > 0) {
                validateSingleField('phone', e.target.value);
              }
            }}
            className="gd-input"
          />
          {errors.phone && (
            <p id="gd-phone-err" role="alert" className="text-xs text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        {/* 8. Email */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="gd-email"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="gd-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="anand@example.com"
            value={email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'gd-email-err' : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
            }}
            onBlur={(e) => {
              if (e.target.value.trim().length > 0) {
                validateSingleField('email', e.target.value);
              }
            }}
            className="gd-input"
          />
          {errors.email && (
            <p id="gd-email-err" role="alert" className="text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        {/* 9. Project Scope & Site Constraints */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="gd-message"
            className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--gd-ink)]"
          >
            Project Scope &amp; Site Constraints <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="gd-message"
            name="message"
            rows={4}
            required
            placeholder="Tell us what you want to build (e.g. '600 sq.ft. insulated rooftop studio over an existing 2-story house in Anna Nagar...')"
            value={message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'gd-message-err' : undefined}
            onChange={(e) => {
              setMessage(e.target.value);
              clearFieldError('message');
            }}
            onBlur={(e) => {
              if (e.target.value.trim().length > 0) {
                validateSingleField('message', e.target.value);
              }
            }}
            className="gd-textarea"
          />
          {errors.message && (
            <p
              id="gd-message-err"
              role="alert"
              className="text-xs text-red-700"
            >
              {errors.message}
            </p>
          )}
        </div>
        {/* 10. Consent Checkbox */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-[0.875rem] leading-snug text-[var(--gd-ink-muted)]">
            <input
              id="gd-consent"
              name="consent"
              type="checkbox"
              checked={consent}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'gd-consent-err' : undefined}
              onChange={(e) => {
                setConsent(e.target.checked);
                clearFieldError('consent');
              }}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--gd-accent)]"
            />
            <span>
              I agree to be contacted by GreenDot Build &amp; Interiors regarding
              my enquiry, in line with our{' '}
              <Link
                href="/privacy"
                className="font-medium text-[var(--gd-accent)] underline underline-offset-4 hover:text-[var(--gd-ink)]"
              >
                Privacy Policy
              </Link>
              . <span aria-hidden="true">*</span>
            </span>
          </label>
          {errors.consent && (
            <p
              id="gd-consent-err"
              role="alert"
              className="text-xs text-red-700"
            >
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-5 rounded-[2px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {submitError}
        </div>
      )}

      <div className="mt-6 space-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="gd-interactive flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-[2px] bg-[var(--gd-bg-dark)] px-6 py-3.5 text-[0.9375rem] font-semibold text-[var(--gd-ink-light)] hover:bg-[var(--gd-accent)] disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} aria-hidden="true" className="animate-spin" />
              <span>Sending your enquiry...</span>
            </>
          ) : (
            <span>Request a free site check →</span>
          )}
        </button>

        <p className="flex items-center justify-center gap-2 text-center text-xs text-[var(--gd-ink-muted)]">
          <Lock size={13} aria-hidden="true" />
          <span>
            Your contact details are confidential and used only for site
            feasibility assessment.
          </span>
        </p>
      </div>
    </form>
  );
}

