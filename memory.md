# PROJECT MEMORY & PROGRESS LOG: GreenDot Build & Interiors

**Last Updated:** 2026-11-18  
**Project:** Premium Custom WordPress Website (Full Site Editing)  
**Client/Brand:** GreenDot Build & Interiors  
**Founder:** Hakash R (Construction & Project Management, 5+ yrs experience, 100+ sites)  
**Primary Region:** Chennai & South India  
**Target Delivery:** Custom Block Theme (`greendot-theme`) + Companion Plugin (`greendot-core`)

---

## 1. Project Context & Non-Negotiables
- **Structural Convention (AGENTS.md):**
  - Global Root: Contains shared `self-skill/` and `research/` folders accessible across all projects.
  - Project Folder (`greendot-build-and-interiors/`): Holds its own dedicated `plan.md`, `memory.md`, and `brandbrief.md` alongside the full WordPress code (`theme/` and `plugin/`).
- **Authoritative Engineering Standards:**
  - `wordpress.md`: Strict Full Site Editing block theme structure (`theme.json` v3), decoupled CPT in companion plugin, 100% output escaping, robust nonces/capabilities, WCAG 2.2 AA accessibility, Core Web Vitals (LCP < 2.5s, CLS < 0.1, INP < 200ms).
  - `brandbrief.md`: Customized prefabricated construction + interiors. Brand philosophy: "Sustainable solutions. Defined timelines. Agreed costs. End-to-end execution." Primary CTA: "Tell us what you want to build."
  - `system.md`: Editorial architectural aesthetic, restrained green accents, zero generic stock slop, mobile-first, server-rendered.
  - `seo.md`: Semantic HTML, JSON-LD schema graph (Organization, LocalBusiness, Service, BreadcrumbList, FAQPage), no keyword-stuffing.
- **Copy & Claim Guardrails:** Never fabricate project statistics, warranties, fake reviews, or universal guarantees. All contact/address details follow clean placeholder patterns for client handover.

---

## 2. Directory Architecture Reference
```
/mnt/data/Wrodpress Dev Workspace/
├── AGENTS.md                                  # Master workspace rules & file routing protocol
├── wordpress.md                               # Universal WordPress engineering standards
├── seo.md                                     # Universal Technical SEO, AEO & GEO framework
├── self-skill/                                # Shared reusable skills & code patterns
│   ├── wp-block-theme-engineering.md
│   ├── wp-gutenberg-block-and-pattern-craft.md
│   ├── wp-security-hardening-standards.md
│   ├── wp-technical-seo-and-schema.md
│   └── wp-performance-and-cwv.md
├── research/                                  # Shared domain research & benchmarks
│   ├── brand-discovery-and-positioning.md
│   ├── wordpress-fse-and-theme-json-v3.md
│   ├── competitive-and-editorial-design-analysis.md
│   └── technical-seo-aeo-geo-framework.md
└── greendot-build-and-interiors/              # Dedicated Project Directory
    ├── AGENTS.md                              # Project-specific guidelines & boundaries
    ├── plan.md                                # Master project plan & roadmap
    ├── memory.md                              # Active progress log & state tracking (this file)
    ├── brandbrief.md                          # Authoritative brand truth & copy rules
    ├── system.md                              # UX strategy, UI architecture & design tokens
    ├── theme/greendot-theme/                  # Block theme presentation layer
    └── plugin/greendot-core/                  # Companion plugin business logic layer
```

---

## 3. Progress Tracker

| Stage | Description | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Repository & Environment Discovery | ✅ Completed | Inspected tools, versions, and skill sets. |
| **Phase 2** | Architecture & Boundaries Definition | ✅ Completed | Theme vs. Plugin separation established. |
| **Phase 3** | Creative Direction & Design System | ✅ Completed | Palette, typography, and motion rules set. |
| **Phase 4** | Setup Plan, Memory, Skills & Research Folders | ✅ Completed | `plan.md`, `memory.md`, `self-skill/`, `research/` initialized. |
| **Phase 5** | Scaffold Project Directory & Core Files | ✅ Completed | `greendot-build-and-interiors` populated with theme & plugin. |
| **Phase 6** | Block Patterns & FSE Templates Setup | ✅ Completed | 11 patterns, 6 templates, 3 template parts ready. |
| **Phase 7** | CPT, Meta, Forms & Security Logic | ✅ Completed | `greendot-core` companion plugin active with CPT & Schema. |
| **Phase 8** | Block Validation Fixes & Awwwards-Caliber Elevation | ✅ Completed | Fixed preset errors, form shortcode, elevated architectural imagery & design system. |
| **Phase 9** | 3D WebGL Viewport, Skeuomorphism & Reference Synthesis | ✅ Completed | Built Three.js Digital Twin, CAD HUD telemetry, skeuomorphic switchboard console, 3D card tilt & GSAP counters (Turner, Suffolk & Ryan Companies inspired). |
| **Phase 10** | Live User Verification & Polish | ⏳ Active | Ready for user review on http://green-dot.local/. |

