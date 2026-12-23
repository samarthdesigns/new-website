# Liquid Fill CTA, Buttons & Chips

Signature action controls combining `1px` ruled liquid-fill CTAs (`.cta`, `.links a`), pill action buttons (`.btn.solid`, `.btn.line`), and morphing taxonomy `.chip` / `.toolchip` tags.

## Purpose & Usage
- **What it is:** Core interactive controls shared between `samarthnayyar.com` and `/applications` mini-apps.
- **When to use:**
  - `.links` / `.cta`: Primary footer contact actions (`index.html`, `resume.html`, case studies) and Story dark band actions.
  - `.btn.solid` / `.btn.line`: Form submits, PDF resume download, and modal/sheet primary actions.
  - `.chip` / `.toolchip`: Project skill tags, filter tags, and tool iconography rows.
- **How it works:** `.cta` and `.links a` sit inside a `1px solid var(--line)` bordered rectangle (`0px` radius). On hover, a pseudo-element filled with `--forest` expands up from the bottom edge via `clip-path: ellipse(70% 0% at 50% 100%)` to `ellipse(115% 125% at 50% 100%)` over `0.85s --glide`. Chips shift radius smoothly from `9px` to `14px` on hover.

## Anatomy & States
1. **Ruled CTA Strip (`.links`):** Equal-width (`grid-auto-flow: column`) cells separated by `1px` internal rules, stacking vertically below `900px` (`border-top`).
2. **Dark Inversion Variant (`.on-ink`):** Uses `rgba(255,255,255,0.2)` borders and `#ffffff` ink on dark bands (`story.html` `.xdark`).
3. **Pill Buttons (`.btn`):** `899px` pill radius with `--forest` solid background (`.solid`) or `1px solid var(--ink)` hairline (`.line`).
4. **Metadata Chips (`.chip`):** `29px` tall, `9px` radius (`14px` hover), `--chip-bg` fill. Static `.chip` tags must remain grounded cleanly without fake lift transforms.

## Accessibility & Reduced Motion
- High contrast: `--forest` (`#2b3d26`) with `#ffffff` achieves `10.8:1` AAA contrast; light-canvas dark border text achieves `17:1`.
- Focus-visible sets `2px solid var(--forest)` (`outline-offset: 3px`).
- Under `prefers-reduced-motion: reduce`, liquid `clip-path` and chip morph transitions resolve immediately.

## Do / Don't
- **Do** isolate pseudo-element layers (`isolation: isolate; z-index: -1`) so CTA text stays above the rising green fill.
- **Don't** apply `.chip` styles inside clickable forms where a `44px` touch target pill (`.pill-btn`) is required.
- **Don't** translate static display-only `.chip` or `.toolchip` elements on hover (`GAP-003`).

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--forest` | Liquid rise fill & solid CTA background | `#2b3d26` |
| `--ink` | Outline CTA & secondary hover state | `#141414` |
| `--line` | Ruled CTA `1px` hairline border | `#d1d1d1` |
| `--chip-bg` | Chip resting surface | `#ebebe7` |
| `--chip-bg-2` | Chip hover surface | `#dcdcd6` |
| `--r-chip` / `--r-chip-hover` | Chip radius (`9px` -> `14px`) | `9px` / `14px` |
| `--r-pill` | Pill action button radius | `899px` |
| `--glide` | Liquid ellipse expansion timing | `cubic-bezier(0.22, 1, 0.36, 1)` |
