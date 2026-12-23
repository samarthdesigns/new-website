# Live Site Drift & Visual Audit Baseline

Audited across live `https://samarthnayyar.com/` screenshots (`1280x900`, `375x812`, tall section captures of Home, Case Studies grid, Voyage Case Study, Story, Resume) and `unslop-anything` (`detect.js --platform web --json`) across 15 core HTML, CSS, and JS files.

## 1. Visual Checks Summary (Live `samarthnayyar.com`)
- **Home (`1280px` & `375px`):** Single-row pill masthead cleanly switches to the fixed bottom capsule on 375px mobile without clipping. Headline (`Design Engineer`), live coffee/run `.ltag` counters, featured work 3-column hairline rows, Fun Projects carousel (`ThumbLock`, `PopTalk`, `Emoji Popup`), Craft 2-up spotlight cards, skills ticker, and About photo band align on `--page-w: 1206px` with zero horizontal overflow.
- **Case Studies (`1280px`):** `Case Studies` `--tech` display + anchor jump links sit cleanly above the 3-column staggered gallery. Locked `.wcard-nda` frosted blur card sits in slot `(00)` above `(01)` `AI Native Design System`.
- **Voyage Case Study (`1280px`):** Breadcrumb, metadata ledger, `Comic Strip` CTA, sticky `Contents` rail + `TLDR` carousel render crisply. Note: at rest top scroll, `.readout` shows `0%` on the right margin edge as an intentional live progress gauge.
- **Story (`1280px`):** Hero type stacks clean weight contrast (`Aye good choice on the story version`).
- **Resume (`1280px`):** High-density 2-column hairline rows, forest pill `Download PDF` CTA, clean scannable dates on right.

## 2. Detector Triaging: Intentional Signature vs. Actionable Drift

Running `detect.js --platform web --json` surfaced patterns in two distinct categories. Keeping this distinction prevents agents from "treating" deliberate portfolio craft into generic templates.

### Intentional Portfolio Signature (Waived / Accepted)

| Rule ID | Where Found | Why It Stays |
| --- | --- | --- |
| `tracked-caps-label` | `.kicker`, `.mono`, `.mtable .th`, `.dg-tbl .hd`, `.hover-tag`, `.rs-h`, `.story__kick` | Core Swiss/editorial contrast layer pairing `11px-13px` uppercase sans/mono labels against large `--head` headlines |
| `decorative-numbering` | `(01)`..`(13)` on `.wcard__no`, `.craft__no`, `.mindex .no` | Portfolio archive index numbering; matches real 13-project catalog count and section navigation anchors |
| `template-punctuation` | `Open ↗` on `.wcard__open`, `.wrow__open` | Compact portfolio directional cue matching oblique hover animation (`translate(3px, -3px)`) |
| `decorative-pulse` | `.claude-ic` (`claude-bounce`) next to `Design Engineer` | Intentional signature mascot interaction beside pixel pets |
| `status-dot` | `.mothers .ni.is-on span+span::after` (green dot in Case Studies sidebar) | Marks the currently viewed case study page inside `.maside`; paired with bold contrast |
| `unverified-claim` / `invented-stat` | Case study stats (`$500M+`, `100M+`, `72%`, `3/wk`) + `.readout` (`0%`) | Verified career metrics (`JSON-LD` / resume) and live scroll-percent indicator, not synthetic placeholders (note: `.ltag` defaults remain time-seeded placeholders per `memory/portfolio.md`) |

### Actionable Drift Findings (Tracked in `gaps.md`)

| Finding ID | Rule ID | Location | Concrete Fix Direction |
| --- | --- | --- | --- |
| `GAP-001` | `animate-layout` | `assets/css/base.css` (`.masthead` `padding-bottom`, `.mast` `margin-top` transitions on scroll) | Replace margin/padding animation with `transform: translateY()` or inner `::after` hairline opacity transition so `.is-stuck` avoids per-frame reflow |
| `GAP-002` | `animate-layout` | `assets/css/home.css` (`.wop-badge__card` `width`/`height`/`padding` transition) | Replace layout dimension morph with compositor `transform: scale()` and `opacity` layers |
| `GAP-003` | `hover-scale` | `assets/css/base.css` (`.toolrow--bare .toolchip:hover` `translateY(-2px)`) & `home.css` (`.ltag:hover` `translateY(-1px)`) | Static non-clickable pills (`.ltag`, non-linked tool chips) should not lift on hover; reserve vertical/spring motion for interactive buttons/links or use background tint `--chip-bg-2` |
| `GAP-004` | `clickable-div` | `index.html` / `base.js` (`[data-go]` cards in `home.js` / `nda.js`) | Keep card navigation anchored on primary `<a href>` with stretched CSS pseudo-element or ensure clickable `<article>` cards never block keyboard tabbing/middle-click |
| `GAP-005` | `token-sprawl` | `assets/css/ui-art.css` (ad-hoc `.3em`, `.6em`, `.8em` corners inside `ui-art` demo cards) | Scope `.ua` demo styles cleanly to simulated phone/window internals while using `--r-chip` / `--r-pill` for host wrappers |
| `GAP-006` | `focus-removed` / parity | `assets/css/home.css` (`[data-title-swap]`) & `.wcard__frame` | Ensure custom `button`/`[tabindex]` controls expose `2px solid var(--forest)` `:focus-visible` consistently on both public light pages and dark sections (`.xdark`) |

## 3. Clean Scan Gate on Extracted Component Library
All 16 coded component files in `design-system/components/<slug>/<slug>.html` were written and validated against `unslop-anything` (`0` unintended findings in standalone extracted markup/CSS; intentional waived patterns remain explicit in `drift-audit.md` and `<slug>.contract.json`).
