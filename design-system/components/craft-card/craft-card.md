# Craft Matrix Card

Flat `1px` hairline capability grid displaying Samarth's design style and AI engineering practice with `Geist Mono` proof metrics.

## Purpose & Usage
- **What it is:** Two-column (`.crafts__grid--2`, previously three-column `.crafts__grid`) hairline card matrix under `#what` ("My craft") on `index.html`, also reused as the 2-card launcher grid on `/applications`.
- **When to use:** Summarizing structured capabilities, mini-apps, or system pillars paired with quantified proof figures.
- **How it works:** Shared container outline (`1px solid var(--line)`) with inner hairline dividers (`.craft + .craft { border-left: 1px solid var(--line) }` or `margin: -1px 0 0 -1px`). On hover, background shifts subtly to `--bg2` and the icon badge morphs cleanly from `13px` to `22px` border radius with `--forest` line stroke. Zero box shadows at rest.

## Anatomy & States
1. **Icon Tile (`.craft__ic`):** `43px x 43px` square (`13px` radius resting, `22px` hover), `--chip-bg` background, `--forest` stroke SVG.
2. **Ordinal Index (`.craft__no`):** Top-right `(01)`, `(02)` index in `tabular-nums`, `--mut-2` ink.
3. **Title & Copy (`.craft__t`, `.craft__b`):** `24px` headline (`20px` in 3-col), `15px` prose (`44ch` max width), optional `.craft__tools` stack.
4. **Proof Stat (`.craft__stat`):** `40px` `--tech` figure (`28px` on `/applications`) pinned to card bottom (`margin-top: auto`). Interactive anchor state adds underline and `translateX(4px)` arrow cue.

## Accessibility & Reduced Motion
- Entire card click targets are never nested inside other links; only explicit `<a class="craft__stat">` or full-card anchor wrappers handle click events.
- Reduced motion disables pointer-follow radial wash animation, 3D tilt, and icon rotation.

## Do / Don't
- **Do** use shared collapsed `1px` borders instead of separated shadowed cards.
- **Do** collapse border direction cleanly to `border-top` on `@media (max-width: 900px)`.
- **Don't** add `box-shadow` or elevation pop to `.craft:hover`.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--line` | Outer matrix border & cell dividers | `#d1d1d1` (dark `#2d2d29`) |
| `--bg2` | Hover surface fill | `#fafafa` (dark `#181816`) |
| `--chip-bg` | Icon container surface | `#ebebe7` (dark `#222220`) |
| `--chip-bg-2` | Icon container hover fill | `#dcdcd6` (dark `#2c2c29`) |
| `--forest` | Icon SVG stroke & focus outline | `#2b3d26` (dark `#8fc182`) |
| `--ink` | Title & proof metric figure | `#141414` (dark `#f4f4f0`) |
| `--mut` | Description copy | `rgba(20,20,20,0.6)` |
| `--tech` | Large metric figure | `Geist Mono` |
| `--glide` | Hover wash & icon radius curve | `cubic-bezier(0.22, 1, 0.36, 1)` |
