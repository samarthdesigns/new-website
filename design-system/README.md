# Samarth Nayyar Design System

Canonical design system for `samarthnayyar.com` and private mini-apps under `/applications`.

Every UI surface, public page, and personal tool derives its tokens, typography, hairlines, component structure, and motion behavior from these files.

## Files
1. [thoughts.md](thoughts.md) - Philosophy, flat hairline aesthetic, fit-to-content rules, motion intent, and accessibility bar.
2. [colors.md](colors.md) - Portfolio light palette (`base.css`), semantic states, and WCAG AA `>= 4.5:1` dark mode token map.
3. [fonts.md](fonts.md) - Typefaces (`Manrope`, `Bricolage Grotesque`, `Geist Mono`, `JetBrains Mono`), font-face loading, scale, and tracking.
4. [elements.md](elements.md) - Grid geometry (`1206px` max, `45px` gutter), hairline dividers, radii, spacing rhythm, and motion curves.
5. [components.md](components.md) - Masthead, pill tabs, segmented toggle, search bar (`Cmd+K`), flat cards, list tables, chips, drawers, inline hints, toasts, and password gates.

## Source Mapping
- Public portfolio tokens & layout: `assets/css/base.css`, `assets/css/home.css`
- Portfolio motion & interactions: `assets/js/base.js`, `assets/js/home.js`
- Personal tools (dark mode & dense views): `link-service/apps-shell.css` (linked directly to `colors.md`, `fonts.md`, `elements.md`, and `components.md`)