---

## 4. Key Architectural Decisions Recorded
1. **Slug Normalization Gotcha:** In `theme.json` v3, preset slugs pass through `_wp_to_kebab_case()`. Slugs such as `3xl` emit `--wp--preset--font-size--3-xl`. Hand-coded CSS must reference the emitted kebab-case token to avoid silent fallbacks.
2. **CPT Persistence:** `project` custom post type and `project_category` taxonomy belong exclusively in `greendot-core` plugin so content survives future theme switches.
3. **No External CSS Framework:** The theme uses pure native WordPress block styles and custom CSS custom properties generated by `theme.json`. No bulky Tailwind runtime or Bootstrap dependencies.
4. **Editorial Image Treatment:** Full-width photographic storytelling with 1:1, 4:3, and 16:9 aspect ratios explicitly set to prevent CLS.
5. **Two-Tier Storage & Retrieval Protocol:** Formally codified workspace data routing matrix between Global Scope (`wordpress.md`, `seo.md`, `self-skill/`, `research/`, root `AGENTS.md`) and Project Scope (`plan.md`, `memory.md`, `brandbrief.md`, `system.md`, `AGENTS.md`) to guarantee strict context isolation and zero cross-contamination.
6. **Block Validation & Gutenberg Grammar Hardening:** Eradicated invalid `var:preset|border-radius|sm` comments that caused Gutenberg block recovery failures in WordPress 6.4–6.8; migrated contact form to native shortcode `[greendot_lead_form]` to eliminate raw HTML corruption inside `wp:group`; corrected non-existent `wp:article` to `wp:group {"tagName":"article"}`; and elevated all pattern sections with curated architectural photography and micro-interactions.
7. **Canonical Block Decoupling (Zero Inline Style Attributes):** Eliminated verbose inline typography and layout JSON from block comments (`wp:site-title`, `wp:heading`, `wp:group`) which caused strict Gutenberg DOM diffing mismatches in the Site Editor; moved all visual rules into `main.css` and `theme.json` to guarantee permanent immunity from "Block contains unexpected or invalid content" errors.
8. **Awwwards-Grade 3D WebGL & Skeuomorphic Engineering Synthesis:** Synthesized Turner Construction (monumental scale, structural authority), Suffolk (dark BIM CAD aesthetic, telemetry coordinates, digital twin modeling), and Ryan Companies (tactile materials, physical depth):
   - **Procedural 3D WebGL Viewport (`three-viewport.js`):** Interactive Three.js digital twin of a modular prefabricated pavilion with live structural layer decomposition toggles (`all`, `frame`, `shell`), mouse drag orbit, and blueprint grid.
   - **Skeuomorphic Instrument Console (`patterns/prefab-systems-comparison.php`):** Physical brushed metallic casing with hex screws, rocker switches, glowing emerald LED indicators, and thermodynamic/structural specification gauges for LGSF vs. PUF vs. Hybrid systems.
   - **Tactile Physics & Motion Engine (`tactile-interactions.js`):** 3D card tilt physics with specular light glare, Web Audio API mechanical sound clicks, and GSAP animated metric count-ups. Fully enqueued via `functions.php`.
9. **ECC Contracting Architectural Maturity & Executive Elevation:**
   - Synthesized the elite corporate architectural maturity of `ecccontracting.ae` (Engineering Contracting Company, Dubai) while preserving GreenDot's bespoke 3D WebGL & skeuomorphic tactile identity:
     - **Architectural Masthead & Sector Bar:** Introduced top hairline masthead (`01 / DESIGN-BUILD ENGINEERING • CUSTOM PREFABRICATION & INTERIORS`) and bottom sector capability marquee.
     - **Curated Portfolio Case Studies:** Filterable sector tabs (`All Sectors`, `Rooftop Residences`, `Hospitality & Cafés`, `Commercial Studios`) with architectural monograph metadata tables (System, Area, Turnkey Velocity).
     - **Value Engineering Delivery Framework:** Re-architected 8-stage customer journey with connected stage headers (`DISCOVERY`, `ENGINEERING`, `MODELING`, `CERTAINTY`, etc.).
     - **Executive Provenance Narrative:** Framed Hakash R's credibility with an architectural quotation box, curated image frame, and verified South India supervision metrics.
