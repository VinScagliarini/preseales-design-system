# Component: Content — 4-Quadrant

**PPTX layout:** `BASE NERO`
**Source slide:** 16

## Purpose
Four feature quadrants with heading + paragraph. Used for product feature recaps, pillar overviews.

## Anatomy

```
┌───────────────────────────────────────────────────────────────┐
│  SECTION TITLE    PAGE TITLE                                  │
│  ──────────       ────────────────────────────                │
│                                                               │
│  Page Title / Project Questions / Short page intro            │
│  ────────────────────────────────────────────────             │
│                                                               │
│  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐                       │
│  │LOREM │  │LOREM │  │LOREM │  │LOREM │                       │
│  │IPSUM │  │IPSUM │  │IPSUM │  │IPSUM │                       │
│  │      │  │      │  │      │  │      │   7.7×6.0cm each      │
│  │Lorem │  │Lorem │  │Lorem │  │Lorem │                       │
│  │ipsum…│  │ipsum…│  │ipsum…│  │ipsum…│                       │
│  └──────┘  └──────┘  └──────┘  └──────┘                       │
│                                                               │
│       [decorative group]                     [arrow nav]      │
└───────────────────────────────────────────────────────────────┘
```

## Slots

| Slot | Position (cm) | Size (cm) | Typography |
|---|---|---|---|
| Background image | 0, 0 | 33.9 × 19.1 | (subtle bg) |
| Big page title | 0.5, 3.0 | 30.1 × 2.6 | **Sora 34pt Bold** |
| Quadrant 1 | 0.5, 6.5 | 7.7 × 6.0 | Heading bold + body 14pt |
| Quadrant 2 | 8.9, 6.5 | 7.7 × 5.8 | ″ |
| Quadrant 3 | 17.2, 6.5 | 7.7 × 6.0 | ″ |
| Quadrant 4 | 25.5, 6.5 | 7.7 × 6.0 | ″ |

Each quadrant text frame: first line = `LOREM IPSUM` (bold uppercase heading, usually in `--accent-primary`), followed by Lorem paragraph.

## HTML/CSS skeleton

```html
<section class="slide base-nero grid-4-quad">
  <header class="slide-header">…</header>
  <h2 class="slide-title">Page Title</h2>
  <ul class="quad-grid">
    <li><h3>LOREM IPSUM</h3><p>Lorem ipsum dolor sit amet…</p></li>
    <li><h3>LOREM IPSUM</h3><p>…</p></li>
    <li><h3>LOREM IPSUM</h3><p>…</p></li>
    <li><h3>LOREM IPSUM</h3><p>…</p></li>
  </ul>
</section>
```

```css
.quad-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1cm; }
.quad-grid li h3 { color: var(--accent-primary); font-size: var(--fs-md); font-weight: 700; }
.quad-grid li p  { color: var(--text-on-dark); font-size: var(--fs-md); line-height: var(--lh-normal); }
```
