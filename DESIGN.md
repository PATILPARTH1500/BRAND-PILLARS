# DESIGN.md — Brand Pillars Studios

Single source of truth for the Brand Pillars Studios web interface. Read this file before modifying any component, token, or visual layout.

## Direction

**Concept:** A Vibrant Studio Editorial showcase for an Indian digital growth and creative agency founded in 2019 — warm sunlit ivory and deep midnight indigo neutrals paired with an intentional coral, cobalt blue, emerald teal, and amber accent system, anchored by bright, relatable full-color commercial studio photography.

- **Target qualities:** Energetic yet disciplined, editorial precision, commercial clarity for Indian business owners, authentic agency warmth.
- **Avoided qualities:** Stark monochrome concrete monotony, purple-pink AI gradients, floating orbs, decorative uppercase eyebrow clutter, mixed-color words inside headings, fake metrics or mock dashboards.
- **Motion character:** Weighted architectural settle (`cubic-bezier(0.22, 1, 0.36, 1)`) driven by GSAP + ScrollTrigger for page choreography and selected React Bits components for micro-interactions. Press feedback responds within 90 ms; reduced motion replaces spatial movement with static or instant opacity changes.

## Fonts

Bundled locally via `@fontsource` (Latin subsets only, `font-display: swap`).

| Role | Family | Weights | Usage |
| --- | --- | --- | --- |
| Display | `Space Grotesk` | 500, 600, 700 | Hero H1, section headings, major titles, `2019` anchor |
| Body / UI | `DM Sans` | 400, 500, 600 | Prose, navigation links, buttons, form labels, descriptions, metadata labels |
| Numeric / Data | `Geist Mono` | 400, 500 | Strictly numbers, currency (`₹`), ROAS, percentages, formulas, years, index numerals (`01`–`11`) |

**Rule:** `Geist Mono` must never be used as a costume on ordinary text labels or prose.

## Type Scale

| Role | Size | Line Height | Tracking | Weight |
| --- | --- | --- | --- | --- |
| Display Hero | `clamp(2.25rem, 4.55vw, 4.45rem)` | `0.98` | `-0.04em` | 700 |
| Section H2 | `clamp(2.2rem, 4.4vw, 3.85rem)` | `0.98` | `-0.035em` | 700 |
| Sub-heading H3 | `clamp(1.35rem, 2.2vw, 2rem)` | `1.15` | `-0.025em` | 700 |
| Lead Body | `18px`–`20px` | `1.6` | `0` | 400 |
| Body | `15px`–`16px` | `1.65` | `0` | 400 |
| UI Label / Nav | `13px`–`14px` | `1.3` | `0` | 500 |
| Numeric Caption | `11px`–`12px` | `1.4` | `0.02em` | 500 (tabular-nums) |

## Color System

Closed palette tokens declared in `src/index.css` `@theme`:

| Token | Hex | Role |
| --- | --- | --- |
| `--color-bp-black` | `#0f1020` | Primary ink on light; full-bleed midnight indigo dark bands |
| `--color-bp-charcoal` | `#1a1c33` | Raised dark surface (panels, interactive rows on dark) |
| `--color-bp-dark` | `#2c2e45` | Hairline borders on dark; strong secondary body copy |
| `--color-bp-medium` | `#585b73` | Accessible muted text on light |
| `--color-bp-muted` | `#a6aac2` | Accessible muted text on `#0f1020` |
| `--color-bp-light` | `#e2dfd6` | Warm hairline borders and rules on light canvas |
| `--color-bp-offwhite` | `#f5f2eb` | Alternating subtle warm tonal section surface |
| `--color-bp-white` | `#fffdf9` | Primary warm studio canvas; ink on dark bands |
| `--color-bp-coral` | `#c62e18` | Primary vibrant action accent on light (CTAs, active nav, focus rings, key markers) |
| `--color-bp-coral-soft` | `#ff7a59` | High-contrast coral accent on dark bands |
| `--color-bp-blue` | `#2457f5` | Cobalt secondary accent on light (services, web origin, hospital case study, engagement models) |
| `--color-bp-blue-soft` | `#7aa4ff` | High-contrast cobalt accent on dark bands |
| `--color-bp-teal` | `#0a7e73` | Emerald teal accent on light (WhatsApp CTA, garment case study leads allocation) |
| `--color-bp-teal-soft` | `#2dd4bf` | High-contrast teal accent on dark bands |
| `--color-bp-amber` | `#b45309` | Warm amber accent on light |
| `--color-bp-amber-soft` | `#fbbf24` | High-contrast marigold amber accent on dark bands (timeline, focus ring on dark, One Partner) |

