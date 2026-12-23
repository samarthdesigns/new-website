# Fun Projects Carousel & Work Card

Horizontal scroll-snap gallery of unboxed `.wcard` tiles (`3` visible desktop, `2` tablet, `84%` mobile peek) with `50px` circular liquid-hover navigation buttons.

## Purpose & Usage
- **What it is:** Side-scrolling card track (`.fun__track`) in the Fun Projects band on `index.html`, built out of `.wcard` units shared with `case-studies.html`.
- **When to use:** Secondary project shelves or case-study recommendation grids (`.mmore__grid`).
- **How it works:** Outside the Story page and Work index, `.wcard:not(.xslide)` renders borderless on paper background (`border: 0; padding: 0; background: transparent`) with left-aligned title, `.ai-tag`, description, and `Open` link. Circular `.fun__b` buttons scroll by one card width via native `scrollTo({ behavior: 'smooth' })` and update `disabled` states at track ends.

## Anatomy & States
1. **Header & Controls (`.fun__head`):** Left-aligned quiet intro copy + `.fun__ui` holding Previous / Next `50px` circular arrow controls (`--forest` scale hover).
2. **Scroll-Snap Track (`.fun__track`):** Native overflow-x scroll snap with scrollbar hidden (`scrollbar-width: none`) and keyboard focus outline (`tabindex="0"`).
3. **Work Card (`.wcard`):** `4:3` image container (`--chip-bg`) scaling image to `1.04` on hover + left-aligned caption (`19px` title inside `.fun`, `24px` elsewhere).

## Accessibility & Reduced Motion
- Carousel container sets `role="region"`, `aria-roledescription="carousel"`, and `tabindex="0"` so keyboard users can scroll left/right.
- Arrow buttons set descriptive `aria-label` (`Previous project`, `Next project`) and `disabled` at bounds.
- Reduced motion disables smooth scroll and hover zoom.

## Do / Don't
- **Do** keep `4:3` aspect ratio frames so every card row shares exact visual baseline alignment.
- **Do** render `.wcard__img` without cropping essential artwork controls (fit to content).
- **Don't** add card shadows or outer boxes when `.wcard` appears outside the Work Index or Story stack.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--chip-bg` | Resting `4:3` card thumbnail container | `#ebebe7` |
| `--line` | Circular arrow button border | `#d1d1d1` |
| `--forest` | Circular button liquid fill & focus ring | `#2b3d26` |
| `--ink` | Card title & arrow stroke | `#141414` |
| `--mut` | Card description text | `rgba(20,20,20,0.6)` |
| `--hot-bg` / `--hot` | `.ai-tag` badge | `#fbeef1` / `#a8475b` |
| `--glide` | Button fill & media zoom timing | `cubic-bezier(0.22, 1, 0.36, 1)` |
