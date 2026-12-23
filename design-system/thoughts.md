# Design Thoughts & Principles

Every decision recorded here came from building and revising `samarthnayyar.com` and `/applications` across live reviews.

## 1. Flat, Hairline Architecture
- Cards, grids, and chips stay flat on the canvas. Never add drop shadows or elevation blurs to resting cards, tool rows, or tags (decided 2026-11-12 after removing filled chip elevation from the Craft grid).
- Structure comes from `1px solid var(--line)` hairline dividers (`.ruled::after`, `.vrule::before`, `.crafts__grid`, `.wrow`) and quiet surface shifts on hover (`var(--bg2)`).
- Only floating transient overlays (mobile floating pill bar, dropdown menus, slide-over drawers, modal `<dialog>`, and toasts) may carry depth separation.

## 2. Fit to Content (Zero Cropping)
- Size containers around what they hold. UI mockups (`.themes__fit`), showcase thumbnails, and `.pol` polaroid collages must display the complete frame without clipping important UI (decided 2026-10-27 and 2026-12-16).
- On white-label product demos (`.themes__fit`), scale proportionally from `1360px` width and update wrapper height dynamically with `ResizeObserver`.

## 3. Compact Editorial Scale (90% Rule)
- Typographic density sits at 90% of typical marketing landing templates (`body: 14px`, `.headline: 47px`, dense resume tables).
- Let typography, tabular numbers, and generous section gaps (`--rhythm: 90px`, `96px-120px` staggered gallery offsets on `/case-studies.html`) carry hierarchy before adding boxes.
- No italics anywhere in UI or body emphasis (`i, em { font-style: normal }` or bold weights only, finalized 2026-12-08).

## 4. Kinetic Precision & Motion Blur
- Motion clarifies state transitions: hairlines draw via `--trace`, headings rise via `--glide`, and CTA fills rise upward via `clip-path: ellipse(...)`.
- Velocity-based motion blur (`SN.mblur` SVG `feGaussianBlur`) smooths horizontal pixel-pet sprints and numeric count-ups without smearing static layouts (decided 2026-11-12).
- Under `@media (prefers-reduced-motion: reduce)`, animations collapse cleanly: carousels/marquees (`.prow__marquee`) unwrap into static multi-row grids so nothing glitches when CSS animation durations zero out (fixed 2026-12-19).

## 5. Visible AI Attribution
- AI-assisted work stays clearly labeled with `.ai-tag` (`AI-assisted`) in case studies, project rows, and captions rather than hiding how it was made (decided 2026-10-27 and 2026-11-17).

## 6. Case Study Readability & TLDR Standard
- Every case study opens with a 4-slide first-person TLDR carousel (`What problem did I solve?`, `What was my role?`, `What decisions did I make?`, `What was the outcome?`), paired with minimal thin SVG chevrons inside `50px` circular `.mcar__b` controls (decided 2026-10-27 and 2026-11-03).
- Bold `.msub` subheadings sit directly above every prose subsection.

## 7. Personal Mini-App Feedback Over Modals
- In `/applications`, keep capture uninterrupted: confirm saves inline (`"Saved 2 min ago"`), surface duplicates directly under the quick-save bar with inline `"Jump to link"` / `"Edit note"` actions, and show `saved`, `duplicate`, and `dead` badges directly on each item.

## 8. Accessibility & Contrast Floor
- Foreground text, muted labels, placeholders, tags, and status badges must meet at least **4.5:1** contrast (WCAG AA).
- Interactive control borders (`--line-ui`) and focus rings (`2px solid`, `3px` offset) stay crisp in light and dark modes (`>= 3:1` for UI graphics, targeting `>= 4.5:1` on dark surfaces).
- Keyboard shortcuts (`Cmd+K` / `/` search, `Escape` closing drawers/modals) and visible `:focus-visible` states work across every surface.
