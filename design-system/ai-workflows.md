# AI-Native Design System Workflows

Adapted directly from the Voyage Level 2 -> Level 3 process in `/case-studies/ai-native-design-system.html` for `samarthnayyar.com` and `/applications`.

## Why Docs Alone Fail
Level 1 documentation websites tell people what rules exist, yet agents and designers still guess sizes, colors, and markup. An AI-native system treats every component as a bounded code artifact with explicit tokens, context, and refusal rules.

## The Five-Step Loop

1. **Intent:** Read the task brief and check `AGENTS.md` + `design-system/README.md` before writing UI code.
2. **Reuse First:** Inspect `design-system/components.md` and `design-system/components/<slug>/<slug>.contract.json`. Reuse existing components and semantic tokens from `tokens.json` whenever an existing pattern covers 80%+ of the need. Never invent raw hex colors or ad-hoc CSS spacing outside `tokens.json`.
3. **Log Gaps Instead of Inventing (`gaps.md`):** If a genuine UX requirement cannot be built from existing components, do not quietly invent a new card variant or chip style. Record the proposal in `design-system/gaps.md` (and in Design System Manager under custom rules `folder="gaps"`) with:
   - What existing components were checked and why they do not cover it
   - The minimum semantic tokens and slots needed
   - Waiting status: `open` until Samarth approves or rejects.
4. **Automated & Visual Checks:** Before any commit ships, every changed surface runs through:
   - `unslop-anything` (`detect.js --platform web --json`) to catch accidental layout animations, hover scaling on static elements, missing focus rings, placeholder content, or hardcoded bloat
   - Unit tests (`node --test` in `link-service`) when mini-app routes or UI templates change
   - Headless/live viewport checks across desktop (`1280px`), mobile (`375px`), light/dark modes, and `prefers-reduced-motion: reduce`
   - Humanizer + `layer-a-clean` Unicode scrub + `.github/seo/build.py` verification.
5. **Grow on Approval:** Only after human approval promotes a gap to `approved`, add the new triple (`<slug>.md`, `<slug>.html`, `<slug>.contract.json`), update `components.md` and `tokens.json`, and sync `/applications/design-system`.

## Component Triple Standard
Every portfolio and mini-app component lives in `design-system/components/<slug>/` with three synchronized files:
1. `<slug>.md` (Context Markdown): purpose, where/how to use it, anatomy, states, accessibility, reduced motion, Do/Don't rules, and every token used.
2. `<slug>.html` (Coded Component): clean, copyable HTML + scoped CSS/JS extracted directly from production stylesheets without side effects or fake placeholder chrome.
3. `<slug>.contract.json` (Machine Contract): JSON schema defining `tokens`, `variants`, `slots`, `required_aria`, `reduced_motion`, and `forbidden_patterns` for Claude Code, Antigravity, Copilot, and BMAD subagents.
