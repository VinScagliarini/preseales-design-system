# Components Index

10 component specs extracted from the Presales template. Each component includes:

- Source slide reference (for visual diff in PowerPoint)
- Anatomy diagram
- Slot positions + sizes (cm, matching the 33.87 × 19.05 cm canvas)
- Typography assignments (Sora weight + size)
- HTML skeleton + CSS using design system tokens

## Overview

| Component | Dark theme | Light theme | Complexity |
|---|---|---|---|
| [cover-nero](cover-nero.md) | ✅ | — | Low |
| [section-divider](section-divider.md) | ✅ (gray) | — | Low |
| [content-xx-stats](content-xx-stats.md) | ✅ | — | Medium |
| [content-3-numbered](content-3-numbered.md) | ✅ | — | Medium |
| [content-4-quadrant](content-4-quadrant.md) | ✅ | — | Medium |
| [content-big-text](content-big-text.md) | ✅ | ✅ | Low |
| [content-6-steps](content-6-steps.md) | — | ✅ (gray) | High |
| [content-5-rows-icons](content-5-rows-icons.md) | — | ✅ (gray) | Medium |
| [method-diagram](method-diagram.md) | ✅ | — | High |
| [closing-thanks](closing-thanks.md) | ✅ | — | Low |

## Usage

For any `.md` file in this folder, the corresponding JSON spec with pixel-perfect shape coordinates lives at `../layouts/<same-name>.json`.

```bash
# Example: read the exact coordinates of the XX stat layout
cat ../layouts/content-xx-stats.json | jq '.shapes[] | {name, left_cm, top_cm, width_cm, height_cm}'
```
