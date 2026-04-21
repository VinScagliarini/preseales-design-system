# Component: Content — 5 Rows with Icons

**PPTX layout:** `2_BASE GRIGIO`
**Source slide:** 23

## Purpose
Vertical list of 5 items, each with a small 2.4×2.4cm icon/thumbnail on the left and a bold headline paragraph to the right. Used for feature lists, capabilities, deliverables.

## Slots

| Slot | Position (cm) | Size (cm) | Typography |
|---|---|---|---|
| Row icon × 5 | x=3.3–3.6 | 2.4 × 2.4 | PNG/SVG thumbnail |
| Row text × 5 | x=6.0–6.1 | 20.8 × 1.4 | **Sora 16pt Bold** |

Y-positions for 5 rows: 2.5 · 5.4 · 8.6 · 11.5 · 14.6 cm  (spacing ≈ 3.1 cm)

## HTML/CSS skeleton

```html
<section class="slide two-base-grigio rows-5">
  <header class="slide-header">…</header>
  <ol class="feat-rows">
    <li>
      <img src="/icons/…svg" class="row-icon">
      <p class="row-text">Lorem ipsum dolor sit amet, consectetur adipiscing…</p>
    </li>
    <!-- × 5 -->
  </ol>
</section>
```

```css
.feat-rows { display: flex; flex-direction: column; gap: 0.7cm; padding: 0.5cm 0.5cm 2cm; }
.feat-rows li { display: grid; grid-template-columns: 2.4cm 1fr; gap: 0.5cm; align-items: center; }
.row-icon { width: 2.4cm; height: 2.4cm; object-fit: contain; }
.row-text { font-size: var(--fs-lg); font-weight: 700; line-height: var(--lh-snug); }
```
