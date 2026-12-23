# AI-Native Design System Gap Analysis & Past Decision Audit

Generated from auditing `memory/design-principles.md`, `memory/portfolio.md`, `memory/blink-ux.md`, conversation logs (2026-10-25 to 2026-12-23), live pages on `samarthnayyar.com`, and `/applications/design-system`.

## 1. Benchmark: Samarth's Voyage Level 3 Standard vs. `samarthnayyar.com`

Prior to this update, `samarthnayyar.com` already had a strong visual language (`base.css` tokens + `design-system/{README,thoughts,colors,fonts,elements,components}.md` at Level 1), yet lacked the machine-readable contracts and loop that made Voyage Level 2 and Level 3 work for agents:

| Capability | Voyage Level 3 Standard | Previous Portfolio State | Status After This Audit |
| --- | --- | --- | --- |
| Token graph (`tokens.json`) | Single machine-readable source of primitives, light/dark semantics, scale | Prose tables in `colors.md` and `elements.md` only | Added `design-system/tokens.json` (W3C DTCG) |
| Component context docs (`<id>.md`) | Per-component usage, states, a11y, reasoning, tokens | Single 49-line `components.md` overview; 16 live site components undocumented | Added `<slug>.md` for all 16 live site components |
| Coded component files (`<id>.html`) | Standalone copyable code mapped to tokens | Scattered across 10 CSS files + 9 JS files | Extracted standalone `<slug>.html` for all 16 live components |
| Agent contracts (`<id>.contract.json`) | Structured slots, invariants, `forbidden_patterns` | Only high-level `AGENTS.md` prose | Added `<slug>.contract.json` for all 16 live components |
| Human-in-the-loop gap queue (`gaps.md`) | Agent writes unmapped UI needs to `gaps.md` for human triage | No gap log or triage workflow in repo or `/applications/design-system` | Added `gaps.md` + triage view in Design System Manager |
| Automated drift baseline (`drift-audit.md`) | Visual + linter checks gating every PR | Ad-hoc `unslop` runs, no documented baseline distinguishing signature vs. drift | Added `drift-audit.md` documenting exact live findings |
| Motion specification (`motion.md`) | Explicit curves, reduced motion fallbacks, blur rules | Spread across JS comments (`SN.mblur`, `W=7.4`, Lenis, `prow__marquee`) | Consolidated in `motion.md` |

## 2. Past Conversation Design Decisions Integrated

Auditing historical design sessions surfaced recurring rules that agents previously could not discover from CSS alone:
- **Zero card/chip elevation (2026-11-12):** Filled background pills with shadows felt congested; Craft chips and `apps-shell.css` cards use `1px solid var(--line)` flat hairlines and transparent resting states.
- **Fit to content (2026-10-27, 2026-12-16):** Never crop mockups, app screenshots, or polaroids awkwardly. ThumbLock 16:9 frames and Voyage theme cards scale cleanly around full screens.
- **Minimal 50px circular chevron carousels + 4-slide first-person TLDR (2026-10-27, 2026-11-03):** Standardized case-study entry headers and thin `< >` SVG controls.
- **Motion blur & velocity physics (2026-11-12):** `SN.mblur` directional blur and underdamped `[data-skew]` spring curves.
- **Reduced motion marquee unwrapping (2026-12-19):** Infinite `.prow__marquee` converts to static wrapped layout under reduced motion.
- **Zero italics & plain prose (2026-12-08, `AGENTS.md`):** Italics stripped globally (`i, em` normal), public copy follows humanizer rules.
- **Explicit AI tagging (2026-10-27, 2026-11-17):** `.ai-tag` (`AI-assisted`) stays visible as part of the design narrative.

## 3. Manager & Synchronization Gaps Closed
- Previously, `link-service/ds-manager.js` only loaded 11 fixed file paths and rendered a tiny 3-card generic sandbox (`Solid CTA`, `Chip`, `Inline hint`) inside `/applications/design-system`.
- Upgraded `ds-manager.js` and `apps-ds.js` to dynamically expose all system docs, `tokens.json`, all 16 live site component triples (Live Preview, Context `.md`, Code `.html`, Contract `.json`), and a dedicated **Gaps & Drift** triage workflow backed by SQLite `ds_notes` (`folder="gaps"`).
