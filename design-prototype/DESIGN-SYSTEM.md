# Zemen Bus — Design System

## Color Palette & Contrast

| Token | Hex | Usage | Contrast Pairing |
|---|---|---|---|
| `--zb-green-forest` | `#075534` | Utility bar, footer, headings, dark buttons | White `#FFFFFF` (~8.9:1 AAA) |
| `--zb-green-primary` | `#087B48` | Search panel, primary buttons, active states | White `#FFFFFF` (~5.2:1 AA) |
| `--zb-green-accent` | `#159653` | Focus rings, decorative rules, hover accents | Used on borders/large elements |
| `--zb-green-pale` | `#EAF6EE` | Soft highlights, icon badges, selected cards | Dark text `#173529` (~12.3:1 AAA) |
| `--zb-text-dark` | `#173529` | Primary body text | White `#FFFFFF` (~13.3:1 AAA) |
| `--zb-text-muted` | `#456355` | Secondary captions & table headers | White `#FFFFFF` (~6.5:1 AA) |

## Typography

- **Font Stack:** `"Plus Jakarta Sans", "Noto Sans", "Noto Sans Ethiopic", "Nyala", "Abyssinica SIL", system-ui, sans-serif`
- **Ethiopic Script Rule:** `html[lang="am"] body` increases `line-height` to `1.68` to prevent vertical clipping of Amharic glyphs.
- **Scale:** `0.75rem` (xs) through `clamp(1.85rem, 3.6vw, 3rem)` (hero).

## Seat Map & Status Accessibility

Seat states and payment statuses **never rely on color alone**:
- **Available:** `○` + green border
- **Selected:** `✓` + solid primary green
- **Held (1h):** `⏳` + amber badge
- **Sold:** `✕` + neutral grey
- **Terminal Reserved (41–50):** `T` + purple/offline badge

## Responsive Breakpoints

- **Desktop (`> 1024px`):** 7-column search bar, 5-column service cards, 3-column routes/news, sticky staff sidebar.
- **Tablet (`769px – 1024px`):** 2-column search grid, 3-column service cards, stacked coach summary.
- **Mobile (`<= 768px`):** Hamburger drawer navigation, single-column stacked search fields, 2-column service cards, horizontal-scroll tables.
