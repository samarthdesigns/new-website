# Data Diagrams, Viz & Compare Slider

HTML-native architectural diagrams (`.dg`), horizontal animated metric bars & proposal dot calendars (`cs-viz.css`), and interactive before/after drag compare sliders (`.cmp`).

## Purpose & Usage
- **What it is:** Zero-raster semantic visualization and comparison suite replacing opaque diagram screenshots across case studies.
- **When to use:** System architecture flows, before/after UX comparisons, research matrices, and turnaround metrics (`ai-native-design-system.html`, `paytm-chat.html`, `makemytrip.html`, `airtel.html`).
- **How it works:** Color key is strictly codified in `cs.css` and `cs-viz.css`: `--who` (`#274e7a` blue) represents roles/actors, neutral white/stone steps represent baseline states, `--ok` (`#2b3d26` forest) marks positive outcomes, and `--hot` (`#a8475b` rose) flags friction/AI tags. `.vz-anim` bar fills animate cleanly on scroll intersection. `.cmp` pairs keyboard range inputs (`.cmp__r`) with pointer drag scrubbing (`clip-path: inset(0 0 0 var(--p))`).

## Anatomy & States
1. **Diagram Shell (`.dg`):** `#ffffff` panel with `1px solid var(--line)` border (`0px` radius), `.dg-h` header + optional `.dg-key` legend. Supports `.dg-hub`, `.dg-fan`, `.dg-flow`, `.dg-map`, and `.dg-rows`.
2. **Horizontal Bars & Month Dots (`cs-viz.css`):** `.vz-bars` (`150px` label column + `--v` bar width animated with `--expo`), `.vz-cal` 4-week dot strip, and `.vz-plus` stat box.
3. **Compare Slider (`.cmp`):** Multi-tab switcher (`.cmp__tab`), stage with `ew-resize` drag handle, `before` / `after` corner pills (`.cmp__l`), and hidden accessible range slider (`.cmp__r`).

## Accessibility & Reduced Motion
- Diagram containers carry explicit descriptive `aria-label` attributes explaining structure to screen readers.
- `.cmp__r` (`<input type="range" min="0" max="100">`) allows ArrowLeft/ArrowRight keyboard scrubbing with visible focus ring on `.cmp__stage`.
- Under `prefers-reduced-motion: reduce`, bar widths show immediately at target percentage and compare handle pulse stops.

## Do / Don't
- **Do** build architecture and comparison diagrams in HTML/CSS using `--who`, `--ok`, and `--hot` tokens instead of unsearchable bitmap diagrams.
- **Do** keep semantic tags concise (`Human`, `AI`, `Auto`) with `9px` uppercase labels.
- **Don't** mix ad-hoc hex chart colors outside `colors.md`.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--who` / `--who-bg` | Role/actor nodes & baseline bars | `#274e7a` / `#e8eef5` |
| `--ok` / `--ok-bg` | Target outcome nodes & bars | `#2b3d26` / `#edf3e8` |
| `--hot` / `--hot-bg` | Friction, AI mark & blocker accent | `#a8475b` / `#fbeef1` |
| `--line` / `--rule` | Diagram outer & internal hairlines | `#d1d1d1` / `#d9d9d4` |
| `--tech` | Numeric bar readouts & compare pills | `Geist Mono` |
| `--expo` | Bar growth curve (`1.2s`) | `cubic-bezier(0.16, 1, 0.3, 1)` |
