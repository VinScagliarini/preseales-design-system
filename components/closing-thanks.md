# Component: Closing — Grazie / Merci / Gracias

**PPTX layout:** `NERO COVER`
**Source slide:** 45

## Purpose
Last slide of every deck — tri-lingual thanks + Logotel wordmark.

## Anatomy

```
┌───────────────────────────────────────────────────────────────┐
│                                                               │
│   [bg_closing.jpeg — full-bleed muted photo]                  │
│                                                               │
│                                                               │
│               Grazie, Merci, Gracias                          │
│               Sora 40pt Bold                                  │
│                                                               │
│                     logotel                                   │
│                     LOGOTYPE 20pt                             │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## Slots

| Slot | Position (cm) | Size (cm) | Typography |
|---|---|---|---|
| Full-bleed bg | 0, 0 | 33.9 × 19.0 | `assets/images/bg_closing.jpeg` |
| Thanks line | 7.1, 8.5 | 19.7 × 2.0 | **Sora 40pt Bold** |
| Wordmark | 15.0, 16.5 | 3.9 × 0.9 | **LOGOTYPE 20pt** |

## HTML/CSS skeleton

```html
<section class="slide cover-nero closing">
  <img class="bg" src="/assets/images/bg_closing.jpeg" alt="">
  <h1 class="thanks">Grazie, Merci, Gracias</h1>
  <p class="wordmark">logotel</p>
</section>
```

```css
.closing .thanks {
  position: absolute; top: 44.6%; left: 50%; transform: translateX(-50%);
  font-size: clamp(2rem, 4vw, 3.33rem); font-weight: 700; color: var(--text-on-dark);
  white-space: nowrap;
}
.closing .wordmark {
  position: absolute; top: 86.6%; left: 50%; transform: translateX(-50%);
  font-family: var(--font-brand); font-size: var(--fs-lg);
}
```

## Localization
For English-only decks, typically reduced to **"Thank you."** (same position, Sora 40pt Bold).
