# Elements: Layout, Geometry & Motion

## Layout Grid & Spacing (`assets/css/base.css`)

| Token | Desktop | Mobile (`<= 900px`) | Small Phone (`<= 760px` tools) |
| --- | --- | --- | --- |
| `--page-w` | `1206px` | `1206px` | `1206px` |
| `--edge` (gutter) | `45px` | `22px` | `14px` |
| `--rhythm` (band padding) | `90px` | `58px` | `36px` |
| `--rhythm-s` | `45px` | `32px` | `22px` |
| Container helper (`.wrap`) | `max-width: var(--page-w); width: calc(100% - var(--edge)*2); margin-inline: auto` | same | same |

## Hairlines & Dividers
- Horizontal band divider (`.ruled::after`): `border-top: 1px solid var(--line)`, animates left-to-right via `clip-path: inset(0 calc(100% - var(--trace,1)*100%) 0 0)`.
- Vertical column divider (`.vrule::before`): `border-left: 1px solid var(--line)`, animates top-to-bottom via `--trace`.
- Grid matrices (`.crafts__grid`, `.cards`): shared `1px solid var(--line)` borders on cells with zero outer drop shadow and zero gap between bordered tiles.

## Radii

| Element | Radius |
| --- | --- |
| Pill buttons, search bars, segmented controls, toasts | `899px` |
| Menus, popovers, drawers (tool sheets) | `18px` |
| Chips & tool icon tiles (`.chip`, `.toolchip`) | `9px` (`14px` on hover) |
| Checkboxes | `5px` |
| Hairline cards, image frames, `.links` CTAs | `0px` (crisp architectural edges) or `12px` inside compact app cards where nested inside padded grids |

## Motion Tokens & Choreography (`assets/js/base.js`)

- **Primary glide:** `--glide: cubic-bezier(.22, 1, .36, 1)` (hover fills, hairline underlines, pill slides, surface fades).
- **Entrance expo:** `--expo: cubic-bezier(.16, 1, .3, 1)` (staggered card rises, drawers, toasts, button shifts).
- **Soft:** `--soft: cubic-bezier(.22, .61, .36, 1)`.
- **Staggered reveals (`[data-rise]`):** `opacity: 0, y: 38 -> 0` over `1.15s expo.out`, stagger `min(0.08, 0.4 / n)` (`32ms` per item in CSS app grids).
- **Liquid CTA fill (`.links a::before`, `.cta::before`):** `clip-path: ellipse(70% 0% at 50% 100%) -> ellipse(115% 125% at 50% 100%)` over `0.85s var(--glide)`.
- **Scroll skew (`[data-skew]`):** Spring physics (`W = 7.4, Z = 0.675`, clamped `+-3.2deg` on `skewY`).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` forces `0.01ms` duration and disables continuous loops.
