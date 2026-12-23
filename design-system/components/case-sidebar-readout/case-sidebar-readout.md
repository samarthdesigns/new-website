# Case Study Sidebar, Readout & Hover Tag

Two-tier sticky table-of-contents column (`.maside`), fixed vertical scroll readout (`.readout`), and pointer-following pill label (`.hover-tag`).

## Purpose & Usage
- **What it is:** Persistent wayfinding column (`270px`) on case study pages alongside fixed ambient telemetry.
- **When to use:** Any multi-section case study (`case-studies/*.html`), plus shared `.readout` and `.hover-tag` across all public pages.
- **How it works:** `.aside-stick` locks below the fixed masthead (`top: var(--stick, 99px)`). Active section index links (`.ni`) display live scroll progress via `.prog` (`scaleX(0..1)`). Underneath sits `.mothers`, listing all 13 case studies at `0.55` resting opacity (raising to `1` on hover/focus) with a `5.4px` `--forest` dot highlighting the active study.

## Anatomy & States
1. **Contents Navigation (`.mindex:not(.mothers)`):** Numerals (`00`..`08`) paired with `14px` section labels and expanding `.prog` bar along bottom `1px` rule.
2. **All Case Studies Index (`.mindex.mothers`):** `12px` compact index marking current active route with `.is-on` bold ink and `--forest` dot.
3. **Scroll Readout (`.readout`):** Right-edge (`14px`) vertical bar (`1px x 108px`) + percentage counter (`tabular-nums`), using `mix-blend-mode: difference` so ink adapts over light and dark bands.
4. **Hover Tag (`.hover-tag`):** Pointer-following `899px` pill (`--ink` background, `#ffffff` label) activated over `[data-hover-tag]` targets on fine pointers only.

## Accessibility & Reduced Motion
- `.readout` and `.hover-tag` are purely decorative (`aria-hidden="true"`, `pointer-events: none`).
- `.maside` hides cleanly below `900px` (`display: none`) where vertical single-column reading takes over.
- `.ni` items support keyboard focus rings (`outline: 2px solid var(--forest)`).

## Do / Don't
- **Do** scale `.prog` via GPU `transform: scaleX()` rather than animating `width`.
- **Don't** show `.hover-tag` or `.readout` on touch / narrow mobile viewports (`<= 900px`).

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--line` | Section row dividers & vertical separator | `#d1d1d1` |
| `--ink` | Active progress bar & hover tag fill | `#141414` |
| `--forest` | Active case-study indicator dot & index | `#2b3d26` |
| `--mut` | Resting navigation items | `rgba(20,20,20,0.6)` |
| `--glide` | Hover opacity & underline transitions | `cubic-bezier(0.22, 1, 0.36, 1)` |
