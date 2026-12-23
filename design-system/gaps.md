# Active Design System Gap Ledger (`gaps.md`)

Follows the Voyage Level 3 triage workflow: unmapped patterns, CSS drift, and system gaps land here for human approval before modifying production templates.

| ID | Title | Category | Status | Source | Resolution / Next Action |
| --- | --- | --- | --- | --- | --- |
| `GAP-001` | Replace `.masthead` / `.mast` layout transitions on scroll | Drift (`animate-layout`) | `open` | `assets/css/base.css` | Switch `.is-stuck` transition from `padding-bottom` / `margin-top` to `transform` and hairline `opacity` so scroll stickiness stays compositor-only. |
| `GAP-002` | Replace `.wop-badge__card` width/height transition | Drift (`animate-layout`) | `open` | `assets/css/home.css` | Convert featured badge expand animation to `transform: scale()` + `opacity` (reference clean pattern already extracted in `components/craft-card/`). |
| `GAP-003` | Remove hover lift (`translateY`) on static `.ltag` and `.toolchip` pills | Drift (`hover-scale`) | `open` | `assets/css/base.css`, `home.css` | Non-clickable stat/tool indicators stay grounded at `translateY(0)` and use subtle surface/tint feedback instead of fake affordance lift. |
| `GAP-004` | W3C DTCG JSON Token Bridge (`tokens.json`) | AI-Native Infrastructure | `resolved` | `design-system/tokens.json` | Machine-readable JSON schema linking primitives, light/dark semantic tokens, radii, spacing, and motion curves added. |
| `GAP-005` | Align `ui-art.css` host container radii with `--r-chip` / `--r-pill` | Token Consistency | `open` | `assets/css/ui-art.css` | Normalize host showcase framing to canonical radius tokens (`0px`, `9px`, `18px`, `899px`) while preserving simulated mobile/editor chrome inside `.ua-win`. |
| `GAP-006` | Component Triples (`context.md` + `code.html` + `contract.json`) for all 16 live components | AI-Native Component Library | `resolved` | `design-system/components/` | Every live portfolio & case-study component extracted with full context docs, copyable code, and agent constraints. |
| `GAP-007` | Ensure `.xdark` Story band shares explicit dark focus ring token | Accessibility Parity | `open` | `assets/css/story.css` | Add explicit `.xdark :focus-visible { outline: 2px solid #8fc182; outline-offset: 3px; }` matching `colors.md` dark contrast spec. |
