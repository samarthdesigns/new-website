# Elements: Layout, Geometry & Breakpoints

## Layout Grid & Spacing (`assets/css/base.css`)

| Token | Desktop | Mobile (`<= 900px`) | Small Phone (`<= 760px` tools) |
| --- | --- | --- | --- |
| `--page-w` | `1206px` | `1206px` | `1206px` |
| `--edge` (gutter) | `45px` | `22px` | `14px` (apps `16px`) |
| `--rhythm` (band padding) | `90px` | `58px` | `36px` |
| `--rhythm-s` | `45px` | `32px` | `22px` |
| Container helper (`.wrap`) | `max-width: var(--page-w); width: calc(100% - var(--edge)*2); margin-inline: auto` | same | same |

## Hairlines & Dividers
- Horizontal band divider (`.ruled::after`): `border-top: 1px solid var(--line)`, animates left-to-right via `clip-path: inset(0 calc(100% - var(--trace,1)*100%) 0 0)`.
- Vertical column divider (`.vrule::before`): `border-left: 1px solid var(--line)`, animates top-to-bottom via `--trace`.
- Grid matrices (`.crafts__grid`, `.wrow` rows, `.mtable` rows): shared `1px solid var(--line)` borders on cells using negative `margin: -1px 0 0 -1px` overlap so internal dividers stay single-pixel with zero outer drop shadow.

## Radii Scale

Keep corner radii strictly to this scale. Avoid bespoke fractional em values in new UI specs (see Gap GAP-005).

| Token / Usage | Radius |
| --- | --- |
| Architectural grids, `.links` CTAs, cover frames, table rows | `0px` |
| Checkboxes | `5px` |
| Chips & tool icon tiles (`.chip`, `.toolchip`) | `9px` (`14px` on hover) |
| Icon tiles inside cards (`.craft__ic`) | `13px` (`22px` on hover) |
| Case-study diagrams, slide panels, mobile bottom drawers (`.dg`, `.mflow`, `.drawer`) | `18px`-`22px` |
| Pill buttons, nav tracks, search bars, segmented controls, toasts (`.mast__tabs`, `.btn`, `.seg`, `.ltag`) | `899px` |

## Breakpoints

| Width | Purpose |
| --- | --- |
| `>= 1101px` | Staggered multi-column `/case-studies.html` drift grid (`work.js`) |
| `>= 992px` | Pinned 3D featured story stack (`story.js`) & 2-column `.chero`/`.maside` |
| `<= 900px` | Mobile masthead switches `.mast__tabs` to bottom floating bar; `.workspace` & `.crafts__grid` collapse to 1 column; `.drawer` becomes bottom sheet |
| `<= 760px` | Compact tablet/mobile typography step, `.ua-*` responsive collapse |
| `<= 640px` | Stacked `.wrow` featured work rows, footer colophon wraps links above base row |
| `<= 560px` | Case study `.vz-bar` & `.vz-calrow` collapse to 1 column |
| `<= 380px` | 1-column Link Saver grid fallback |
