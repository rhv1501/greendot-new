# GreenDot Build & Interiors — Data Models, Datasets & SEO Schema

## 1. TypeScript Interfaces (`src/types/greendot.ts`)

```ts
export type ProjectSector = 'rooftop' | 'cafes' | 'hospitality' | 'commercial';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  sector: ProjectSector;
  sectorLabel: string;
  location: string;
  summary: string;
  system: string;
  area: string;
  handover: string;
  image: {
    url: string;
    alt: string;
  };
}

export interface EngineeringSystem {
  id: 'lgsf' | 'puf' | 'hybrid';
  tabLabel: string;
  heading: string;
  description: string;
  highlights: string[];
  specs: Array<{ label: string; value: string }>;
}

export interface ProtocolStep {
  step: string;
  duration: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LeadFormPayload {
  projectType:
    | 'Rooftop Extension / Studio'
    | 'Café / Restaurant Pavilion'
    | 'Farmhouse / Eco-Resort'
    | 'Commercial Annex / Office'
    | 'Turnkey Interior Fit-Out'
    | 'Custom Prefab Requirement';
  location: string;
  areaSqFt?: string;
  budgetRange?: string;
  timeline?: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}
```

---

## 2. Verified Content Datasets

### A. Verified Case Studies (`PROJECTS`)
1. `urban-rooftop-studio-anna-nagar` — **Urban Rooftop Studio & Workspace** (`rooftop`, `Anna Nagar, Chennai`, `LGSF + PUF`, `600 Sq.Ft`, `3–4 Weeks`)
2. `boutique-garden-cafe-chennai` — **Boutique Garden Café Enclosure** (`cafes`, `Chennai`, `Clear-Span LGSF`, `1,150 Sq.Ft`, `4 Weeks`)
3. `coastal-weekend-farmhouse-ecr` — **Coastal Weekend Farmhouse** (`hospitality`, `East Coast Road (ECR)`, `Hybrid Steel + PUF`, `1,400 Sq.Ft`, `5 Weeks`)
4. `commercial-design-studio-annex` — **Commercial Design Studio Annex** (`commercial`, `Chennai`, `LGSF + Interiors`, `950 Sq.Ft`, `4 Weeks`)

### B. Engineering Systems (`SYSTEMS`)
1. **LGSF Steel Framing (`lgsf`):**
   - `Steel Grade`: `550 MPa High-Tensile`
   - `Dead Weight`: `~35 kg / sq.m`
   - `Clear Span`: `Up to 9.5 Meters`
   - `Erection Speed`: `10–14 Days Frame`
2. **PUF Thermal Envelope (`puf`):**
   - `Core Density`: `40 ± 2 kg/m³ Rigid PUF`
   - `Conductivity`: `0.022 W/mK`
   - `Panel Thickness`: `50mm – 100mm`
   - `Acoustic Drop`: `32–38 dB STC`
3. **Hybrid Architecture (`hybrid`):**
   - `Assembly Model`: `Dry Bolted Turnkey`
   - `Thermal Core`: `PUF + Rockwool Cavity`
   - `Glazing Spec`: `Double-Glazed Low-E`
   - `Total Handover`: `3–5 Weeks Complete`

### C. Technical FAQs (`FAQS`)
1. *What does GreenDot Build & Interiors do?*
2. *How is GreenDot different from traditional civil contractors?*
3. *Is prefabricated construction hot or noisy inside?*
4. *Will building on my rooftop cause structural cracks downstairs?*
5. *How long does a typical project take from start to handover?*
6. *Do you handle both the structural shell and interior fit-out?*

---

## 3. Technical SEO, AEO & JSON-LD Schema Graph

Render a server-side `<script type="application/ld+json">` `@graph` in `src/app/layout.tsx` and route-specific schemas in `page.tsx` / `projects/[slug]/page.tsx`:

1. **`Organization` & `LocalBusiness` (`HomeAndConstructionBusiness`):**
   - `name`: `"GreenDot Build & Interiors"`
   - `founder`: `{ "@type": "Person", "name": "Hakash R" }`
   - `areaServed`: `["Chennai", "Tamil Nadu", "South India"]`
   - `email`: `"enquiry@greendotbuild.com"`
2. **`Service`:**
   - `serviceType`: `"Customized Prefabricated Construction & Turnkey Interior Fit-Outs"`
   - `provider`: reference to `#organization`
3. **`FAQPage`:**
   - Auto-generated directly from the `FAQS` array so Answer Engines (Google AI Overviews, Perplexity, ChatGPT) and `FAQPage` rich results stay 100% synchronized with visible page text.
4. **`BreadcrumbList`:**
   - Generated per route (`/`, `/projects`, `/projects/[slug]`).

### Metadata & Core Web Vitals Checklist
- `export const metadata: Metadata` in `layout.tsx` with canonical URLs, OpenGraph, and Twitter cards.
- Dynamic `src/app/sitemap.ts` and `src/app/robots.ts`.
- All `next/image` components specify `sizes` and `aspect-ratio` containers.
- Hero video uses `preload="metadata"` and a lightweight poster fallback for instant LCP.

