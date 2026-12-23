# NDA Blurred Gate & Flip Reveal

3D Y-axis flip card (`.wcard-nda`) displaying a blurred synthetic placeholder wireframe beneath a circular lock badge until server/client password verification swaps in protected client case studies.

## Purpose & Usage
- **What it is:** Top-left card (`#nda-card`) under `#g1 Real World Projects` on `case-studies.html`.
- **When to use:** Gating confidential client projects on a public index without exposing proprietary screenshots or titles in initial HTML.
- **How it works:** Renders a pure CSS/HTML synthetic layout (`.nda-blur > .nda-fake`) blurred `10px` (`7px` on hover) behind `.nda-lock`. Zero real client images exist in the public DOM until authentication returns decrypted/private fragments, setting `.is-open` to rotate `.nda-inner` `180deg` (`rotateY`). Clicking the trigger opens a native `<dialog class="nda-dlg">`.

## Anatomy & States
1. **Front Face (`.nda-front`):** `4:5` container (`--chip-bg`) housing `.nda-blur` wireframe silhouette, `52px` circular lock medallion (`.nda-lock__ic`), headline `NDA Projects (02)`, and `--ink` pill CTA (`Click to unlock`).
2. **Unlock Dialog (`.nda-dlg`):** `0px` crisp bordered `<dialog>` (`min(420px, calc(100vw - 32px))`), uppercase monospace field label, `46px` password input, inline `.err` validation copy (`#a8475b`), and `Cancel` / `Unlock` action buttons.
3. **Unlocked Flip & Lock Bar (`.is-open`, `.nda-out`):** Flips front card away via `backface-visibility: hidden` and renders decrypted work cards plus `Lock NDA projects again` control.

## Accessibility & Reduced Motion
- Trigger `<button>` specifies `aria-haspopup="dialog"` and full descriptive `aria-label="NDA Projects, 2 projects. Click to unlock with a password"`.
- Uses native HTML `<dialog>` (`showModal()`) handling Escape dismissal, focus trapping, and backdrop click automatically.
- Under `prefers-reduced-motion: reduce`, 3D flip (`transition: none`), lock icon wiggle (`@keyframes ndaShake`), and blur transition disable immediately.

## Do / Don't
- **Do** keep blurred preview imagery synthetic (CSS blocks, not real confidential pixels) so inspecting source never leaks NDA visuals.
- **Do** surface inline password errors inside `<p class="err" role="alert">` instead of browser `alert()` popups.
- **Don't** hardcode confidential URLs inside public JavaScript modules.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--chip-bg` | Resting gate container surface | `#ebebe7` |
| `--bg` | Lock icon medallion & dialog backdrop base | `#f6f6f4` |
| `--ink` | Pill unlock button & primary dialog button | `#141414` |
| `--forest` | Primary fake sidebar silhouette accent | `#2b3d26` |
| `--line` | `1px` dialog & medallion borders | `#d1d1d1` |
| `--hot` | Validation error text (`.err`) | `#a8475b` |
| `--head` / `--mono` | Card headline & badge ordinal count | `Bricolage Grotesque` / `JetBrains Mono` |
| `--glide` | Blur reveal & 3D card flip curve | `cubic-bezier(0.22, 1, 0.36, 1)` |
