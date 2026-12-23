# TLDR Artifact Carousel & NDA Output Lock

Horizontal card carousel powering both `#tldr` 4-question executive summaries (`.mcar--tldr`) and `16:10` case-study artifact slides (`.mcar`), including blur-locked NDA output gates (`.mlock`).

## Purpose & Usage
- **What it is:** Swipeable, snap-scrolling horizontal region for executive TLDR cards, diagrams, or locked client artifact galleries.
- **When to use:** Top of case studies (`#tldr`) and inside `#s8 Output` / research artifact sections.
- **How it works:** Track uses `overflow-x: auto; scroll-snap-type: x mandatory` (`aspect-ratio: auto` for `.mcar__s--t` text cards so answers fit cleanly without clipping; `aspect-ratio: 16/10` + `object-fit: contain` for media slides). Bottom bar displays current ordinal counter (`01 / 04`) paired with `50px` circular arrow controls. Locked media blurs `24px` behind a frosted `.mlock` prompt until password validation unlocks slides.

## Anatomy & States
1. **Text Slide (`.mcar__s--t`):** `--chip-bg` panel, `clamp(24px, 4vw, 44px)` padding, `.msub` question heading + `16px` balanced answer (`60ch` max measure).
2. **Media Slide (`.mcar__s`):** `16:10` `--chip-bg` container housing uncropped `object-fit: contain` asset or embedded `.dg` diagram (`.is-dg`).
3. **Locked Overlay (`.mlock`):** Translucent dark backdrop (`rgba(14,18,14,0.62)` + blur), pill `Unlock` trigger expanding inline password form (`.mlock__f`) with shake validation feedback.
4. **Controls Bar (`.mcar__ui`):** Top `1px solid var(--line)` border separating bold current index from circular previous/next buttons.

## Accessibility & Reduced Motion
- Outer `.mcar` has `role="region"` and `aria-roledescription="carousel"`; keyboard users tab into `.mcar__track` or press previous/next buttons.
- Under `prefers-reduced-motion: reduce`, error shake swaps to a crisp `#c0392b` border highlight and scroll snap jumps cleanly without smooth sliding.

## Do / Don't
- **Do** use `object-fit: contain` inside artifact slides so UI screens never crop toolbars or edges.
- **Do** use `height: auto` (`aspect-ratio: auto`) for `.mcar__s--t` prose cards so multi-sentence TLDR answers never truncate.
- **Don't** put interactive password secrets into client-side markup for public-hidden slides; gate encrypted blobs or server verification as needed.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--chip-bg` | Slide card background surface | `#ebebe7` |
| `--line` | Carousel UI divider & button outline | `#d1d1d1` |
| `--forest` | Arrow button liquid fill & focus outline | `#2b3d26` |
| `--ink` | Slide question & active counter ink | `#141414` |
| `--glide` | Button fill & lock overlay transition | `cubic-bezier(0.22, 1, 0.36, 1)` |
