# DESIGN.md — Brand Pillars Studios

Single source of truth for the Brand Pillars Studios web interface. Read this file before modifying any component, token, or visual layout.

## Direction

**Concept:** An architectural print-studio monograph for an Indian digital growth and technology agency founded in 2019 — crisp structural black, white, and cool neutral surfaces paired with disciplined electric blue reserved exclusively for interaction, emphasis signals, and navigation state.

- **Target qualities:** Editorial precision, commercial clarity for Indian business owners, calm authority.
- **Avoided qualities:** Template agency SaaS look, multi-color gradients, floating orbs, decorative uppercase eyebrow clutter, mixed-color words inside headings, fake metrics or mock dashboards.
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
| Display Hero | `clamp(2.65rem, 5.5vw, 5.25rem)` | `0.95` | `-0.04em` | 700 |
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
| `--color-bp-black` | `#080808` | Primary ink on light; full-bleed dark editorial bands |
| `--color-bp-charcoal` | `#191919` | Raised dark surface (panels, interactive rows on dark) |
| `--color-bp-dark` | `#2a2a2a` | Hairline borders on dark; strong secondary body copy |
| `--color-bp-medium` | `#5e5e5e` | Accessible muted text on white (`> 6.4:1` contrast) |
| `--color-bp-muted` | `#9a9a9a` | Accessible muted text on `#080808` (`> 7.1:1` contrast) |
| `--color-bp-light` | `#e5e5e5` | Hairline borders and rules on light canvas |
| `--color-bp-offwhite` | `#f5f5f5` | Alternating subtle tonal section surface |
| `--color-bp-white` | `#ffffff` | Primary canvas; ink on dark bands |
| `--color-bp-blue` | `#2563eb` | Strategic interactive accent on light (primary CTAs, active nav rule, focus rings, key bars) |
| `--color-bp-blue-soft` | `#8ab4ff` | High-contrast accent on `#080808` / `#191919` (`> 9.4:1` contrast) |

**Contrast pairings verified:**
- `#080808` on `#FFFFFF` (19.9:1)
- `#2A2A2A` on `#FFFFFF` (14.4:1)
- `#5E5E5E` on `#FFFFFF` (6.5:1)
- `#FFFFFF` on `#2563EB` (5.17:1 — passes WCAG AA normal text & non-text UI)
- `#8AB4FF` on `#080808` (9.6:1)
- `#E5E5E5` on `#080808` (15.8:1)

**Prohibited color patterns:** No purple/indigo gradients, no neon glows, no multi-color accents, no colored words randomly injected inside section headings.

## Spacing & Layout

- Base spacing unit: `4px` (scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`).
- Max container width: `1440px` (`px-6 md:px-10 lg:px-14`).
- Section vertical rhythm: `py-20 md:py-28 lg:py-32`.
- Breakpoints: mobile `390px`, tablet `768px`, laptop `1024px`, desktop `1440px`.
- Adjacent sections alternate canvas tone or structural family (never two identical card grids back to back).

## Shape, Borders & Depth

- Sharp architectural corners (`0px` default radius across plates, inputs, drawers, and buttons — no pill button spam, no rounded SaaS cards).
- Separation via `1px` hairlines (`#E5E5E5` on light, `#2A2A2A` on dark) and tonal plane shifts (`#FFFFFF` / `#F5F5F5` / `#080808`).
- Shadows reserved strictly for floating overlays/drawers; zero colored glow shadows.

## Components

- **Primary Button:** Height `48px` (`h-12`), horizontal padding `28px`, sentence-case or restrained uppercase `13px` semibold, `#3478F6` background / `#FFFFFF` text (hover: `#080808`), instant tactile press feedback (`active:scale-[0.975]`).
- **Secondary Action:** Plain text link with architectural bottom underline that shifts to `#3478F6` on hover.
- **Form Inputs:** Transparent background, `1px` bottom border (`#2A2A2A` on dark, focus `#8AB4FF`), persistent sentence-case label above input, error message directly beneath.
- **Icons:** `lucide-react`, stroke `1.75`, sizes `14px`–`20px`. Used functionally beside actions or controls only.

## Selected React Bits Components (`src/components/reactbits/`)

1. `SplitText.tsx` — Masked GSAP hero typography entrance.
2. `BlurText.tsx` — Restrained lead-copy entrance reveal.
3. `ScrollReveal.tsx` — Editorial scroll-linked statement transition.
4. `Magnet.tsx` — Pointer-responsive magnetic pull on primary CTAs (desktop pointer-fine only).
5. `ClickSpark.tsx` — Subtle electric-blue spark feedback on primary proposal CTA clicks.
6. `Noise.tsx` — Faint architectural monochrome grain texture inside dark signature bands (`opacity: 0.03`).

## Motion Rules

- GSAP + `ScrollTrigger` own page-level entrances, image reveals, and timeline progress lines (`scaleX`).
- Framer Motion (`framer-motion`) owns state transitions: accordion/tab panels, `layoutId` active indicators, and slide-over drawers.
- Zero `transition: all`. Animate `transform`, `opacity`, and `clip-path` only.
- Zero custom cursor follower. Zero pulsing idle status dots. Zero infinite decorative loops.
- `prefers-reduced-motion: reduce` disables spatial movement and counters immediately while retaining state feedback.

## Voice & Copy

- Written in natural, straightforward Indian business English.
- Remove decorative eyebrows and narration sentences that restate the heading.
- Preserve every official fact verbatim: founded `2019`, founder `Hassan`, tagline `Building Brands. Creating Possibilities. Driving Growth.`, all 7 service categories, all 11 industries, custom proposal model (zero fabricated rupee packages), and all 3 supplied PDF case studies with exact figures and disclaimers.
