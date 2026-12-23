# Components

All portfolio and `/applications` UI elements follow the flat hairline aesthetic. Never add drop shadows to resting cards, chips, or table rows.

## Portfolio Website Components (`design-system/components/`)

Each website component below includes its **Context (`<slug>.md`)**, **Coded Component (`<slug>.html`)**, and **Agent Contract (`<slug>.contract.json`)**.

| # | Component | Category | Primary Sources | Folder |
| --- | --- | --- | --- | --- |
| 01 | Masthead & Pill Navigation | Navigation | `base.css`, `base.js` | [masthead](components/masthead/masthead.md) |
| 02 | Hero Title Swap & Pixel Pets | Hero & Signature | `home.css`, `home.js` | [hero-title-pets](components/hero-title-pets/hero-title-pets.md) |
| 03 | Craft Matrix Card | Feature Grid | `home.css`, `home.js` | [craft-card](components/craft-card/craft-card.md) |
| 04 | Featured Work Row | Case Showcase | `home.css`, `base.js` | [featured-work-row](components/featured-work-row/featured-work-row.md) |
| 05 | Fun Projects Carousel & Work Card | Gallery & Media | `home.css`, `work.css`, `base.js` | [fun-carousel](components/fun-carousel/fun-carousel.md) |
| 06 | Skills & Employer Ticker Marquee | Continuous Motion | `home.css`, `base.css` | [ticker-marquee](components/ticker-marquee/ticker-marquee.md) |
| 07 | Liquid Fill CTA, Buttons & Chips | Actions & Metadata | `base.css`, `home.css`, `cs.css` | [liquid-cta](components/liquid-cta/liquid-cta.md) |
| 08 | Case Study Hero & Fact Table | Editorial Header | `cs.css` | [case-hero-facts](components/case-hero-facts/case-hero-facts.md) |
| 09 | Case Study Sidebar, Readout & Hover Tag | Navigation & Telemetry | `cs.css`, `base.css`, `base.js`, `cs.js` | [case-sidebar-readout](components/case-sidebar-readout/case-sidebar-readout.md) |
| 10 | TLDR Carousel & NDA Output Lock | Editorial Summary | `cs.css`, `cs.js`, `themes-demo.js` | [tldr-artifact-carousel](components/tldr-artifact-carousel/tldr-artifact-carousel.md) |
| 11 | Data Diagrams, Viz & Compare Slider | Visualization | `cs.css`, `cs-viz.css`, `cs.js` | [data-diagrams](components/data-diagrams/data-diagrams.md) |
| 12 | Interactive UI Artifact Sandbox | Embedded Demo Engine | `ui-art.css`, `ui-art.js` | [ui-artifact-sandbox](components/ui-artifact-sandbox/ui-artifact-sandbox.md) |
| 13 | NDA Blurred Gate & Flip Reveal | Access Control | `nda.css`, `nda.js` | [nda-gate](components/nda-gate/nda-gate.md) |
| 14 | Story Polaroid Collage & Dark Stack | Narrative Layout | `story.css`, `story.js` | [story-polaroid-stack](components/story-polaroid-stack/story-polaroid-stack.md) |
| 15 | 12-Bit Comic Strip Player | Interactive Media | `strip.css`, `strip.js` | [comic-strip](components/comic-strip/comic-strip.md) |
| 16 | Reach Band, Colophon & Resume Grid | Footer & CV | `home.css`, `resume.css` | [reach-colophon](components/reach-colophon/reach-colophon.md) |

## Personal Mini-Apps Primitives (`link-service/apps-shell.css`)

Built directly on the same tokens, hairlines, and liquid transitions:
- **Password Gate (`.pg-gate`):** `min(380px, 100%)` centered gate with pill password input and `--forest-fill` submit CTA.
- **Sticky Search & Quick-Save Bar (`.quick`, `.search`):** Pill inputs (`16px` mobile font lock) with `⌘K` shortcut and inline `.quick-hint` save/duplicate feedback (never blocking modals).
- **Segmented Toggle (`.seg` + `.seg__thumb`):** Grid/List and Assets/Folders/Gaps view switchers.
- **Hairline Link Cards & List Rows (`.lgrid`, `.llist`):** `0px` radius `1px solid var(--line)` matrix, `16:10` uncropped fallback thumbs, inline click-to-edit notes, persistent `.tpick` tag picker.
- **Slide-Over Drawer & Toasts (`.drawer`, `.toasts`):** `min(540px, 100%)` side panel (desktop) collapsing into an `18px` top-radius mobile bottom sheet + bottom-centered `.toasts` pill with Undo.