10. **Full Production Copywriting & Asset Synchronization (`oldcontent.md`):**
    - Extracted all authentic production copy from `oldcontent.md` and integrated across all patterns and theme files:
      - **Hero:** Synchronized sub-copy, trust micro-proof (`100% Itemized BOQ • Zero Surprise Costs • Site Feasibility in 24 Hours`), and exact performance metrics (`75% Lighter Load`, `3–4w Dry Assembly`, `R-18+ Thermal Core`).
      - **Problem Recognition:** Full 4-problem breakdown with comparative risk metrics (`Endless Site Delays`, `Roof Slab Overloading`, `Unclear Price Estimates`, `Fragmented Contractors`).
      - **Brand Promise:** GREEN (Sustainable & Site-Adaptive) vs. DOT (Planned Timeline + Agreed Cost) with authentic feature lists.
      - **Space Typologies:** Rooftop Extensions (75% Lighter), Cafés & Commercial (Turnkey Shells), Coastal Farmhouses (R-18 Thermal), and Commercial Studios (Fast Assembly).
      - **Execution Protocol:** 5-step predictable protocol with exact timelines (`24–48 Hours`, `3–5 Days`, `1–2 Days`, `1–2 Weeks`, `2–3 Weeks`).
      - **Curated Projects:** 4 verified case studies (Urban Rooftop Studio, Boutique Garden Café, Coastal Weekend Farmhouse, Commercial Design Studio Annex) with exact systems, areas, and velocities.
      - **Founder Story:** Authentic Hakash R quote and multi-state supervision track record.
      - **Commercial Governance:** 4 core commitments (`Defined Scope`, `Defined Specs`, `Variation Protocol`, `Milestone Handover`).
      - **FAQ Bank:** 6 verified technical answers from the source bank.
      - **Lead Intake Form:** Complete multi-field schema with Project Type, Site Location, Area, Budget Range, Timeline, Name, Phone, Email, and Detailed Requirement.

11. **Centered 3D Architectural Viewport, Client Model Upload & Mature Aesthetic:**
    - Re-architected `patterns/hero-architectural.php` into a **monumental, centered vertical layout**:
      - **Centered 3D Stage:** Positioned `#greendot-3d-canvas-container` horizontally in the center of the viewport (max-width 1140px, height 480px) with hairline CAD crosshairs, live BIM telemetry (`13.0827°N, 80.2707°E`), and skeuomorphic structural layer switches.
      - **User 3D Model Upload (.glb & .gltf):** Integrated client-side 3D model parsing directly via Three.js `GLTFLoader` and HTML5 `FileReader`. Users can upload their own CAD/BIM model either via the HUD upload button, the hero action button, or by direct drag-and-drop onto the 3D canvas. Automatically re-centers the model, calculates bounding boxes, auto-fits camera distance, and renders with physical PBR materials and shadow mapping. Includes instant "Revert to GreenDot Pavilion" button.
      - **CAD Wireframe & Camera Reset:** Added dedicated toggles for CAD wireframe inspection and camera reset.
      - **Viewport Content Composition (Below 3D):** Positioned status pill, monumental title (`Build the space you actually need.`), lead copy, primary action buttons, trust micro-proof, and 4-column metric instrument panel (`75% Lighter`, `3–4w Dry Assembly`, `R-18+ Heat Defense`, `100+ Sites Handed Over`) cleanly beneath the 3D viewport within a single flowing viewport composition.
      - **Mature Architectural Realism:** Replaced bright/cartoonish styles with an executive palette: anodized titanium graphite structural steel (`0x222a27`), milled gunmetal beams (`0x5c6961`), low-E architectural glass with physical light transmission (`0x769b8c`, transmission 0.86), dark smoked oak acoustic louvers (`0x3d3024`), precast basalt foundation slab (`0x18201c`), warm interior ambient glow (`0xffe2b8`), and ACES Filmic tone mapping.
    - Re-packaged distribution archives: `greendot-theme.zip` and `greendot-core.zip`.

