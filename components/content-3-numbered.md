# Component: Content — 3 Numbered Points

**PPTX layout:** `BASE NERO`
**Source slide:** 15

## Purpose
Three numbered cards (1·2·3) with bold title + paragraph. Used for processes, method steps, or differentiators.

## Anatomy

```
┌───────────────────────────────────────────────────────────────┐
│  SECTION TITLE    PAGE TITLE                                  │
│  ───                                                          │
│                                                               │
│  Page Title / Project Questions / Short page intro            │
│  ────────────────────────────────────────────────             │
│                                                               │
│                                    [decorative arrow]         │
│  LOREM IPSUM ────                                             │
│                                                               │
│    ┌──────────┐  ┌──────────┐  ┌──────────┐                   │
│    │ 1        │  │ 2        │  │ 3        │                   │
│    │ LOREM    │  │ LOREM    │  │ LOREM    │                   │
│    │ IPSUM    │  │ IPSUM    │  │ IPSUM    │                   │
│    │ Lorem    │  │ Lorem    │  │ Lorem    │                   │
│    │ ipsum…   │  │ ipsum…   │  │ ipsum…   │                   │
│    └──────────┘  └──────────┘  └──────────┘                   │
│                                                               │
│                                                  [arrow nav]  │
└───────────────────────────────────────────────────────────────┘
```

## Slots

| Slot | Position (cm) | Size (cm) | Typography |
|---|---|---|---|
| SECTION TITLE | 0.5, 0.5 | 2.7 × 0.6 | Sora 9pt |
| PAGE TITLE | 6.0, 0.5 | 2.1 × 0.6 | Sora 9pt |
| Big page title | 0.5, 3.0 | 30.1 × 2.6 | **Sora 34pt Bold** |
| Decorative bg | 0.0, 1.5 | 33.9 × 8.9 | Image |
| Footer label | 0.5, 11.9 | 2.8 × 0.6 | Sora 9pt |
| Card 1 (text block) | 5.6, 11.3 | 8.3 × 3.6 | Sora 14pt + `--accent-primary` |
| Card 2 | 14.9, 11.3 | 8.3 × 3.6 | Sora 14pt + `--accent-primary` |
| Card 3 | 24.2, 11.5 | 8.3 × 3.6 | Sora 14pt + `--accent-primary` |
| Group decorators | 25.5, 5.6 · 21.9, 17.7 | 6.8 × 1.4 · 6.8 × 1.0 | SVG icons |

## Card content format

Each card uses this 3-paragraph pattern (within a single text frame):
```
{number}
{TITLE ALL CAPS}
{Body paragraph with Lorem-ipsum-sized description…}
```

- Number is typically displayed in `--accent-primary` neon green.
- Title in bold, 14pt.
- Description in regular, 14pt, `text-on-dark`.

## HTML/CSS skeleton

```html
<section class="slide base-nero grid-3-numbered">
  <header class="slide-header">…</header>
  <h2 class="slide-title">Page Title / Project Questions</h2>
  <ol class="card-row">
    <li class="num-card">
      <span class="num">1</span>
      <h3 class="card-title">LOREM IPSUM</h3>
      <p class="card-body">Lorem ipsum dolor sit amet…</p>
    </li>
    <li class="num-card"><span class="num">2</span>…</li>
    <li class="num-card"><span class="num">3</span>…</li>
  </ol>
</section>
```

```css
.card-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1cm; }
.num-card { color: var(--accent-primary); padding: 0.5cm; }
.num-card .num,
.num-card .card-title { color: inherit; font-weight: 700; }
.card-body { color: var(--text-on-dark); font-size: var(--fs-md); line-height: var(--lh-normal); }
```
