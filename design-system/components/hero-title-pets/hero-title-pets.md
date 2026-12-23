# Hero Title Swap & Pixel Pets

Landing hero band combining the 2-line editorial lede with interactive metric pills (`.ltag`), swapping role sub-headline, large display title (`.intro__title`), and pixel mascots (`.pets`) walking across glyph baselines.

## Purpose & Usage
- **What it is:** Above-the-fold identity signature on `index.html`.
- **When to use:** Portfolio landing page only. Communicates dual Product Designer / Design Engineer role and personal craft cues without filler hero imagery.
- **How it works:** Default state opens on `Design Engineer`, swapping smoothly with `Product Designer` via `.role-swap`. `.ltag` pills compute live daily coffee count and cumulative run mileage, showing contextual jokes in `.ltip` on hover/focus. `.pets` sprites walk and hop across x-height baselines using non-blocking requestAnimationFrame loops.

## Anatomy & States
1. **Intro Lede (`.intro__line`):** `25px` (`18px` mobile), `468px` max measure, embedding interactive `.ltag` pills (`99px` radius, `--line` border).
2. **Metadata Row (`.intro__facts`):** Uppercase `13px` facts row with `.role-swap` toggle (`--glide`).
3. **Display Title (`.intro__title`):** Per-character `.glyph > .pc` wrappers allowing clean vertical reveal without layout shift.

## Accessibility & Reduced Motion
- Visual glyph wrappers carry `aria-hidden="true"`, paired with `.sr-only` `<h1>` reading the complete accessible role title.
- `.ltag` controls support keyboard focus (`tabindex="0"`) with visible `2px` `--forest` outline.
- Under `prefers-reduced-motion: reduce`, role swap switches to opacity-only crossfade and pixel pet sprite frame steps freeze cleanly.

## Do / Don't
- **Do** always render the accessible `.sr-only` heading before split `aria-hidden="true"` letter spans.
- **Don't** animate vertical offset (`translateY`) on non-interactive `.ltag` badges in future refactors (`GAP-003`).
- **Don't** add drop shadows behind `.intro__title` or hero text pills.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--bg` | Section paper canvas | `#f6f6f4` |
| `--ink` | Display heading & active pill ink | `#141414` |
| `--muted` | Resting `.ltag` copy | `#525252` |
| `--line` | Pill border & bottom section rule | `#d1d1d1` |
| `--head` | Display title typeface | `Bricolage Grotesque` |
| `--sans` | Lede & tooltip copy typeface | `Manrope` |
| `--tech` | Pixel mascot bubble copy (`pet__say`) | `Geist Mono` |
| `--glide` | Swap & pill state transition curve | `cubic-bezier(0.22, 1, 0.36, 1)` |
