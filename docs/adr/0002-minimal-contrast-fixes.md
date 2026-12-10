# ADR 0002: Minimal contrast fixes along the same hue

- Status: accepted
- Date: 2026-12-10

## Context

Lighthouse accessibility was 0.78 (home), 0.88 (search), 0.91 (product) and 0.80 (cart), and pa11y found contrast errors on every page. The colours come from the original design, so a redesign was out of scope. In admin-panel the owner chose the same rule: darken colours minimally.

## Decision

Every failing text or button colour is moved in HSL lightness only, keeping hue and saturation, until it reaches at least 4.5:1 on its real background. Where the design already had a variable with enough contrast, it is reused (`$text-color-blue-gray-600`, `$text-color-blue-gray-700`).

| Where | Before | After |
|---|---|---|
| Accent buttons (`$bg-color-accent-dark`) with light text | `#6f6dff`, 3.44:1 | `#514eff`, 4.71:1 |
| Footer links on `#24242c` (lighter, not darker) | `#82829b`, 4.11:1 | `#8b8ba2`, 4.63:1 |
| Hero statistics | `#98a7dd`, 2.17:1 | `#576fc7`, 4.66:1 |
| Review dates | `#82829b`, 3.73:1 | `#72728f`, 4.65:1 |
| Pop-up submit button and cart link | `#bab9c5`, 1.94:1 | `#74728a`, 4.65:1 |
| Month wheel neighbours | `#d4d4d4`, `#b6b6b6`, `#858585` | `#727272` |
| Calendar placeholder | `red`, 3.86:1 | `#e50000`, 4.69:1 |

## Consequences

- Accessibility 1.00 and pa11y 0 errors on all four pages; CI keeps it there.
- The palette is slightly darker. The month wheel keeps its shape through font size, but no longer fades in colour.
