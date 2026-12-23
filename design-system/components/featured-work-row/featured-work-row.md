# Featured Work Row

Three-column case study showcase row with vertical hairline dividers, lazy cover reel preview, `AI-assisted` attribution badge, and full-row navigation.

## Purpose & Usage
- **What it is:** Primary homepage showcase pattern (`article.proj.ruled`) inside `#works` on `index.html`.
- **When to use:** Highlighting top flagship projects where asymmetric editorial balance, outcome statement, and skill tags carry equal visual weight.
- **How it works:** Uses proportional column tracks (`300fr 580fr 300fr`) separated by `1px` vertical pseudo-rules (`.proj__centre::before/after`) that draw vertically via `--trace`. Clicking anywhere inside the row navigates to `data-link`; resting `<video>` renders its static `poster` until hover/focus or viewport intersection triggers streaming.

## Anatomy & States
1. **Left Column (`.proj__side`):** Project heading (`.proj__name`), optional `.ai-tag` badge (`#fbeef1` / `#a8475b`), one-line summary (`.quiet`), and `Open` arrow link (`.proj__go`).
2. **Center Column (`.proj__centre`):** `4:3` unshadowed `.proj__shot` media frame (`--chip-bg`) scaling image/video smoothly (`1.04`) inside overflow bounds on hover.
3. **Right Column (`.proj__side`):** Ordinal `(01)`..`(03)` label and right-aligned capability `.chips`.
4. **Mobile Stack (`<= 900px`):** Center media promotes to `order: -1`, vertical column hairlines hide cleanly, and chips left-align beside ordinal index.

## Accessibility & Reduced Motion
- Outer row does NOT become a nested `<a>` tag; visible primary `<a>` title and `.proj__go` links own semantic navigation, while decorative media frame uses `tabindex="-1" aria-hidden="true"`.
- Hover tag pointer follower respects `pointer: fine` only and hides under touch viewports.
- Under `prefers-reduced-motion: reduce`, video playback skips auto-load and image scaling freezes.

## Do / Don't
- **Do** include `<span class="ai-tag">AI-assisted</span>` on every project built using AI workflows.
- **Do** preserve `aspect-ratio: 4/3` so cover reels never shift page height on load.
- **Don't** crop faces or primary UI controls inside cover media (`object-position: center`).

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--line` | Horizontal & vertical section rules | `#d1d1d1` |
| `--chip-bg` | Cover media placeholder & capability chips | `#ebebe7` |
| `--ink` | Title underline hover & active ink | `#141414` |
| `--mut` | Outcome summary & ordinal index | `rgba(20,20,20,0.6)` |
| `--hot-bg` / `--hot` | `.ai-tag` pill fill & label | `#fbeef1` / `#a8475b` |
| `--glide` | Underline reveal & image scale ease | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--page-w` | Centered row container width | `1206px` |
