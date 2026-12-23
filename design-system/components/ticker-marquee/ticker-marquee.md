# Skills & Employer Ticker Marquee

Continuous horizontal scrolling strip in `Geist Mono` (`--tech`) with `--forest` plus separators, paired with the past-employer logo marquee (`.prow__marquee`).

## Purpose & Usage
- **What it is:** Seamless two-copy flex rail separated by `+` markers (`.ticker__dot`) or brand logos (`.prow__set`).
- **When to use:** Ambient skill rhythm (`index.html` below `#what`, `story.html` `.xband`) and employer history strip (`.prow__marquee`).
- **How it works:** Two identical flex sets sit side by side (`width: max-content`). Standard ticker runs continuously via GSAP horizontal loop or CSS `translate3d(-50%, 0, 0)` over `36s`. Edges of `.prow__marquee` feather softly via `mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)`. Hovering pauses `.prow__marquee` and restores full logo color (`filter: none`).

## Anatomy & States
1. **Skill Strip (`.ticker--sm`):** `36px` (`25px` mobile) `--tech` labels with `29px` gap and `--forest` `+` dividers above a `1px` bottom border.
2. **Employer Row (`.prow`):** `126px` `.kicker` label beside monochrome logos (`filter: grayscale(1); opacity: 0.75`).
3. **Reduced-Motion Fallback:** Loop animation stops, mask gradient clears, duplicate set (`[aria-hidden]`) hides, and items wrap cleanly into accessible static rows (`flex-wrap: wrap`).

## Accessibility & Reduced Motion
- Decorative repeat tickers carry `aria-hidden="true"` so screen readers do not announce duplicated strings.
- Interactive `.xband` anchor links expose crisp plain `aria-label` (e.g., `aria-label="SEE ALL PROJECTS"`) while inner repeated spans remain visual.
- Reduced motion completely unwraps the grid (`animation: none`) and hides duplicate cloned sets.

## Do / Don't
- **Do** include `[aria-hidden="true"]` on duplicate marquee children so screen readers read the set once.
- **Do** unwrap cleanly to wrapped flex rows under `prefers-reduced-motion: reduce`.
- **Don't** animate layout properties (`left`, `margin-left`) inside marquee keyframes; use `transform: translate3d(-50%, 0, 0)` only.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--tech` | Display word strip font | `Geist Mono` |
| `--ink` | Primary strip label ink | `#141414` |
| `--forest` | Plus separator accent (`+`) | `#2b3d26` |
| `--line` | `1px` top and bottom row rules | `#d1d1d1` |
