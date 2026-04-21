# Component: Content — Big Text + Image

**PPTX layouts:** `BASE NERO` (slide 17) and `BASE BIANCO` (slide 18)

## Purpose
Hero statement with supporting paragraph on the left, image on the right. Used for key-message slides and chapter openers.

## Anatomy

```
┌───────────────────────────────────────────────────────────────┐
│  SECTION TITLE   PAGE TITLE                                   │
│  ──                                                           │
│                                                               │
│  Page Title | Subtitle         ╔══════════════════════════╗   │
│  Sora 20pt B, neon-green       ║                          ║   │
│  ─────────────────────         ║      [Image placement]   ║   │
│                                ║                          ║   │
│  Lorem ipsum dolor sit amet,   ║      16.7×14.0cm         ║   │
│  consectetur adipiscing elit,  ║                          ║   │
│  sed do eiusmod tempor…        ║                          ║   │
│                                ╚══════════════════════════╝   │
│  Sora 14pt                                                    │
│                                               [arrow nav]     │
└───────────────────────────────────────────────────────────────┘
```

## Slots

| Slot | Position (cm) | Size (cm) | Typography |
|---|---|---|---|
| Image | 16.7, 2.5 | 16.7 × 14.0 | Full-bleed right half |
| Headline | 0.5, 2.5 | 13.4 × 2.3 | **Sora 20pt Bold** — `#2CFDAB` (dark) / `#242424` (light) |
| Body | 0.5, 5.9 | 11.1 × 6.7 | Sora 14pt, `text-on-*` |

**Variants:**
- Dark (`BASE NERO`) — headline neon-green, body white on black
- Light (`BASE BIANCO`) — headline black, body gray on white

## HTML/CSS skeleton

```html
<section class="slide base-nero big-text">
  <h2 class="big-headline">Page Title<br><span>Subtitle</span></h2>
  <p class="big-body">Lorem ipsum dolor sit amet…</p>
  <img class="big-img" src="/assets/images/photo_scenario.png" alt="">
</section>
```

```css
.slide.big-text {
  display: grid; grid-template-columns: 1fr 16.7cm; gap: 1cm;
  padding: 2cm 0.5cm 1cm;
}
.big-headline { font-size: var(--fs-xl); font-weight: 700; color: var(--accent-primary); line-height: var(--lh-snug); }
.big-body     { font-size: var(--fs-md); line-height: var(--lh-normal); margin-top: 0.6cm; }
.big-img      { width: 100%; height: 14cm; object-fit: cover; }
```