12. **Comprehensive Mobile Responsiveness & Native-Feel Engineering Audit:**
    - **Mobile-Native Standards Ingested:** Applied Emil Kowalski's `mobile-native` guidelines:
      - Injected native viewport meta tags: `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">`, light/dark `theme-color` meta tags (`#FAF9F6` and `#10221B`), and iOS status bar styling in `functions.php`.
      - Global hygiene: Eliminated tap highlight flash (`-webkit-tap-highlight-color: transparent`), eliminated 300ms tap delay (`touch-action: manipulation`), enforced 16px input minimum to prevent iOS Safari auto-zoom, and added active press feedback (`:active { transform: scale(0.97); }`).
      - Gated all 25 hover transform/color rules behind `@media (hover: hover) and (pointer: fine)` capability queries so buttons and cards do not stay stuck in a hover state on mobile touchscreens.
      - Gated 3D mouse tilt in `tactile-interactions.js` behind fine pointer capability to eliminate touch scroll jitter.
    - **Header & Navigation on Mobile:**
      - Enabled `"overlayMenu":"mobile"` on `wp:navigation` in `parts/header.html`.
      - Styled 44x44px accessible hamburger button and full-screen frosted glass mobile overlay menu with safe-area notch and home indicator padding.
      - Added auto-closing JavaScript in `navigation.js` when in-page anchor links (`#enquire`, `#systems`, etc.) are tapped.
    - **Hero & 3D Stage on Mobile:**
      - Responsive 3D canvas height: Scales from 480px (desktop) to 300px (tablet/mobile) and 260px (compact screens <400px), maintaining visual immersion while allowing effortless vertical scrolling.
      - OrbitControls mobile touch optimization: Single-finger rotate, two-finger pan/dolly, and disabled pinch-zoom trapping on screens `<= 768px`.
      - HUD controls: Flex-wrapped top bar, compact telemetry, full-width touch targets (min 40-48px).
      - Re-architected 4-column proof metrics panel into a balanced 2x2 responsive grid on mobile screens.
      - Full-width stacked CTAs for 1-thumb ergonomics.
    - **Component & Card Grids:**
      - Responsive stacking: Problem cards, Space Typologies (`.greendot-cards-grid`), Verified Projects (`.greendot-showcase-grid`), and Transparency commitments (`.greendot-transparency-grid`) collapse cleanly to 1 column on mobile and 2 columns on tablet.
      - Instrument Console: Scaled corner screws, collapsed header bar, stacked switchboard buttons with 48px touch targets, and single-column deck layout.
      - Sector pills: Implemented native touch-momentum horizontal swipe (`-webkit-overflow-scrolling: touch; scrollbar-width: none`).
      - Lead Intake Form: Single-column row collapse with 16px inputs and 50px submit button.
      - Bumped version to `1.2.0` across `style.css` and `greendot-core.php`. Re-built distribution ZIPs.

13. **Gutenberg Block Integration for Admin 3D Model Upload (.glb/.gltf):**
    - **Admin vs. Visitor Model Authority:** Clarified that the front-end visitor should NOT upload files; the 3D model is exclusively managed by the WordPress administrator inside the Gutenberg Site Editor / Page Editor.
    - **WordPress Media Library MIME Support:** Enabled `.glb` (`model/gltf-binary`) and `.gltf` (`model/gltf+json`) via `upload_mimes` and `wp_check_filetype_and_ext` filters in both `greendot-core.php` and `functions.php`. Admins can now drag and drop `.glb` files into WordPress without "file type not permitted" errors.
    - **Bespoke Gutenberg Block (`greendot/three-viewport`):**
      - Created `blocks/three-viewport/` with `block.json` (apiVersion 3), `editor.js` (React InspectorControls + MediaUpload interface), and `render.php` (dynamic server template).
      - In the Site Editor, admins can click the 3D viewport, open the sidebar, and upload or replace any `.glb`/`.gltf` CAD model directly from their local computer or Media Library, or click "Reset to Default GreenDot Pavilion".
      - On the frontend, `three-viewport.js` reads `data-model-url`. If configured, it streams and renders the admin's model; if empty, it displays GreenDot's procedural titanium-and-glass pavilion.
      - Removed all visitor-facing upload triggers, drag-and-drop overlays, and file pickers from the public website for a clean, executive agency presentation.
    - Re-built distribution archives: `greendot-theme.zip` and `greendot-core.zip`.

