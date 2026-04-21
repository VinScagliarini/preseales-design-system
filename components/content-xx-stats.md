# Component: Content — XX Stats (hero numbers)

**PPTX layout:** `BASE NERO`
**Source slide:** 20
**Canvas:** 33.87 × 19.05 cm
**Full spec:** [`layouts/content-xx-stats.json`](../layouts/content-xx-stats.json)

## Purpose
Three (or more) giant stats stacked vertically with descriptive paragraph to the right. Used for "perché / il problema / il numero chiave" moments.

## Anatomy

```
┌───────────────────────────────────────────────────────────────┐
│  SECTION TITLE    PAGE TITLE                                  │
│  ──────────       ────────────────────────────                │
│                                                               │
│   ┌────────┐                                                  │
│   │  XX    │  Lorem ipsum dolor sit amet, consectetur         │
│   │ 70pt   │  adipiscing elit, sed do eiusmod tempor.         │
│   └────────┘                                                  │
│                                                               │
│   ┌────────┐                                                  │
│   │  XX    │  Lorem ipsum dolor sit amet…                     │
│   └────────┘                                                  │
│                                                               │
│   ┌────────┐                                                  │
│   │  XX    │  Lorem ipsum dolor sit amet…                     │
│   └────────┘                                                  │
│                                                               │
│                                                  [arrow nav]  │
└───────────────────────────────────────────────────────────────┘
```

## Slots

| Slot | Position (cm) | Size (cm) | Typography |
|---|---|---|---|
| SECTION TITLE | 0.5, 0.5 | 2.7 × 0.6 | Sora 9pt — `--color-gold` or neutral |
| PAGE TITLE | 6.0, 0.5 | 2.1 × 0.6 | Sora 9pt |
| Stat 1 number (XX) | 0.5, 4.1 | 5.0 × 3.0 | **Sora 70pt Bold** — `--accent-primary` |
| Stat 1 description | 6.1, 4.6 | 20.8 × 2.6 | Sora 20pt Bold |
| Stat 2 number | 0.5, 8.7 | 5.0 × 3.0 | Sora 70pt Bold |
| Stat 2 description | 6.1, 9.3 | 20.8 × 2.6 | Sora 20pt Bold |
| Stat 3 number | 0.5, 13.3 | 5.0 × 3.0 | Sora 70pt Bold |
| Stat 3 description | 6.1, 13.9 | 20.8 × 2.6 | Sora 20pt Bold |
| Nav arrow | 21.9, 17.7 | 6.8 × 1.0 | Vector group → see `icons/` |

## Grid
- Left column (stats): cols 1–2 (≈ 6 cm / 18%)
- Right column (text): cols 3–12 (≈ 20.8 cm / 72%)
- Row height: 4.6 cm per stat block

## HTML/CSS skeleton

```html
<section class="slide base-nero stats-row">
  <header class="slide-header">
    <span class="type-overline">01</span>
    <span class="type-overline">WHY</span>
  </header>
  <ol class="stat-list">
    <li class="stat">
      <b class="stat-num">70+</b>
      <p class="stat-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit…</p>
    </li>
    <li class="stat"><b class="stat-num">3–7</b><p class="stat-desc">…</p></li>
    <li class="stat"><b class="stat-num">10×</b><p class="stat-desc">…</p></li>
  </ol>
</section>
```

```css
.slide.stats-row {
  display: grid; grid-template-columns: 6cm 1fr; gap: 0 1cm;
  padding: 2cm 1cm 1.5cm;
  background: var(--bg-dark); color: var(--text-on-dark);
}
.stat { display: contents; }
.stat-num { font-size: var(--fs-hero); font-weight: 700; color: var(--accent-primary); line-height: 1; }
.stat-desc { font-size: var(--fs-xl); font-weight: 700; line-height: var(--lh-snug); align-self: center; }
```
