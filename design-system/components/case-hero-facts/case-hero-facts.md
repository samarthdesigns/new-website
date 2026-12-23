# Case Study Hero & Fact Table

Editorial header (`.chero`) paired with dual ruled `.mtable` fact tables displaying timeline, role, tools, and outcome metrics in `Geist Mono`.

## Purpose & Usage
- **What it is:** Top header and key-value fact strip at the opening of all 13 case studies (`case-studies/*.html`).
- **When to use:** Any long-form project case study page before the `#tldr` summary carousel and sticky contents layout.
- **How it works:** Top breadcrumb (`.crumb`) shows `<- Case Studies` and ordinal `(01 / 13)`. Headline `.chero__t` scales smoothly with `clamp(58px, 8.4vw, 108px)`. Right-aligned `.logo-sq` houses the organization emblem (`86px x 86px`, `14px` radius). Immediately below sits `.mfacts`, separating descriptive metadata (`.mtable`) from metric tallies (`.mtable.stats` in `29px` `--tech`).

## Anatomy & States
1. **Breadcrumb Kicker (`.crumb`):** `13px` uppercase label with back link and ordinal total.
2. **Hero Title & Lede (`.chero__t`, `.chero__lede`):** `Bricolage Grotesque` headline (`22ch` max measure) paired with `29px` (`22px` mobile) lede and `.logo-sq`.
3. **Chips & Comic Prompt (`.chips`, `.comic`):** Discipline tags plus optional right-aligned ruled comic strip button (`Short on time? See it as a comic strip.`).
4. **Fact Tables (`.mfacts__grid`):** Auto-fit two-column tables (`minmax(288px, 1fr)`) with `1px solid var(--line)` top/bottom hairlines.

## Accessibility & Reduced Motion
- `<header class="chero">` anchors `<h1>` at the top of page landmark hierarchy.
- Table cells use semantic grid pairs; `sr-only` labels remain unnecessary when column headers (`Timeline`, `Role`, `Tools`) are explicit.

## Do / Don't
- **Do** highlight top quantitative results inside `.mtable.stats` using `--tech`.
- **Don't** replace `.mtable` hairline borders with boxed background cards.

## Tokens Used
| Token | Role | Value |
| --- | --- | --- |
| `--head` | Hero case title & fallback `.logo-sq.empty` | `Bricolage Grotesque` |
| `--tech` | Metric outcome cells (`.mtable.stats .td`) | `Geist Mono` |
| `--sans` | Breadcrumb, lede, and attribute values | `Manrope` |
| `--chip-bg` | Client `.logo-sq` square fill & chips | `#ebebe7` |
| `--line` | Fact row `1px` dividers & intro bottom rule | `#d1d1d1` |
| `--ink` / `--mut` | Value ink vs uppercase `.th` label | `#141414` / `rgba(20,20,20,0.6)` |
