# Component: Content — 6-Step Process

**PPTX layout:** `2_BASE GRIGIO`
**Source slide:** 22

## Purpose
Horizontal 6-step timeline/process with icon, step label, title, and timing annotation per column. Natural fit for process flows, generation workflows, method phases.

## Anatomy

```
┌───────────────────────────────────────────────────────────────┐
│  SECTION TITLE   PAGE TITLE                                   │
│                                                               │
│   ◉      ◉      ◉      ◉      ◉      ◉      icons 2.6×2.6cm  │
│                                                               │
│   STEP   STEP   STEP   STEP   STEP   STEP   Sora 16pt         │
│   1      1      1      1      1      1                        │
│                                                               │
│   Lorem  Lorem  Lorem  Lorem  Lorem  Lorem  Sora 20pt B       │
│   Ipsum  Ipsum  Ipsum  Ipsum  Ipsum  Ipsum                    │
│                                                               │
│   Time:  Time:  Time:  Time:  Time:  Time:  Sora 16pt         │
│   XX XX  XX XX  XX XX  XX XX  XX XX  XX XX                    │
│                                                               │
│                                              [arrow nav]      │
└───────────────────────────────────────────────────────────────┘
```

## Grid
- 6 equal columns of 5.6 cm width
- Column x-positions: 0.5, 6.1, 11.6, 17.2, 22.8, 28.3 cm
- Each column contains 4 stacked slots

## Slots (per column)

| Slot | y offset | Size (cm) | Typography |
|---|---|---|---|
| Icon group | 4.5 | 2.6 × 2.6 | SVG (from `icons/` or custom) |
| Step label | 8.7 | 5.0 × 0.9 | Sora 16pt |
| Title | 9.8 | 5.6 × 3.2 | **Sora 20pt Bold** |
| Time | 14.4 | 5.0 × 0.9 | Sora 16pt |

## HTML/CSS skeleton

```html
<section class="slide two-base-grigio grid-6-steps">
  <header class="slide-header">…</header>
  <ol class="step-row">
    <li class="step">
      <svg class="step-icon">…</svg>
      <span class="step-label">STEP 1</span>
      <h3 class="step-title">Lorem Ipsum</h3>
      <span class="step-time">Time: XX XX</span>
    </li>
    <!-- × 6 -->
  </ol>
</section>
```

```css
.step-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.5cm; }
.step { text-align: center; }
.step-icon  { width: 2.6cm; height: 2.6cm; margin: 0 auto 1cm; }
.step-label { display: block; font-size: var(--fs-lg); font-weight: 400; }
.step-title { font-size: var(--fs-xl); font-weight: 700; line-height: var(--lh-snug); }
.step-time  { display: block; font-size: var(--fs-lg); margin-top: 1cm; }
```

**Responsive tip:** scale down to 3 columns × 2 rows below 768px width.
