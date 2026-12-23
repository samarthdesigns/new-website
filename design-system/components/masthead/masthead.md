# Masthead & Pill Navigation

Global fixed header with left brand mark, center segmented pill navigation, and right music playlist toggle.

## Purpose & Usage
- **What it is:** Top-level navigation bar across `index.html`, `case-studies.html`, `story.html`, `resume.html`, and case study pages.
- **When to use:** Every public portfolio page. Collapses center tabs to a fixed frosted bottom dock below `900px` (`max-width: 900px`).
- **How it works:** Sits in a three-column CSS Grid (`1fr auto 1fr`) constrained to `--page-w` (`1206px`). On scroll (`> 8px`), `.masthead.is-stuck` reveals a `1px` bottom hairline (`--line`). Clicking the music pill toggles YouTube playlist playback and opens internal navigation inside an `sn-frame` overlay so playback continues uninterrupted.

## Anatomy & States
1. **Brand Link (`.mast__brand`):** Left column, `--head` at `31px` (`27px` on mobile).
2. **Primary Tabs Track (`.mast__tabs`):** `899px` pill container with `--chip-bg` background; active tab sits on `#ffffff` pill (`is-on`, `aria-current="page"`).
3. **Music Control (`.mast__tune` + `.music__list`):** Right column `43px` pill with 4-bar equalizer (`.eq`) and hover/tap song dropdown (`18px` radius). Hover turns pill `--ink` with `--gold` bars.

## Accessibility & Reduced Motion
- `<nav aria-label="Primary">` wraps route links; current route uses `aria-current="page"`.
- Music pill exposes `aria-pressed` and dynamic `aria-label`; `ArrowDown` opens the song menu and arrow keys move focus cleanly without polluting Tab order.
- Under `prefers-reduced-motion: reduce`, equalizer keyframe bars and pill label slide transitions stop immediately.

## Do / Don't
- **Do** show the bottom dock only on `@media (max-width: 900px)` with `env(safe-area-inset-bottom)` clearance.
- **Don't** add search inputs, notification bells, or drop shadows to resting header elements.
- **Don't** transition `padding` or `margin` on `.masthead.is-stuck` in new builds (use opacity/transform per `GAP-001`).

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--bg` | Frosted backdrop base (`color-mix 92%`) | `#f6f6f4` |
| `--chip-bg` | Tab track & music pill resting surface | `#ebebe7` |
| `--ink` | Active label, hover music pill fill | `#141414` |
| `--forest` | Focus ring & resting equalizer bars | `#2b3d26` |
| `--gold` | Equalizer bars on music pill hover | `#fdb300` |
| `--line` | `1px` bottom rule on `.is-stuck` & song menu | `#d1d1d1` |
| `--head` | Brand display typeface | `Bricolage Grotesque` |
| `--sans` | Navigation & song title typeface | `Manrope` |
| `--page-w` | Centered content max-width | `1206px` |
| `--edge` | Side margin (`45px` desktop / `22px` mobile) | `45px` |
| `--glide` | Surface & pill curve | `cubic-bezier(0.22, 1, 0.36, 1)` |
