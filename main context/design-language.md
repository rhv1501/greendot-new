# GreenDot Build & Interiors — Design Language & Visual System

**Aesthetic Direction:** *Editorial Architectural Monolith* (inspired by ECC Contracting, Olson Kundig, and contemporary architectural monographs).
**Core Principle:** Sell **architectural control, structural clarity, and predictable execution**—never sci-fi tech gimmicks.

---

## 1. Color System

Alternating **Warm Alabaster**, **Architectural Stone**, and **Monolith Black** bands create calm visual pacing with high contrast (`> 10:1` for primary copy).

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--gd-bg-alabaster` | `#F7F5F0` | Primary light canvas (Hero CTA fill, Typologies, Process, Intake) |
| `--gd-bg-stone` | `#EFECE6` | Secondary warm surface (Philosophy/Ledger, Selected Works, Leadership/FAQ) |
| `--gd-bg-dark` | `#111614` | Monolith Black (Hero base, Engineering Systems band, Footer, Mobile Nav Drawer) |
| `--gd-bg-dark-elevated` | `#181F1C` | Active dark tab surface |
| `--gd-ink` | `#141816` | Primary dark ink |
| `--gd-ink-muted` | `#5C6460` | Secondary body copy & metadata on light surfaces |
| `--gd-ink-light` | `#F7F5F0` | Primary light ink on dark surfaces |
| `--gd-ink-light-muted` | `#9EA8A2` | Secondary copy & labels on dark surfaces |
| `--gd-accent` | `#1B4D3E` | Restrained Forest Accent (eyebrows, list markers, active borders, positive metrics) |
| `--gd-accent-soft` | `#3A7D66` | Subtle sage highlight |
| `--gd-hairline` | `#DDD8CE` | 1px structural borders on light surfaces |
| `--gd-hairline-dark` | `rgba(247, 245, 240, 0.14)` | 1px structural borders on dark surfaces |

---

## 2. Typography (`next/font/google`)

### Font Pairing
1. **Display / Headings (`--gd-font-serif`):** `Instrument Serif` (`weight: 400`, normal & italic). Used at `font-weight: 400` with tight tracking (`-0.02em` to `-0.025em`) and `text-wrap: balance`. Never bolded artificially.
2. **Body / Technical UI (`--gd-font-sans`):** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`). Paired with `font-variant-numeric: tabular-nums` for all metrics, timelines, areas, and BOQ figures.

### Fluid Type Scale
- **Hero H1:** `clamp(3rem, 6vw, 5.5rem)`, `line-height: 1.02`, `letter-spacing: -0.025em`
- **Section H2:** `clamp(2.25rem, 4.2vw, 3.75rem)`, `line-height: 1.08`, `letter-spacing: -0.02em`
- **Card / Protocol H3:** `1.5rem` – `1.85rem`, `line-height: 1.15`
- **Eyebrow Label:** `0.75rem`, `font-weight: 600`, `letter-spacing: 0.14em`, `text-transform: uppercase`
- **Body Copy:** `1rem` (`16px`), `line-height: 1.65` – `1.7`

---

## 3. Spatial Grid & Surface Rules

- **Max Container Width:** `1320px`, centered, horizontal padding `2.5rem` (desktop) / `1.25rem` (mobile).
- **Section Vertical Padding:** `7rem` top/bottom (desktop) / `4rem` top/bottom (mobile).
- **Corners:** Crisp architectural `2px` border-radius on buttons, inputs, and form containers; `0px` on editorial photography frames.
- **Dividers:** Use `1px solid var(--gd-hairline)` and `2px solid var(--gd-ink)` top rules instead of drop shadows or heavy card boxes.

---

## 4. Motion Choreography (Lenis + GSAP ScrollTrigger)

- **Smooth Scroll (`Lenis`):**
  - `duration: 1.1`, `easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `wheelMultiplier: 0.95`.
  - Synced to `ScrollTrigger.update` via `gsap.ticker`.
  - Anchor links scroll with `offset: -76` to clear the sticky header.
- **Hero Entrance:** Staggered upward reveal (`y: 20 -> 0`, `opacity: 0 -> 1`, `duration: 0.85`, `stagger: 0.08`, `power3.out`).
- **Scroll Reveals (`.gd-reveal`):** Triggered at `top 88%`, `once: true`, `y: 24 -> 0`, `duration: 0.75`.
- **Image Scale-In (`.gd-img-reveal`):** Images inside `overflow: hidden` frames settle smoothly from `scale: 1.06 -> 1.0` (`duration: 1.1`, `power2.out`).
- **Reduced Motion:** If `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, skip Lenis and GSAP entrance/scroll animations completely.

---

## 5. Mobile-Native Hygiene

- **Viewport Meta:** `width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content`.
- **Safe Areas:** Apply `env(safe-area-inset-top)` to sticky header and mobile nav drawer; `env(safe-area-inset-bottom)` to footer and mobile drawer.
- **Touch Targets & Delays:** `touch-action: manipulation` on all interactive controls; minimum `44px–48px` tap height on mobile buttons and nav toggles; `-webkit-tap-highlight-color: transparent`.
- **iOS Input Zoom Prevention:** `font-size: 16px` minimum on all `input`, `select`, `textarea`.
- **Capability-Gated Hovers:** Wrap all `:hover` styles in `@media (hover: hover) and (pointer: fine)` so touch devices never suffer sticky hover states. Use `:active { transform: scale(0.98); }` for immediate tap feedback.
- **Hero Height:** Use `min-height: 100svh` (never `100vh` or `100dvh` on marketing heroes) to prevent URL-bar layout shifts.

---

## 6. Strictly Forbidden Patterns (Anti-Patterns)

Never introduce:
- Glowing neon LEDs, pulsing status dots, or sci-fi/HUD viewports
- Fake GPS telemetry coordinates or CAD crosshairs
- Skeuomorphic hex screws, rocker switches, or Web Audio API click sounds
- Excessive glassmorphism, loud gradients, or bubbly rounded cards
- Heavy 3D/WebGL runtimes on the landing page

