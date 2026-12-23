# 12-Bit Comic Strip Player

Full-screen interactive storytelling overlay (`.story > .strip`) pairing a crisp pixel-art `<canvas>` stage, chiptune audio toggle, synchronized word-by-word headline captions, and segmented scrubber bar.

## Purpose & Usage
- **What it is:** Optional 60-second animated summary launched via `Comic Strip` CTAs in case studies (`[data-comic-open]`, e.g., `ai-native-design-system.html`).
- **When to use:** Case studies with scripted storyboard chapters for readers short on time.
- **How it works:** Opens `.story.is-open` overlay on `#f6f6f4` paper canvas. Top bar holds title kicker, sound toggle (`.story__snd`), and rotating-X liquid close button (`.story__x`). Narration sits above the stage in fixed-height `--sans` type (`height: 2 * 1.14 * font-size`) so the canvas never jumps when lines wrap. Bottom controls provide per-chapter timeline segments (`.strip__segs`), play/pause toggle (`.strip__btn`), and chapter restart/close `.cta` buttons on completion.

## Anatomy & States
1. **Top Overlay Bar (`.story__top`):** Left project kicker + title; right `43px` circular `.story__snd` mute switch and `.story__x` close button.
2. **Storybook Narration (`.strip__head`):** Fixed-height headline box animating words sequentially (`strip__w`) with accent `.is-em` highlights.
3. **Pixel Stage (`.strip__stage`):** Centered crisp `<canvas class="strip__cv">` (`image-rendering: pixelated`), dynamic `.strip__stat` overlay, and pixel speech bubbles (`.strip__say`).
4. **Scrubber Footer (`.strip__foot`):** Multi-segment progress track (`.strip__segs`) plus circular play/pause control and `.strip__end` CTA row.

## Accessibility & Reduced Motion
- Sound starts enabled only after explicit `Comic Strip` open click and includes a dedicated `43px` mute toggle button.
- Chapter progress buttons accept focus and click jumps cleanly; Escape key dismisses the modal overlay and restores trigger focus.
- Under `prefers-reduced-motion: reduce`, word reveal blur/translate keyframes turn off immediately (`animation: none`) and scenes snap directly to frame rest states.

## Do / Don't
- **Do** keep fixed caption box height so wrapping captions never shift the pixel canvas vertically.
- **Do** reuse `--forest` circular hover fill on close and play buttons so overlay chrome matches case study carousels.
- **Don't** start background WebAudio chiptune outside explicit modal launch gestures.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--bg` | Fullscreen strip overlay canvas | `#f6f6f4` |
| `--ink` | Narration text, speech bubbles, close icon | `#141414` |
| `--forest` | Segment progress bar & liquid button fill | `#2b3d26` |
| `--line` | Circular button & inactive segment borders | `#d1d1d1` |
| `--sans` | Headline narration & big stat figure | `Manrope` |
| `--tech` | Intro eyebrow & speech bubble font | `Geist Mono` |
| `--glide` | Word animation, stat scale & liquid buttons | `cubic-bezier(0.22, 1, 0.36, 1)` |
