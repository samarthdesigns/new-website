# Design Thoughts & Principles

## 1. Flat, Hairline Architecture
- Cards, grids, and chips stay flat on the canvas. Never add drop shadows or elevation blurs to cards or tags.
- Structure comes from `1px solid var(--line)` hairline dividers (`.ruled::after`, `.vrule::before`, `.crafts__grid`) and subtle surface shifts on hover (`var(--bg2)`).
- Only floating transient overlays (mobile floating pill bar, dropdown menus, slide-over drawers, and toasts) may carry depth separation.

## 2. Fit to Content
- Size containers around what they hold. Never crop UI mockups, covers, or thumbnails awkwardly.
- Let typography and whitespace carry hierarchy before adding boxes or badges.

## 3. Kinetic Precision (Not Noise)
- Motion serves state clarity: scrolling hairlines trace into place (`--trace`), headings settle smoothly (`--glide`), and action fills rise from the edge (`clip-path: ellipse(...)`).
- Directional velocity cues (`[data-skew]`, pointer hover tags) stay subtle and snap back with an underdamped spring.
- Every motion rule must degrade cleanly under `prefers-reduced-motion: reduce` (transitions and animations collapse to `0.01ms`).

## 4. Inline Feedback Over Modals
- In personal productivity mini-apps (`/applications`), keep workflows fast and uninterrupted.
- Confirm saves inline (`"Saved 2 min ago"`).
- Warn about duplicates as an inline hint directly under the input, never with a blocking modal dialog.
- Represent system states (`saved`, `duplicate`, `dead`) directly on the item rather than hiding them behind extra clicks.

## 5. Accessibility & Contrast Floor
- Every foreground/background pair for body text, muted labels, placeholders, tags, and status badges must meet a minimum **4.5:1** contrast ratio (WCAG AA).
- Interactive control borders (`--line-ui`) and focus outlines (`2px solid`, `3px` offset) must remain clearly legible in both light and dark modes (`>= 3:1` for UI graphics, targeting `>= 4.5:1` on dark surfaces).
- Keyboard navigation works everywhere: `Cmd+K` / `/` focuses search, `Escape` closes drawers/popovers, and focus rings are never stripped without a visible replacement.
