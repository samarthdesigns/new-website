# Fonts & Type Scale

## Font Families (`assets/css/base.css`)

| Variable | Stack | Source | Purpose |
| --- | --- | --- | --- |
| `--sans` | `"Manrope", system-ui, sans-serif` | Google Fonts (`wght@200..800`) | Primary UI, body copy, labels, pills, tables |
| `--head` | `"Bricolage Grotesque", var(--sans)` | Self-hosted `/assets/fonts/BricolageGrotesque-500.woff2` (`weight: 400 500`, `size-adjust: 84%`) | Display headings, brand wordmark, empty states |
| `--tech` | `"Geist Mono", var(--mono)` | Self-hosted `/assets/fonts/GeistMono-400.woff2` | Tallies, marquee display text, numeric highlights |
| `--mono` | `"JetBrains Mono", ui-monospace, monospace` | Google Fonts / system monospace fallback | `.mono` micro-kickers, `⌘K` keycaps, status codes |

> Typography rule: Never use italics (`i, em { font-style: normal }`) for emphasis anywhere across public pages or mini-apps. Keep `font-variant-numeric: tabular-nums` on all counts, dates, relative timestamps, and sequence numbers.

## Type Scale

| Role | Font | Size | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- |
| Landing hero display (`.hero__title`) | `--head` | `min(225px, min(100vw - 2*var(--edge), var(--page-w)) * .16)` | `500` | `1` | `0.025em` |
| Story hero display (`.xhero__t`) | `--head` | `clamp(58px, 11vw, 132px)` | `400` | `1` | `-0.02em` |
| Case study hero (`.chero__t`) | `--head` | `clamp(40px, 5.76vw, 76px)` | `400` | `1.04` | `-0.02em` |
| Section headline (`.headline`) | `--head` | `47px` (mobile `36px`) | `400` | `1.2` | `-0.005em` |
| Hero lede (`.intro__line`) | `--sans` | `25px` (tablet `22px`, phone `18px`) | `400` | `1.5` | `normal` |
| Brand wordmark (`.mast__brand`) | `--head` | `31px` (mobile `27px`) | `400` | `1` | `normal` |
| Card title (`.craft__t`, `.wcard__t`, `.wrow__t`) | `--sans` | `20px` to `24px` | `500` | `1.2` | `-0.005em` |
| Body copy (`body`) | `--sans` | `14px` (case prose `16px`) | `400` | `1.65` | `normal` |
| Nav / Pill / Button | `--sans` | `13px`-`14px` | `500`-`600` | `1` | `normal` |
| Kicker (`.kicker`) | `--sans` | `13px` | `400` | `15px` | `1.12px` (`uppercase`) |
| Mono label (`.mono`) | `--mono` | `11px` (apps `12px`) | `500` | `1.2` | `0.04em` (`uppercase`) |
| Micro tag (`.ai-tag`, `.vz-tag`) | `--sans` | `9px` | `600` | `1.4` | `0.6px` (`uppercase`) |

## Responsive Scaling Notes
- **90% editorial density:** All spacing and type sizes follow the 2026-10-27 90% scale calibration (`14px` base copy, `47px` `.headline`), preventing zoomed-in SaaS proportions.
- **iOS form safety:** All `<input>`, `<select>`, and `<textarea>` elements inside `/applications` lock `font-size: 16px` so iOS Safari does not zoom the viewport on focus.
- **Tabular figures:** Index numbers `(01)`..`(13)`, TLDR slide counters `01 / 04`, scroll gauge `0%`, and `.ltag` live coffee/run tallies apply `font-variant-numeric: tabular-nums`.
