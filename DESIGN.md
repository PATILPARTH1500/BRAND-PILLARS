# DESIGN.md — Brand Pillars Studios

Single source of truth for the Brand Pillars Studios web interface. Read this file before modifying any component, token, or visual layout.

## Installed Design Skills

- **`better-design`** (`Moddingflow/better-design`) — tokens, contrast validation (`validate_design.py`), anti-slop catalog.
- **`impeccable`** (`pbakaus/impeccable`) — `craft-floor`, `distill` (copy/UI reduction), `clarify`.
- **`web-design-guidelines`** (`vercel-labs/agent-skills`) — accessibility, focus, forms, typography, image CLS, motion rules.

## Direction

**Concept:** A Vibrant Studio Editorial showcase for an Indian digital growth and creative agency founded in 2019 — warm sunlit ivory and deep midnight indigo neutrals, structured rounded containers, crisp coral/cobalt/teal/amber accents, full-color commercial studio photography, and tight, scannable copy.

- **Target qualities:** Concise, energetic yet disciplined, scannable containers, commercial clarity for Indian business owners.
- **Avoided qualities:** Walls of text, nested boxes inside boxes, decorative uppercase eyebrows, one-sided border stripes on rounded cards, purple-pink AI gradients, fake metrics or mock dashboards.

## Fonts

Bundled locally via `@fontsource` (Latin subsets only, `font-display: swap`).

| Role | Family | Weights | Usage |
| --- | --- | --- | --- |
| Display | `Space Grotesk` | 500, 600, 700 | Hero H1, section headings, major titles, `2019` anchor |
| Body / UI | `DM Sans` | 400, 500, 600 | Prose, navigation, buttons, form labels, metadata |
| Numeric / Data | `Geist Mono` | 400, 500 | Strictly numbers, currency (`₹`), ROAS, percentages, formulas, years, indices |

## Color System

Closed palette tokens declared in `src/index.css` (`19/19` declared contrast pairs WCAG AA `>= 4.5:1`):

| Token | Hex | Role |
| --- | --- | --- |
| `--color-bp-black` | `#0f1020` | Primary ink on light; full-bleed midnight indigo dark bands |
| `--color-bp-charcoal` | `#1a1c33` | Raised dark surface containers |
| `--color-bp-dark` | `#2c2e45` | Hairline borders on dark; strong body copy on light |
| `--color-bp-medium` | `#585b73` | Accessible muted text on light |
| `--color-bp-muted` | `#a6aac2` | Accessible muted text on `#0f1020` |
| `--color-bp-light` | `#e2dfd6` | Warm hairline borders on light canvas |
| `--color-bp-offwhite` | `#f5f2eb` | Alternating subtle warm tonal section surface |
| `--color-bp-white` | `#fffdf9` | Primary warm studio canvas; ink on dark bands |
| `--color-bp-coral` | `#c62e18` | Primary vibrant action accent on light (`5.43:1` w/ white, `4.94:1` on offwhite) |
| `--color-bp-coral-soft` | `#ff7a59` | Coral accent on dark bands (`7.33:1`) |
| `--color-bp-blue` | `#2457f5` | Cobalt secondary accent on light (`5.50:1` w/ white) |
| `--color-bp-blue-soft` | `#7aa4ff` | Cobalt accent on dark bands (`7.69:1`) |
| `--color-bp-teal` | `#0a7e73` | Emerald teal accent on light (`4.87:1` w/ white — WhatsApp, Garment leads) |
| `--color-bp-teal-soft` | `#2dd4bf` | Teal accent on dark bands (`10.12:1`) |
| `--color-bp-amber` | `#b45309` | Warm amber accent on light (`4.94:1`) |
| `--color-bp-amber-soft` | `#fbbf24` | Marigold amber accent on dark bands (`11.28:1`) |

## Container & Radius System

Consistent hierarchy — declare elevation once (border + surface shift, no heavy drop shadows on bordered cards):

- **Outer showcase / Bento containers:** `rounded-2xl` (`16px`) — `.bp-card` / `.bp-card-dark`
- **Inner grid tiles / Metric cells / Accordion items:** `rounded-xl` (`12px`) — `.bp-card-muted` or `bg-bp-white border border-bp-light rounded-xl`
- **Buttons / Inputs / Tabs / Badges:** `rounded-lg` (`8px`)
- **Drawers:** `rounded-l-2xl` (`overscroll-behavior: contain`)

## Copy Budget & Facts

- Keep section intros ≤ 1 concise sentence; keep card/item descriptions ≤ 15 words.
- Never repeat headings inside subtitles or drop decorative eyebrows above headings.
- Preserve verbatim: founded `2019`, founder `Hassan`, tagline `Building Brands. Creating Possibilities. Driving Growth.`, all 11 industries, all 7 service categories (49 services), zero fabricated rupee prices, and all 3 supplied PDF case studies with exact figures and disclaimers.
