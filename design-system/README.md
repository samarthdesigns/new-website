# Samarth Nayyar Design System

Canonical AI-native design system for `samarthnayyar.com` and private mini-apps under `/applications`.

Every UI surface, public page, personal tool, and coding agent derives its tokens, typography, hairlines, component structure, motion behavior, and refusal checks from these files.

## Core System Files
1. [thoughts.md](thoughts.md) - Flat hairline craft, fit-to-content framing, 90% density, motion blur, AI attribution, and accessibility rules.
2. [colors.md](colors.md) - Portfolio light palette (`base.css`), case-study data semantics (`cs-viz.css`), and WCAG AA `>= 4.5:1` dark mode token map.
3. [fonts.md](fonts.md) - Typefaces (`Manrope`, `Bricolage Grotesque`, `Geist Mono`, `JetBrains Mono`), responsive scale, and tabular numerals.
4. [elements.md](elements.md) - Grid geometry (`1206px` max, `45px` gutter), hairline dividers, corner radius scale, and breakpoints.
5. [motion.md](motion.md) - Curves (`--glide`, `--expo`, `--soft`), Lenis, GSAP `--trace`, `SN.mblur`, `[data-skew]`, liquid fills, and reduced-motion unwrapping.
6. [components.md](components.md) - Full index of all 16 website components (`components/<slug>/`) and `/applications` primitives.
7. [tokens.json](tokens.json) - W3C DTCG structured JSON graph of primitives, light/dark semantic tokens, typography, spacing, radii, and motion curves.

## AI-Native Process & Audits
8. [ai-workflows.md](ai-workflows.md) - Level 3 workflow (`Intent -> Reuse -> Log Gap -> Verify -> Grow`) and component triple spec (`context.md` + `code.html` + `contract.json`).
9. [ai-native-gaps.md](ai-native-gaps.md) - Benchmark gap analysis comparing the portfolio against a robust AI-native system and past design decisions.
10. [drift-audit.md](drift-audit.md) - Live visual check + `unslop-anything` audit distinguishing intentional portfolio motifs from actionable drift.
11. [gaps.md](gaps.md) - Active Voyage-style Gap Ledger (`GAP-001`..`GAP-007`) awaiting human triage or resolved.

## Source Mapping
- Public portfolio tokens & pages: `assets/css/{base,home,work,cs,cs-viz,story,resume,nda,strip,ui-art}.css`, `assets/js/{base,home,cs,work,story,nda,strip,themes-demo,ui-art}.js`
- Component Library: `design-system/components/<slug>/{<slug>.md,<slug>.html,<slug>.contract.json}`
- Personal tools (dark mode & dense views): `link-service/apps-shell.css`, `link-service/apps-ds.js`, `link-service/ds-manager.js`