**Prohibited color patterns:** No purple-pink AI gradients, no neon glows, no colored words randomly injected inside section headings.

## Photography

- Full-color, bright, sunlit, relatable commercial studio photography (never monochrome concrete or abstract brutalism).
- Stored as optimized RGB WebP (`quality=84, method=6`, max width `1280px`) in `public/images/` via `.bp-photo` (zero grayscale filters).
- Zero garbled embedded text, brand logos, or watermarks.

## Spacing & Layout

- Base spacing unit: `4px` (scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`).
- Max container width: `1440px` (`px-6 md:px-10 lg:px-14`).
- Section vertical rhythm: `py-20 md:py-28 lg:py-32`.
- Breakpoints: mobile `390px`, tablet `768px`, laptop `1024px`, desktop `1440px`.

## Shape, Borders & Depth

- Sharp architectural corners (`0px` default radius across plates, inputs, drawers, and buttons).
- Separation via `1px` hairlines (`#E2DFD6` on light, `#2C2E45` on dark) and tonal plane shifts (`#FFFDF9` / `#F5F2EB` / `#0F1020`).
- Shadows reserved strictly for floating overlays/drawers; zero colored glow shadows.

## Components

- **Primary Button:** Height `48px` (`h-12`), horizontal padding `28px`, sentence-case `14px` semibold, `#C62E18` background / `#FFFDF9` text (hover: `#0F1020` on light or `#FFFDF9`/`#0F1020` on dark), instant tactile press feedback (`active:scale-[0.975]`).
- **WhatsApp Action:** `#0A7E73` emerald teal background / `#FFFDF9` text.
- **Secondary Action:** Plain text link with architectural bottom underline that shifts to `#C62E18` on hover.
- **Form Inputs:** Transparent background, `1px` bottom border (`#2C2E45` on dark, focus `#FF7A59`), persistent sentence-case label above input, error message directly beneath.
- **Icons:** `lucide-react`, stroke `1.75`, sizes `14px`–`20px`.

## Selected React Bits Components (`src/components/reactbits/`)

1. `SplitText.tsx` — Masked GSAP hero typography entrance.
2. `ScrollReveal.tsx` — Editorial scroll-linked statement transition.
3. `Magnet.tsx` — Pointer-responsive magnetic pull on primary CTAs (desktop pointer-fine only).
4. `ClickSpark.tsx` — Subtle coral/cobalt/marigold micro-spark feedback on primary proposal CTA clicks.
5. `Noise.tsx` — Faint architectural grain texture inside dark signature bands (`opacity: 0.035`, `fps: 0`).

## Motion Rules

- GSAP + `ScrollTrigger` own page-level entrances, image reveals, and timeline progress lines (`scaleX`).
- Framer Motion (`framer-motion`) owns state transitions: accordion/tab panels, `layoutId` active indicators, and slide-over drawers.
- Zero `transition: all`. Animate `transform`, `opacity`, and `clip-path` only.
- `prefers-reduced-motion: reduce` disables spatial movement and counters immediately while retaining state feedback.

## Voice & Copy

- Written in natural, straightforward Indian business English.
- Preserve every official fact verbatim: founded `2019`, founder `Hassan`, tagline `Building Brands. Creating Possibilities. Driving Growth.`, all 7 service categories, all 11 industries, custom proposal model (zero fabricated rupee packages), and all 3 supplied PDF case studies with exact figures and disclaimers.
