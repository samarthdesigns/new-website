# Portfolio Website Guide (`samarthnayyar.com`)

Portable instructions for any AI tool or editor working in `samarthdesigns/new-website`.

## Owner & Voice
- **Owner:** Samarth Nayyar — Product Designer & Design Engineer in San Francisco (7+ years).
- **Communication:** Be direct, concise, and technical. Ship working code and verify changes live in a browser before reporting success.
- **Public contact email:** `contact@samarthnayyar.com`.
- **Title rule:** Show both `Product Designer` and `Design Engineer` everywhere (including SEO), except inside individual case-study role rows.

## Design System Rules
- **Canonical Design System:** See [design-system/README.md](design-system/README.md) (`thoughts.md`, `colors.md`, `fonts.md`, `elements.md`, `components.md`) for all light/dark tokens, typography, hairlines, components, and motion rules.
- **Flat aesthetic:** No drop shadows or elevation on chips or cards. Use `1px solid var(--line)` hairline borders, `background: transparent` at rest, and `var(--bg2)` on hover. Reuse existing classes (`.chip`, `.wcard`, `.craft`, `.btn`, `.cta`, `.links`).
- **Fit to content:** Never crop UI mockups or showcase content; size containers to fit cleanly.
- **Palette (`assets/css/base.css`):**
  - `--bg: #f6f6f4`, `--bg2: #fafafa`, `--chip-bg: #ebebe7`, `--ink: #141414`, `--text: #4a4a4a`, `--line: #d1d1d1`
  - `--forest: #2b3d26`, `--gold: #fdb300`, `--pink: #e38f9f`, `--blue: #274e7a`
- **Fonts:** `Manrope` (`--sans`), `Bricolage Grotesque` 500 (`--head`, all headings and the landing title), `Geist Mono` (`--tech`, numbers, marquees and display text), `JetBrains Mono` (`--mono`).
- **Easing:** `--glide: cubic-bezier(.22,1,.36,1)`. Support `prefers-reduced-motion: reduce`.
- **AI attribution:** Keep AI-assisted work clearly tagged (`.ai-tag` = `AI-assisted`) as part of the narrative.
- **Case studies:** Open with a 4-question first-person TLDR carousel (`What problem did I solve?`, `What was my role?`, `What decisions did I make?`, `What was the outcome?`) and bold subheadings above sections.

## Writing Rules (Humanizer)
- First-person, human, concise prose. No corporate hype ("delighted", "thrilled", "humbled", "pivotal", "testament", "robust", "showcase", "delve", "underscore").
- No `Not X, but Y` contrasts, no em dashes (`—`) or en dashes (`–`), no forced triads, no dramatic one-line closers, no bold labels with colons on lists, no emoji bullets.

## CMS & Deploy Pipeline
- **Browser CMS (Pages CMS):** `content/home.json` and `content/resume.json` are configured in `.pages.yml`. Editing them in Pages CMS (or directly in git) triggers `.github/workflows/layer-a-clean.yml`.
- **Build order in CI:**
  1. `bash .github/layer-a/clean-site.sh` (strips invisible Unicode)
  2. `python3 .github/cms/build.py` (syncs `content/*.json` into `index.html` and `resume.html`)
  3. `python3 .github/seo/build.py` (updates JSON-LD `Person`, `dateModified`, `sitemap.xml`, `llms-full.txt`)
  4. Commits generated updates, triggers GitHub Pages rebuild, and notifies Bing/IndexNow.
- **Code comments:** Describe what the code does. Never name or link outside sites, designers or inspiration in code, comments or commit messages. The one exception is the visible credit line at the end of the landing page (`.colophon__credit`), which stays.
- **Cache busting:** Bump `?v=N` on edited CSS/JS files in HTML pages.
