# Logotel Presales — Design System

Design system estratto da `Presales_Template_ENG_2026.pptx`.
Palette acid-color + tipografia Sora + canvas 16:9 (33.87 × 19.05 cm).

## Quick start

```bash
# Open visual styleguide in browser
open styleguide.html
```

## Struttura

```
design-system/
├── README.md                   ← questo file
├── styleguide.html             ← pagina HTML con preview visuale
│
├── tokens/                     ← design tokens
│   ├── colors.json             ← W3C Design Tokens spec
│   ├── colors.css              ← CSS custom properties
│   ├── typography.json
│   ├── typography.css
│   ├── spacing.json
│   └── tailwind.config.js      ← Tailwind preset
│
├── assets/
│   ├── logos/                  ← logo_logotel.png + client placeholder
│   └── images/                 ← backgrounds, photos, graphics (20+ asset)
│
├── icons/                      ← 57 SVG estratti da GROUP shapes del PPTX
│
├── components/                 ← markdown spec per ogni pattern
│   ├── cover-nero.md
│   ├── section-divider.md
│   ├── content-xx-stats.md
│   ├── content-3-numbered.md
│   ├── content-4-quadrant.md
│   ├── content-big-text.md
│   ├── content-6-steps.md
│   ├── content-5-rows-icons.md
│   ├── method-diagram.md
│   └── closing-thanks.md
│
└── layouts/                    ← JSON con coordinate esatte shape per shape
    ├── cover-nero.json
    ├── section-divider.json
    ├── content-3-numbered.json
    ├── content-4-quadrant.json
    ├── content-big-text.json
    ├── content-big-text-light.json
    ├── content-xx-stats.json
    ├── content-6-steps.json
    ├── content-5-rows-icons.json
    ├── content-plain.json
    ├── content-half-grid.json
    ├── cover-section-simple.json
    ├── method-diagram.json
    ├── team-grid.json
    ├── timing-gantt.json
    ├── economics-table.json
    └── closing-thanks.json
```

## Design Tokens

### Colors

| Role | Token | Value |
|---|---|---|
| Primary accent | `--accent-primary` / `neon-green` | `#2CFDAB` |
| Secondary | `cyan` | `#3AE8E3` |
| Tertiary | `magenta` | `#FF21FF` |
| Warning/highlight | `gold` | `#FFC000` |
| Cool info | `blue` | `#02BFFD` |
| Surface (dark) | `--bg-surface` | `#242424` |
| Background (dark) | `--bg-dark` | `#00000F` |
| Background (light) | `--bg-light` | `#FFFFFF` |

Full palette + semantic tokens: [`tokens/colors.css`](tokens/colors.css) · [`tokens/colors.json`](tokens/colors.json)

### Typography

- **Body:** Sora (Google Fonts) — 300/400/700
- **Brand:** LOGOTYPE (custom Logotel font — install separately)
- **Scale:** 7pt → 70pt across 13 steps, all mapped in [`typography.css`](tokens/typography.css)

The workhorse body size is **14pt** (478 uses across the deck).

### Canvas

- **16:9 widescreen** — 33.87 × 19.05 cm = 1280 × 720 px @96dpi
- Header row at y=5mm, main title around y=25mm, content zone starts y=65mm
- 12-column grid with 4mm gutter

## Components

10 canonical patterns documented. See [`components/`](components/) for full HTML/CSS skeletons.

| Pattern | Source slide | Use case |
|---|---|---|
| [Cover Nero](components/cover-nero.md) | 1 | Project opener |
| [Section Divider](components/section-divider.md) | 5–14 | Chapter markers (5 bg variants) |
| [XX Stats](components/content-xx-stats.md) | 20 | Hero numbers (3+ stats) |
| [3 Numbered](components/content-3-numbered.md) | 15 | 3-step process / pillars |
| [4-Quadrant](components/content-4-quadrant.md) | 16 | Feature recaps |
| [Big Text](components/content-big-text.md) | 17 / 18 | Key message + image |
| [6 Steps](components/content-6-steps.md) | 22 | Workflow / timeline |
| [5 Rows w/ Icons](components/content-5-rows-icons.md) | 23 | Capability list |
| [Method Diagram](components/method-diagram.md) | 31 / 32 | Impact Design |
| [Closing Thanks](components/closing-thanks.md) | 45 | Final slide |

## Asset inventory

- **Logos:** 2 (logotel wordmark + client placeholder)
- **Backgrounds:** 8 (cover, closing, 5 section variants, team)
- **Photos:** 7 (team, scenarios)
- **Graphics:** 4 (method decorations)
- **Icons (SVG, vector):** 57 extracted from PPTX GROUP shapes, viewBox normalized
- **Raster vectors:** 1 EMF master reference

## Usage patterns

### Web (CSS + Tailwind)

```js
// tailwind.config.js
const logotelDS = require('./design-system/tokens/tailwind.config.js');
module.exports = {
  presets: [logotelDS],
  content: ['./src/**/*.{html,js,jsx,ts,tsx}'],
};
```

```css
/* your-app.css */
@import "/design-system/tokens/colors.css";
@import "/design-system/tokens/typography.css";

.hero { background: var(--bg-dark); color: var(--accent-primary); }
```

### Figma (Tokens Studio)

Import the `*.json` files in [`tokens/`](tokens/) — they follow the W3C Design Tokens spec and work natively with the Tokens Studio plugin.

### PowerPoint

Start from the source PPTX: [`../fonti/Presales_Template_ENG_2026.pptx`](../fonti/Presales_Template_ENG_2026.pptx). The 8 layouts are already defined as Master:

- `NERO COVER` · `1_BIANCO_COVER` · `GRIGIO_COVER`
- `BASE NERO` · `BASE BIANCO` · `2_BASE GRIGIO`
- `1_BASE HALF GRIGIO` · `BASE HALF GRIGIO SCURO`

## Source

Extracted from `Presales_Template_ENG_2026.pptx` (45 slides, 33 media files, 8 master layouts).
Extracted on `2026-04-21` via Python / lxml / python-pptx.
