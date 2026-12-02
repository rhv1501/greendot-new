# GreenDot Build & Interiors — Sections & Page Architecture

The website follows a streamlined **8-section homepage narrative** alternating light (`#F7F5F0` / `#EFECE6`) and dark (`#111614`) bands, plus `/projects` and `/projects/[slug]` routes.

---

## Global Chrome

### Header (`Sticky`)
- **Surface:** `rgba(247, 245, 240, 0.92)` with `backdrop-filter: blur(14px)`, `1px solid #DDD8CE` bottom border, `padding-top: max(1rem, env(safe-area-inset-top))`.
- **Left:** `GreenDot` (`Instrument Serif`, `1.5rem`) + `Build & Interiors` tagline (`0.6875rem` uppercase, `1px` left divider; hidden below `782px`).
- **Right Nav Links:** `Philosophy` (`/#philosophy`), `Projects` (`/#projects`), `Systems` (`/#systems`), `Process` (`/#process`), `About` (`/#about`), `Enquire` (`/#enquire`, solid `#111614` CTA button).
- **Mobile (`<= 782px`):** `44x44px` menu toggle opening a fullscreen `#111614` drawer with `Instrument Serif` `1.85rem` links, auto-closing on anchor tap.

### Footer (`#111614` Monolith Black)
- **3-Column Top Grid (`42% / 28% / 30%`, collapses to 1 col on mobile):**
  1. Brand summary: *"GreenDot Build & Interiors — Customized prefabricated construction & turnkey interior fit-outs in Chennai & South India. Sustainable solutions. Defined timelines. Agreed costs."*
  2. Navigation links: Philosophy, Selected Works, Engineering Systems, Execution Protocol, Start a Project.
  3. Practice & Contact: `Chennai, Tamil Nadu`, `enquiry@greendotbuild.com`, `Led by Hakash R · 100+ Sites Supervised`.
- **Bottom Bar:** Copyright + `Prefabricated Architecture & Turnkey Interiors · South India` with `env(safe-area-inset-bottom)` padding.

---

## Homepage: 8 Streamlined Sections

### Section 00 — Hero Architectural (`min-height: 100svh`, `#111614`)
- **Background:** Full-bleed `<video autoPlay muted loop playsInline preload="metadata">` with a `60%` `#111614` scrim overlay (`object-fit: cover`).
- **Content (Bottom-aligned inside `1320px` container):**
  - **Eyebrow:** `Chennai & South India · Prefabricated Architecture & Turnkey Interiors`
  - **H1:** `Build the space you actually need.`
  - **Lead:** `Custom structural steel shells and turnkey interior fit-outs. Engineered for 75% lighter slab load, 3-week dry assembly, and guaranteed itemized BOQ costs.`
  - **CTAs:**
    - Primary (`#F7F5F0` bg, `#141816` ink): `Tell us what you want to build →` (`#enquire`)
    - Ghost (`rgba(17,22,20,0.45)` + blur): `Selected Works` (`#projects`)
- **Bottom 1px Metrics Strip (4 cols desktop, 2x2 mobile):**
  - `75%` — `Lighter Slab Load`
  - `3–4 wks` — `Dry On-Site Assembly`
  - `R-18+` — `Thermal Envelope`
  - `100+` — `Sites Handed Over`

---

### Section 01 — The GreenDot Philosophy & Contrast Ledger (`#philosophy`, `#EFECE6`)
- **Eyebrow:** `01 / The GreenDot Philosophy`
- **H2:** `Bridging architectural vision with predictable execution.`
- **Part A — Dual Pillar Grid (2 cols desktop, 1 col mobile):**
  - **GREEN — Sustainable & Site-Adaptive:** PUF insulation, cold-formed LGSF steel, fibre cement; 75% lighter dead load, solar heat rejection, zero wet curing waste.
  - **DOT — Planned Timeline + Agreed Cost:** Itemized BOQ locked before kickoff, milestone-linked commercial terms, single-team accountability.
- **Part B — 1px Architectural Contrast Ledger (`Conventional Brick Masonry vs. GreenDot Prefab`):**
  4 rows (`1fr 1.4fr 1.4fr` desktop, 1 col mobile):
  1. `Timeline Risk`: ~~6+ months wet curing & monsoon delays~~ → **3–4 weeks factory-precision dry assembly**
  2. `Structural Load`: ~~Heavy dead weight risking terrace slab cracks~~ → **75% lighter load distributed on column points**
  3. `Budget Clarity`: ~~Vague per-sq.ft quotes & mid-build escalations~~ → **100% itemized BOQ locked before site work**
  4. `Coordination`: ~~Fragmented civil, fabrication & interior vendors~~ → **Unified engineering & interior handover team**

---

