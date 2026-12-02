# GreenDot Build & Interiors — Next.js Engineering & Design Context

This directory is the **complete, self-contained handoff specification** for building the **GreenDot Build & Interiors** web application in **Next.js (App Router, TypeScript, React Server Components)**.

It synthesizes the authoritative brand truth ([`../brandbrief.md`](../brandbrief.md)), UX/conversion strategy ([`../system.md`](../system.md)), SEO standards ([`../../seo.md`](../../seo.md)), and the matured **v2.1.0 Editorial Architectural Monolith** design system implemented in the WordPress theme.

---

## 1. Context Files Index

| File | Purpose |
| :--- | :--- |
| [`design-language.md`](./design-language.md) | Color tokens, `Instrument Serif` + `Plus Jakarta Sans` type scale, 1px hairline grid rules, Lenis + GSAP motion choreography, mobile-native hygiene, and forbidden anti-patterns. |
| [`brand-and-copy-rules.md`](./brand-and-copy-rules.md) | Brand positioning, founder provenance (Hakash R), GREEN + DOT philosophy, Chennai/South India scope, and strict anti-hallucination copy guardrails. |
| [`sections-architecture.md`](./sections-architecture.md) | Complete 8-section homepage blueprint (video hero, contrast ledger, typologies, projects, spec sheet, execution protocol, leadership/FAQ, lead intake), Header, Footer, and mobile breakpoints. |
| [`data-and-seo-schema.md`](./data-and-seo-schema.md) | TypeScript interfaces, structured datasets (4 case studies, 3 prefab systems, 5 protocol steps, 6 FAQs, 9-field lead form), and Schema.org JSON-LD graph. |

---

## 2. Target Next.js Architecture

- **Framework:** Next.js App Router (`src/app/`) with strict TypeScript.
- **Rendering Strategy (Server-First):**
  - Default every route and section to **React Server Components (RSC)**.
  - Isolate `"use client"` strictly to interactive islands:
    - `LenisProvider` / `ScrollChoreography` (Lenis + GSAP ScrollTrigger)
    - `ProjectFilterGrid` (sector filter tabs)
    - `SystemsSpecTabs` (`LGSF / PUF / Hybrid` tab switcher)
    - `FaqAccordion` (or native `<details>/<summary>` for zero-JS progressive disclosure)
    - `LeadIntakeForm` (form state, validation, Server Action / Route Handler submission)
    - `MobileNavDrawer` (accessible fullscreen mobile menu)
- **Media & Fonts:**
  - `next/font/google` for `Instrument_Serif` (weight `400`, normal & italic) and `Plus_Jakarta_Sans` (`400`, `500`, `600`, `700`).
  - `next/image` with explicit aspect ratios (`4/5`, `16/10`) to guarantee `CLS < 0.1`.
  - Native `<video autoPlay muted loop playsInline preload="metadata">` inside the `100svh` hero with a dark scrim overlay.
- **Performance Targets:**
  - `LCP < 2.5s`, `CLS < 0.1`, `INP < 200ms`.
  - Minimal client-side JS; zero heavy 3D/WebGL runtimes.

---

## 3. Recommended App Directory Structure

```text
src/
├── app/
│   ├── layout.tsx                 # Fonts, metadata, LenisProvider, Header, Footer, JSON-LD
│   ├── page.tsx                   # 8-section architectural homepage (RSC)
│   ├── projects/
│   │   ├── page.tsx               # Full portfolio archive (RSC)
│   │   └── [slug]/page.tsx        # Single case study monograph (RSC + generateStaticParams)
│   ├── api/leads/route.ts         # Lead form POST endpoint (or Server Action)
│   ├── sitemap.ts                 # Dynamic XML sitemap
│   └── robots.ts                  # Robots directives
├── components/
│   ├── layout/                    # Header, MobileNavDrawer, Footer
│   ├── sections/                  # HeroVideo, PhilosophyLedger, Typologies, ProjectsShowcase, SystemsSpec, ExecutionProtocol, LeadershipFaq, LeadIntake
│   └── motion/                    # LenisScrollWrapper, RevealGroup
├── data/                          # Typed static/CMS data (projects, systems, protocol, faqs)
└── lib/                           # Schema JSON-LD builders, form validation (zod)
```

