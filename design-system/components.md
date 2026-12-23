# Components

All components follow the flat hairline aesthetic. Never add drop shadows to resting cards, chips, or table rows.

## 1. Masthead & Pill Navigation (`.masthead`, `.mast`)
- 3-column grid: brand wordmark left (`--head`, `31px`), centered `.mast__tabs` pill track (`background: var(--chip-bg)`, `padding: 3.6px`, `border-radius: 899px`), action pill right (music toggle on public site; theme/lock/sign-out controls on `/applications`).
- Active tab sits on a crisp pill (`#fff` on light, `--ink` or `--bg2` with `1px` border on dark).
- On scroll (`scrollY > 8`), `.masthead.is-stuck` tightens top margin (`29px -> 11px`) and reveals a `1px solid var(--line)` bottom rule with `backdrop-filter: blur(9px)`.
- On mobile (`<= 900px`), `.mast__tabs` floats at the bottom centered above safe-area inset.

## 2. Password Gate
- Centered minimal editorial gate (`width: min(380px, 100% - 2*var(--edge))`), `--mono` kicker above `--head` display title (`40px`–`47px`), one-line context copy.
- Single pill or hairline password input (`height: 46px`), solid `--forest` / `--forest-fill` submit button (`height: 46px`), inline `role="alert"` error line below (never an alert box).

## 3. Sticky App Toolbar (`.bar`)
- Full-bleed `.ruled` band with `backdrop-filter: blur(11px)`.
- **Search bar (`.search`):** Always visible, `height: 43px`, `border-radius: 899px`, `background: var(--chip-bg)`, left search icon, right `⌘K` / `/` keycap (`--mono`, `border: 1px solid var(--line-ui)`). Focus applies `1px` solid `--ink` ring.
- **Quick-Save URL bar (Link Saver):** Single-line pill/hairline input (`Paste URL to save to Inbox...`) with `Save` CTA. No folder picker required at save time.
- **Inline Status & Duplicate Hint:** Rendered directly beneath the quick-save bar (never a modal):
  - Saved: `"Saved to Inbox · just now"`
  - Duplicate: `"Already saved in <Folder> · Saved 2 min ago"` with `"Jump to link"` / `"Edit note"` inline actions.

## 4. Segmented Control (`.seg` + `.seg__thumb`)
- Mirrors `.mast__tabs` track with a sliding `.seg__thumb` (`transition: transform .6s var(--glide), width .6s var(--glide)`).
- Used for **Grid / List** view toggle in `/applications/links` and `/tracker`.

## 5. Hairline Grid Cards (`.crafts__grid`, `.cards`, Link Cards)
- Built on `1px solid var(--line)` cell grids (`background: transparent` at rest, `var(--bg2)` hover wash via `::before`).
- Link Saver Grid card anatomy:
  1. **Thumbnail frame:** `aspect-ratio: 16/9` (`background: var(--chip-bg)`, `overflow: hidden`, clean monogram + domain fallback if no `og:image`). Never stretch or crop awkwardly; show domain favicon + hostname.
  2. **Header:** Card title (`18px`–`20px`, weight `500`, animated underline on hover) + external open arrow (`↗`).
  3. **One-line note:** Single clamped line (`-webkit-line-clamp: 1`) with inline click-to-edit.
  4. **Tags:** `.chips` row (`height: 26px`–`29px`, `border-radius: 9px`, `background: var(--chip-bg)`).
  5. **Footer / Status:** Folder badge + relative timestamp (`"Saved 2 min ago"`) + distinct visual state pill (`saved`, `duplicate`, `dead`).

## 6. List View Rows
- Hairline bottom border per row (`1px solid var(--line)`), `var(--bg2)` hover background.
- Compact single-row layout: small thumbnail/favicon + title + domain + one-line note + folder/tag chips + state pill + `"Saved 2 min ago"`.

## 7. Shallow Folders Rail (`<= 2` Levels) & Drag-and-Drop
- Vertical list of collections: `All Links`, `Inbox` (default), `Dead Links`, then user folders (Level 1 root, Level 2 indented child; Level 3 disabled).
- Dropping a dragged card or row onto a folder highlights its hairline border (`1px solid var(--forest)`) and moves it optimistically with an inline `"Moved to <Folder> · Undo"` toast.

## 8. Slide-Over Drawer (`.drawer` + `.scrim`)
- Right-aligned panel (`width: min(640px, 100%)`, `transform: translateX(100%) -> 0` over `0.8s var(--expo)`).
- `<dl>` two-column hairline key/value metadata grid (`border-top: 1px solid var(--ink)`), inline note/tag/folder editor, page content snippet preview, and link health re-check trigger.

## 9. Toasts (`.toasts`)
- Bottom-centered pill (`border-radius: 899px`, `background: var(--ink)` on light, `--chip-bg` with `--line-ui` border on dark) with optional inline `Undo` button.
