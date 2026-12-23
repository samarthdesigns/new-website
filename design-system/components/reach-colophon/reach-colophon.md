# Reach Band, Colophon & Resume Grid

Closing editorial CTA band (`.reach`), San Francisco live clock colophon (`.colophon`), and clean 2-column ruled CV layout (`resume.css` `.rs-grid`).

## Purpose & Usage
- **What it is:** Page closing band (`.reach` + `.colophon`) on every public page plus the print-friendly ruled resume schema (`resume.html`).
- **When to use:** Bottom CTA and metadata footer across the whole portfolio, and structured chronological content in `resume.html`.
- **How it works:** `.reach` centers a large `--head` invitation above the ruled `.links` action strip. `.colophon` separates its personal signature line above a hairline `.colophon__base` row featuring San Francisco live time (`[data-clock]`, `America/Los_Angeles`), inline social links, and `Back to top` anchor. In `resume.css`, `.rs-grid` pairs a `200px` uppercase `--tech` heading column against `780px` max copy separated by `1px solid var(--line)` rules, stripping interactive chrome cleanly in `@media print`.

## Anatomy & States
1. **Reach Section (`.reach`):** Centered headline (`max-width: 799px`) + horizontal `.links` strip (`45px` top gap).
2. **Colophon Base (`.colophon__base`):** Flex space-between bar bordered by top `1px solid var(--line)`, wrapping social links centered on `<= 640px`.
3. **Resume Grid (`.rs-grid`, `.rs-role`):** `200px 1fr` editorial grid separating roles with `36px` top gap + `1px` top border.

## Accessibility & Reduced Motion
- External social links use `rel="me noopener" target="_blank"`; internal anchor `#top` smoothly scrolls to origin or jumps directly under reduced motion.
- `.rs-contact a` underlines use subtle `--line` ink tightening to `--ink` on hover/focus (`outline: 2px solid var(--forest)`).

## Do / Don't
- **Do** include `@media print` suppression of fixed `.masthead`, `.readout`, `.hover-tag`, and `.colophon` inside `resume.css`.
- **Don't** replace the ruled `.links` bar with heavy dark SaaS mega-footers.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--head` | Closing reach invitation headline | `Bricolage Grotesque` |
| `--tech` | Resume section headers (`.rs-h`) | `Geist Mono` |
| `--sans` | Body prose & colophon line | `Manrope` |
| `--line` | Top rules across `.reach`, `.colophon__base`, `.rs-role` | `#d1d1d1` |
| `--ink` / `--mut` | Primary copy & secondary metadata | `#141414` / `rgba(20,20,20,0.6)` |
| `--glide` | Hover arrow & link color transition | `cubic-bezier(0.22, 1, 0.36, 1)` |
