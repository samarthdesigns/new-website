# Motion System (`assets/js/base.js`, `home.js`, `story.js`, `strip.js`)

Motion serves state continuity and tactile craft without obscuring content or breaking accessibility.

## 1. Timing Curves (`assets/css/base.css`)

| Variable | Curve | Purpose |
| --- | --- | --- |
| `--glide` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary ease for hover fills, hairline underlines, pill slides, nav thumb glide, and surface shifts |
| `--expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrance rises (`[data-rise]`), drawers, toasts, and title settles |
| `--soft` | `cubic-bezier(0.22, 0.61, 0.36, 1)` | Quiet background washes and tooltip transitions |

## 2. Core Choreography Engines

### Lenis Smooth Scroll + GSAP ScrollTrigger (`base.js`)
- Every public page sets `<body data-lenis='{"lerp": 0.09}'>` (or `0.08` on Home).
- Lenis drives `ScrollTrigger.update` and feeds scroll velocity into `SN.vel()`.

### Scroll Velocity Skew (`[data-skew]`, `base.js`)
- Second-order damped spring (`W = 7.4`, `Z = 0.675`, clamped to `+-3.2deg` on `skewY`).
- Applied subtly to sections and cards on desktop fine pointers; skipped under reduced motion.

### Motion Blur (`SN.mblur`, `base.js` + `home.js`)
- Added 2026-11-12 because motion blur helps fast pixel sprints and counter climbs feel grounded.
- Injects an SVG `<filter>` with `feGaussianBlur` (directional `stdDeviation="x 0"`).
- Controlled dynamically by horizontal speed (`vx` px/s, threshold `18 px/s`, max blur `5px`, scale divisor `210`). Removed automatically once movement settles.

### Hairline Drawing (`--trace`)
- `.ruled::after` (`clip-path: inset(0 calc(100% - var(--trace,1)*100%) 0 0)`) and `.vrule::before` (`inset(0 0 calc(100% - var(--trace,1)*100%) 0)`).
- GSAP tweens `--trace` from `0` to `1` over `1.6s expo.inOut` once `bottom 95%` enters viewport.

### Liquid CTA Fills (`.links a::before`, `.cta::before`, `.btn.solid::before`)
- `clip-path: ellipse(70% 0% at 50% 100%)` expands to `ellipse(115% 125% at 50% 100%)` over `0.75s-0.85s var(--glide)`.
- Uses compositor-only clipping rather than box shadows or background gradients.

### Interactive Autoplay Sandboxes (`[data-ua]`, `ui-art.js`)
- Uses `IntersectionObserver` (`threshold: 0.3`) inside active views to start timed demonstration scripts.
- Immediate user handoff: any `pointerdown` or `keydown` adds `.ua-user`, clears autoplay timers, and hands control to the visitor. A `.ua-replay` button resets playback.

## 3. Reduced Motion Contract (`@media (prefers-reduced-motion: reduce)`)
- Global fallback collapses CSS transitions and keyframe durations to near-zero (`0.01ms`) and `animation-iteration-count: 1`.
- JS guards (`if (SN.RM) return;`) skip SplitText line entrances, parallax columns (`work.js`), pinned 3D story stacks (`story.js`), velocity skew, and pet sprints.
- **Content visibility rule:** `[data-rise]`, `[data-split]`, and `[data-ua]` immediately reveal their finished state (`visibility: visible`, `opacity: 1`, `final()` called synchronously) when `RM` is true.
- **Carousel un-looping rule (added 2026-12-19):** Infinite `.prow__marquee` tracks stop translating and unwrap (`flex-wrap: wrap`) into multi-row grids under reduced motion so items stay scannable and free of animation glitches.

## 4. Layout Animation Constraint (`unslop-anything` Guard)
- Never animate layout properties (`width`, `height`, `padding`, `margin`, `top`, `left`) during interactive transitions.
- Use `transform: translate3d(...)`, `scale()`, `opacity`, and `clip-path` instead. (Existing exceptions on `.masthead` padding and `.wop-badge` sizing are tracked in `drift-audit.md` and `gaps.md`.)
