# Interactive UI Artifact Sandbox

Embedded coded UI specimen engine (`[data-ua]`) showcasing interactive prototypes: Paytm Chat pay-first vs buried menu (`paytm-chat`), Voyage Research board (`voyage-research`), Level 1 docs (`voyage-v1`), 3-demo white-label switch (`voyage-demos`), Code Contract editor (`voyage-contract`), and Claude Code + `gaps.md` human-in-the-loop terminal (`voyage-ai`).

## Purpose & Usage
- **What it is:** Em-scaled, shadowless interactive showcase frame (`.ua` canvas on `--chip-bg`) housing realistic simulated device and workstation UIs (`ua-ph`, `ua-win`, `ua-ed`, `ua-term`).
- **When to use:** Inside case studies where explaining an interaction flow, terminal workflow, or design-system transformation requires live user exploration rather than static screenshots.
- **How it works:** Everything inside `.ua` scales cleanly via `--ua-fs` (`10px` desktop, `9px` `<=1100px`, `8.6px` mobile). Auto-choreographed demos run on viewport entry and pause cleanly when clicked by a user (`.ua-user`), with a top-right circular `.ua-replay` trigger.

## Anatomy & States
1. **Canvas Wrapper (`.ua`):** `--chip-bg` (`#ebebe7`), `overflow: hidden`, optional `.ua-replay` circular button top-right.
2. **Phone & Window Frames (`.ua-ph`, `.ua-win`):** `1px` crisp frames matching domain appearance inside a flat showcase container (simulated app frames retain authentic product UI radii internally; see `GAP-005` for outer container normalization).
3. **Interactive Modes:** `voyage-ai` pairs `.ua-term` CLI trace (`.ua-tl`) with `.ua-rvw` `gaps.md` card triage (`Approve` / `Reject`) and `.ua-ck` check pills (`Figma`, `Chromatic`, `Claude Code`).

## Accessibility & Reduced Motion
- Outer container has `role="group"` and a thorough `aria-label` summarizing the multi-step sequence.
- Every simulated interactive control uses native `<button>` elements with `2px` focus rings.
- Under `prefers-reduced-motion: reduce`, `.ua-still` locks final state statically without simulated cursor/typing playback.

## Do / Don't
- **Do** use proportional `em` units scaled from `--ua-fs` so desktop and 375px mobile fit cleanly without horizontal overflow.
- **Do** let any manual user click take over autoplay smoothly and keep a visible `.ua-replay` reset button.
- **Don't** place un-throttled timers running when `.ua` scrolls out of view.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--chip-bg` | Outer sandbox canvas | `#ebebe7` |
| `--ink` | Primary headline & active toggle fill | `#141414` |
| `--forest` | Approved gap card & switch active state | `#2b3d26` |
| `--ok-bg` | Approved check background | `#edf3e8` |
| `--hot` | Rejected / friction badge (`a8475b`) | `#a8475b` |
| `--glide` | Drawer, toggle & fade transitions | `cubic-bezier(0.22, 1, 0.36, 1)` |