14. **v2.0.0 Editorial Architectural Monolith Redesign (Full-Bleed 3D + Lenis + GSAP ScrollTrigger):**
    - **Eliminated "Techy HUD" Aesthetic:** Stripped all glowing neon LEDs, pulsing dots, fake GPS coordinates, CAD crosshairs, hex screws, rocker switches, and Web Audio API click sounds.
    - **Editorial Architectural Monolith Direction:** Implemented Warm Alabaster (`#F7F5F0`), Architectural Stone (`#EFECE6`), 1px Hairline Borders (`#DDD8CE`), and Monolith Black (`#111614`) contrast bands paired with `Instrument Serif` display typography and `Plus Jakarta Sans` technical body copy.
    - **Full-Bleed 3D Architectural Canvas:** Upgraded `greendot/three-viewport` (`render.php`, `editor.js`, `three-viewport.js`) into a full-bleed (`100svh`) atmospheric studio stage with `FogExp2`, warm architectural dusk lighting, basalt stepped plinth, timber brise-soleil louvers, low-iron glass, subtle mouse parallax, and minimalist floating layer controls (`Full Structure / Steel Frame / Envelope / Wireframe / Reset`). Retains Gutenberg Media Library `.glb`/`.gltf` admin upload.
    - **Lenis + GSAP ScrollTrigger Choreography:** Added Lenis smooth scrolling synced with GSAP ScrollTrigger for hero entrance staggers, editorial section reveals, subtle image scale-ins, and tabular metric counters.
    - **Streamlined 8-Section Homepage:** Consolidated 11 overlapping patterns into 8 cohesive, zero-fluff architectural sections (`templates/front-page.html`).

15. **v2.1.0 Video Hero, 100% Native Block Editor Parity & Performance Optimization:**
    - **Removed 3D Engine Overhead:** Removed Three.js, OrbitControls, GLTFLoader, `three-viewport.js`, and `blocks/three-viewport/` to eliminate ~650KB of blocking 3D scripts and continuous WebGL GPU loops.
    - **Native Video Cover Hero:** Replaced the 3D canvas in `patterns/hero-architectural.php` with a native Gutenberg `wp:cover` video block (`backgroundType: "video"`) so the admin can swap the background MP4/WebM video and edit all hero text, CTAs, and metrics directly in the Block Editor.
    - **100% Block-Editor Editable Patterns:** Eliminated all `<!-- wp:html -->` raw wrappers across all 8 homepage patterns (`hero-architectural.php`, `problem-recognition.php`, `solutions-grid.php`, `featured-projects-showcase.php`, `prefab-systems-comparison.php`, `customer-journey.php`, `founder-story.php`, `contact-lead-capture.php`). Every heading, paragraph, list, quote, image, button, and FAQ item uses canonical native WordPress blocks (`wp:group`, `wp:columns`, `wp:heading`, `wp:paragraph`, `wp:list`, `wp:image`, `wp:buttons`, `wp:quote`, `wp:details`, `wp:shortcode`).
    - **Performance & Editor Parity:** Added `preconnect` resource hints for Google Fonts, applied WordPress `strategy => 'defer'` to all frontend scripts (GSAP, ScrollTrigger, Lenis, theme JS), and updated `assets/css/editor.css` so all Engineering Spec panels are simultaneously visible and editable inside Gutenberg.

16. **Next.js Context & Architecture Handoff Folder (`greendot-build-and-interiors/next-js/`):**
    - Created a dedicated `next-js/` folder containing complete, self-contained context files for building the GreenDot Build & Interiors website in Next.js App Router:
      - `README.md`: Master index, RSC-first App Router structure, and Core Web Vitals targets.
      - `design-language.md`: Complete Editorial Architectural Monolith tokens (`#F7F5F0`, `#EFECE6`, `#111614`, `#1B4D3E`), `Instrument Serif` + `Plus Jakarta Sans` typography, Lenis + GSAP ScrollTrigger choreography, mobile-native hygiene, and forbidden anti-patterns.
      - `brand-and-copy-rules.md`: Brand positioning, Hakash R provenance, GREEN + DOT philosophy, and anti-hallucination guardrails.
      - `sections-architecture.md`: Full blueprint of Header, Footer, all 8 homepage sections, and `/projects` routes.
      - `data-and-seo-schema.md`: TypeScript interfaces, verified datasets, and JSON-LD Schema.org graph.
