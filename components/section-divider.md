# Component: Section Divider

**PPTX layout:** `GRIGIO_COVER`
**Source slides:** 5–14

## Purpose
Full-bleed gray cover marking the start of a new section ("01. Challenge", "02. Context", etc.). Minimalist: one centered ordinal number + small section label.

## Slots

| Slot | Typography | Notes |
|---|---|---|
| Full-bleed background | — | `assets/images/bg_section_divider_0*.png` (varying motif) |
| "Section" label | Sora 16pt | top-left or centered |
| "XX." ordinal | Sora 90pt+ Bold | hero number, can use `--accent-primary` |

Available background variants: 5 distinct PNGs (see `bg_section_divider_01-05.png`). Cycle through them for visual variety across long decks.

## HTML/CSS skeleton

```html
<section class="slide section-divider" style="background-image:url(/assets/images/bg_section_divider_02.png)">
  <span class="sec-label">Section</span>
  <span class="sec-ord">04.</span>
</section>
```

```css
.slide.section-divider {
  aspect-ratio: 16/9; width: 100%;
  background-size: cover; background-position: center;
  display: grid; place-items: center; color: var(--text-on-dark);
}
.sec-label { position: absolute; top: 1cm; left: 1cm; font-size: var(--fs-lg); opacity: .7; }
.sec-ord   { font-size: clamp(4rem, 12vw, 9rem); font-weight: 700; line-height: 1; }
```
