# Fonts & Type Scale

## Font Families (`assets/css/base.css`)

| Variable | Stack | Source | Purpose |
| --- | --- | --- | --- |
| `--sans` | `"Manrope", system-ui, sans-serif` | Google Fonts (`wght@200..800`) | Primary UI, body copy, labels, pills, tables |
| `--head` | `"Bricolage Grotesque", var(--sans)` | Self-hosted `/assets/fonts/BricolageGrotesque-500.woff2` (`weight: 400 500`, `size-adjust: 84%`) | Display headings, brand wordmark, empty states |
| `--tech` | `"Geist Mono", var(--mono)` | Self-hosted `/assets/fonts/GeistMono-400.woff2` | Tallies, marquee display text, numeric highlights |
| `--mono` | `"JetBrains Mono", ui-monospace, monospace` | Google Fonts / system monospace fallback | `.mono` micro-kickers, `⌘K` keycaps, status codes |

> Note: Never use italics (`i, em { font-style: normal }`) for UI emphasis. Keep `font-variant-numeric: tabular-nums` on all counts, dates, relative timestamps, and sequence numbers.

## Type Scale

| Role | Font | Size | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- |
| Hero display | `--head` | `min(225px, min(100vw - 2*var(--edge), var(--page-w)) * .16)` | `500` | `1` | `0.025em` |
| Page headline (`.headline`) | `--head` | `47px` (mobile `36px`) | `400` | `1.2` | `-0.005em` |
| Hero lede (`.intro__line`) | `--sans` | `25px` (tablet `22px`, phone `18px`) | `400` | `1.5` | `normal` |
| Brand wordmark (`.mast__brand`) | `--head` | `31px` (mobile `27px`) | `400` | `1` | `normal` |
| Card title (`.craft__t`, `.wcard__t`) | `--sans` | `20px` to `24px` | `500` | `1.2` | `-0.005em` |
| Body copy (`body`) | `--sans` | `14px` (long prose `16px`–`18px`) | `400` | `1.65` | `normal` |
| Nav / Pill / Button | `--sans` | `13px`–`14px` | `500`–`600` | `1` | `normal` |
| Kicker (`.kicker`) | `--sans` | `13px` | `400` | `15px` | `1.12px` (`uppercase`) |
| Mono label (`.mono`) | `--mono` | `11px` | `500` | `1.2` | `0.04em` (`uppercase`) |
| Micro tag (`.ai-tag`) | `--sans` | `9px` | `600` | `1.4` | `0.6px` (`uppercase`) |