### Section 02 — Space Typologies (`#solutions`, `#F7F5F0`)
- **Eyebrow:** `02 / Space Typologies`
- **H2:** `Customized prefabrication paired with turnkey interiors.`
- **4-Column Grid (2 cols `<= 1024px`, 1 col `<= 768px`):**
  Each card has a `4:5` image (`.gd-img-reveal`), 1px meta bar, serif H3, description, and system spec tag:
  1. `01 / ROOFTOP EXTENSIONS · 75% LIGHTER` — **Terrace Studios & Slab Additions** (`LGSF Steel + PUF Core + Fibre Cement`)
  2. `02 / CAFÉS & COMMERCIAL · 3–4 WEEKS` — **Fast-Track Dining & QSR Pavilions** (`Clear-Span LGSF + Glazed Facade`)
  3. `03 / FARMHOUSES & STAYS · R-18+ THERMAL` — **Coastal Retreats & Eco-Cottages** (`Hybrid Steel + PUF + Acoustic Timber`)
  4. `04 / WORKSPACES & INTERIORS · TURNKEY BOQ` — **Commercial Annexes & Fit-Outs** (`Drywall Partitions + Custom Joinery`)

---

### Section 03 — Selected Built Works (`#projects`, `#EFECE6`)
- **Header:** Split header with `03 / Selected Built Works` / `Architectural projects & prefab shells.` + `View Full Archive →` (`/projects`).
- **Filter Tabs (horizontal touch-scrollable on mobile):** `All Sectors`, `Rooftop Studios`, `Cafés & Retail`, `Coastal Farmhouses`, `Studio Annexes`.
- **2×2 Project Grid (1 col mobile):**
  Each card has a `16:10` image, location eyebrow, serif H3, summary, and 3-column 1px spec footer (`System | Area | Handover`):
  1. **Urban Rooftop Studio & Workspace** — Anna Nagar, Chennai · `LGSF + PUF` · `600 Sq.Ft` · `3–4 Weeks`
  2. **Boutique Garden Café Enclosure** — Chennai · `Clear-Span LGSF` · `1,150 Sq.Ft` · `4 Weeks`
  3. **Coastal Weekend Farmhouse** — East Coast Road (ECR) · `Hybrid Steel + PUF` · `1,400 Sq.Ft` · `5 Weeks`
  4. **Commercial Design Studio Annex** — Chennai · `LGSF + Interiors` · `950 Sq.Ft` · `4 Weeks`

---

### Section 04 — Structural Engineering Spec Sheet (`#systems`, `#111614` Dark Band)
- **Eyebrow:** `04 / Structural Engineering`
- **H2:** `Matched to your span, slab & climate.`
- **3-Column Tab Selector (`1px` hairline grid, collapses to 1 col on mobile):**
  - `01 · LGSF Steel Framing`
  - `02 · PUF Thermal Envelope`
  - `03 · Hybrid Architecture`
- **Active Panel Layout (`1.2fr 0.9fr`):** Left narrative + 3-bullet checklist; Right 4-row 1px key/value engineering matrix (see `data-and-seo-schema.md` for exact values).

---

### Section 05 — Execution Protocol & Commercial Governance (`#process`, `#F7F5F0`)
- **Eyebrow:** `05 / Execution & Governance`
- **H2:** `Five predictable stages from feasibility to keys.`
- **5-Row Architectural List (`180px 1.1fr 1.5fr` desktop, 1 col `<= 1024px`):**
  - `01 · 24–48 Hours` — Discovery & Site Feasibility
  - `02 · 3–5 Days` — Concept & 3D Architectural Layout
  - `03 · 1–2 Days` — Itemized BOQ & Scope Lock
  - `04 · 1–2 Weeks` — Off-Site Precision Fabrication
  - `05 · 2–3 Weeks` — Dry Assembly & Turnkey Handover
- **4-Column Governance Grid (`2px` top rules):** `Defined Scope`, `Defined Specs`, `Variation Protocol`, `Milestone Handover`.

---

### Section 06 & 07 — Leadership & Technical FAQ (`#about` & `#faq`, `#EFECE6`)
- **Leadership Split (`0.85fr 1.15fr`):**
  - Left: `4:5` portrait/site supervision photo with bottom caption (`HAKASH R — Founder & Principal Project Engineer`).
  - Right: `06 / Leadership & Provenance`, H2 (`Built on practical construction & project management.`), bio (5+ yrs, 100+ sites, 6 states), serif blockquote, and 3-column stat bar (`5+ Yrs`, `100+`, `6 States`).
- **Technical FAQ Split (`0.65fr 1.35fr`):**
  - Left: `07 / Technical Reference` + `Frequently Asked Questions`.
  - Right: 6 native `<details>/<summary>` accordions with `+` / `−` indicators.

---

### Section 08 — Project Feasibility Intake (`#enquire`, `#F7F5F0`)
- **2-Column Split (`0.85fr 1.15fr`):**
  - Left: `08 / Project Feasibility Intake`, H2 (`Ready to build with total certainty?`), lead copy, 3-item checklist, and Direct Engineering Desk (`enquiry@greendotbuild.com`).
  - Right: `#FFFFFF` card (`1px solid #DDD8CE`, `2.5rem` padding) hosting the 9-field requirement intake form (Project Type, Site Location, Approx Area, Budget Range, Start Timeline, Full Name, Phone, Email, Project Scope & Site Constraints) + submit CTA (`Tell Us What You Want To Build →`).

---

## Additional Routes
- **`/projects`:** Server-rendered archive of all `ProjectCaseStudy` entries with sector filtering.
- **`/projects/[slug]`:** Dedicated architectural monograph page generated via `generateStaticParams()` with full specs, site constraints, gallery, and contextual `#enquire` CTA.

