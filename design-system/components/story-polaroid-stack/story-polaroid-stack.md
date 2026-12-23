# Story Polaroid Collage & Dark Stack

Alternating two-column biographical bands combining rotated uncropped polaroid collages (`.xcollage` + `.pol`), mixed serif/tech typography headings (`.hv` + `.sf`), and scroll-pinned dark showcase stacks (`.xdark.xproj`).

## Purpose & Usage
- **What it is:** Narrative building blocks driving `story.html` chapters (`#ch1`..`#ch11`) and milestone project stacks.
- **When to use:** Editorial biography or chronology sections requiring visual rhythm, alternating polaroid collages, and dark spotlight transitions.
- **How it works:** Headings pair uppercase/tech `--tech` spans (`.hv`, alternating weight/font on hover) with `--head` display words (`.sf`, no italic distortion). Polaroid figures `.pol` wrap uncropped photos (`height: auto`) with white gallery borders (`11px 11px 36px`). `.xdark` flips canvas ink cleanly to `#141414` / `#ffffff`, pinning white `.xslide.wcard` cards left while project captions scroll right. Below `991px`, the pin disables cleanly into `.xthumb` uncropped inline cards.

## Anatomy & States
1. **Alternating Chapter Grid (`.xch`, `.xch.flip`, `.xch.solo`):** Centered `max-width: 540px` copy opposite `n1`..`n4` rotated polaroid collages (`rotate(-7deg..6deg)`).
2. **Dark Stack Band (`.xdark.xproj`):** `--ink` surface, `border-color: rgba(255,255,255,0.2)` outlines, white `.xslide` cards, and `opacity: 0.66` inverted descriptions.
3. **Marquee Band (`.xband`):** Inter-chapter `1px` ruled horizontal marquee repeating mixed `.hv` and `.sf` typography.

## Accessibility & Reduced Motion
- Ensure `.xdark` elements receive a high-contrast focus ring (`#8fc182` per `GAP-007`) instead of low-contrast dark green.
- Polaroid collages maintain uncropped `height: auto` photos so faces and group shots are never sliced off.
- Under `prefers-reduced-motion: reduce`, image trail, scroll velocity momentum, and weight hover morphing stop gracefully.

## Do / Don't
- **Do** keep `pol` `height: auto` so photos never crop awkwardly inside rotated frames.
- **Don't** italicize `.sf` words (`font-style: normal`); let Bricolage Grotesque pair naturally with Geist Mono `.hv`.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--head` | Editorial display words (`.sf`) | `Bricolage Grotesque` |
| `--tech` | Contrasting technical words (`.hv`) | `Geist Mono` |
| `--ink` | Dark stack background (`.xdark`) | `#141414` |
| `--line` | Chapter divider rule | `#d1d1d1` |
| `--chip-bg` | Photo backing plate & scroll cue square | `#ebebe7` |
| `--forest` | Dark band focus outline (`#8fc182`) & accent | `#2b3d26` / `#8fc182` |
