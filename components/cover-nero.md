# Component: Cover Nero

**PPTX layout:** `NERO COVER`
**Source slide:** 1 (Presales_Template_ENG_2026.pptx)
**Canvas:** 33.87 × 19.05 cm (16:9 widescreen, 1280 × 720 px @96dpi)
**Full spec:** [`layouts/cover-nero.json`](../layouts/cover-nero.json)

## Purpose
Opening slide of a deck. Project / proposal title with full-bleed background.

## Anatomy

```
┌───────────────────────────────────────────────────────────────┐
│                                                               │
│  [bg_cover_black.jpeg full-bleed]                             │
│                                                               │
│       [logo_logotel.png]   3.5×1.1cm                          │
│                                                               │
│                  ╔══════════════════════════════╗             │
│                  ║  Project Name                ║ 17.7×1.9cm  │
│                  ║  Subtitle                    ║ Sora 32pt B │
│                  ╚══════════════════════════════╝             │
│                                                               │
│                     [client logo placeholder] 4.6×2.5cm       │
│                                                               │
│                     Off. XXX/2026                             │
│                     data                    Sora 12pt         │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## Slots

| Slot | Position (cm) | Size (cm) | Font | Notes |
|---|---|---|---|---|
| Background image | 0, 0 | 33.9 × 19.1 | — | Full-bleed raster |
| Logo Logotel | 3.9, 6.8 | 3.5 × 1.1 | — | `assets/logos/logo_logotel.png` |
| Project Title | 11.4, 6.4 | 17.7 × 1.9 | Sora 32pt Bold | Supports 2 lines via `\x0b` break |
| Client logo | 11.6, 11.5 | 4.6 × 2.5 | — | PNG placeholder, replaceable |
| Offer ref | 11.6, 14.3 | 18.2 × 1.3 | Sora 12pt | 2-line free text |

## HTML/CSS skeleton

```html
<section class="slide cover-nero">
  <img class="cover-bg" src="/assets/images/bg_cover_black.jpeg" alt="">
  <img class="cover-logo" src="/assets/logos/logo_logotel.png" alt="Logotel">
  <h1 class="cover-title">
    Project Name<br>
    <span>Subtitle</span>
  </h1>
  <div class="cover-client-logo">[client logo]</div>
  <p class="cover-meta">Off. XXX/2026<br>data</p>
</section>
```

```css
.slide.cover-nero {
  position: relative; width: 100%; aspect-ratio: 16/9;
  background: var(--bg-dark); color: var(--text-on-dark);
  font-family: var(--font-body);
}
.cover-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.cover-logo { position: absolute; top: 35.7%; left: 11.5%; height: 5.8%; }
.cover-title {
  position: absolute; top: 33.6%; left: 33.7%;
  font-size: clamp(1.5rem, 3.5vw, 2.5rem); font-weight: 700;
  line-height: var(--lh-snug); max-width: 52%;
}
.cover-client-logo { position: absolute; top: 60%; left: 34%; }
.cover-meta { position: absolute; top: 75%; left: 34%; font-size: var(--fs-sm); }
```

## Variants
- **NERO COVER (simple)** — slide 30, no logos/text, just solid black backdrop.
- **GRIGIO_COVER** — slides 5–14, used as section dividers (gray backdrop + minimal labels).
