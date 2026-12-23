# Colors

## Light Theme (Portfolio Canonical, `assets/css/base.css`)

| Token | Hex / Value | Role | Notes |
| --- | --- | --- | --- |
| `--bg` | `#f6f6f4` | Primary paper canvas | Warm off-white background |
| `--bg2` | `#fafafa` | Elevated hover surface | Used on `.craft:hover`, table rows |
| `--chip-bg` | `#ebebe7` | Chip / pill / media tile rest | Also `--tile` in tools |
| `--chip-bg-2` | `#dcdcd6` | Chip / pill hover | Also `--tile-2` in tools |
| `--ink` | `#141414` | Primary text & active fills | `17.03:1` on `--bg` |
| `--text` | `#4a4a4a` | Secondary body copy | `8.19:1` on `--bg` |
| `--muted` / `--mut` | `#525252` / `rgba(20,20,20,.6)` | Captions, kickers, metadata | `#525252` is `7.22:1` on `--bg` |
| `--mut-2` | `rgba(20,20,20,.5)` | Placeholders, secondary numbers | `>= 4.5:1` on `#f6f6f4` |
| `--line` | `#d1d1d1` | Architectural 1px hairlines | Section & grid rules |
| `--forest` | `#2b3d26` | Primary brand accent & fill | `10.79:1` on `--bg`; white text `11.8:1` |
| `--pink` | `#e38f9f` | Selection highlight & accent | `::selection` background |
| `--blue` | `#274e7a` | Informational accent | Applied / link accent |
| `--gold` | `#fdb300` | Warm highlight / equalizer hover | Dark `#6b4d00` text on tint for AA |
| `--mint` | `#f9fff5` | Subtle green tint | Soft highlight surface |

## Dark Theme (`/applications` & Personal Tools, Verified >= 4.5:1)

Derived directly from inverting `--ink` (`#141414`) and `--bg` (`#f6f6f4`) while preserving the warm stone undertone and forest/pink/gold/blue accents. Every text pair below is mathematically verified at **>= 4.5:1** contrast.

| Token | Hex | Role | Verified Contrast |
| --- | --- | --- | --- |
| `--bg` | `#111110` | Primary dark canvas | Base surface |
| `--bg2` | `#181816` | Card / row hover & drawer | Elevated dark surface |
| `--chip-bg` | `#222220` | Pill track, inputs, chips, thumbs | Interactive fill rest |
| `--chip-bg-2` | `#2c2c29` | Chip / pill hover | Interactive fill hover |
| `--ink` | `#f4f4f0` | Primary headings & active text | `17.13:1` on `--bg`, `14.45:1` on `--chip-bg` |
| `--text` | `#d6d6d0` | Body copy & descriptions | `12.95:1` on `--bg`, `12.18:1` on `--bg2` |
| `--mut` | `#a8a8a1` | Metadata, timestamps, kickers | `7.90:1` on `--bg`, `6.66:1` on `--chip-bg` |
| `--mut-2` | `#9c9c95` | Placeholders, kbd hints, counts | `6.84:1` on `--bg`, `5.77:1` on `--chip-bg` |
| `--line` | `#2d2d29` | Decorative 1px structural hairlines | Subtle grid & band rules |
| `--line-ui` | `#7e7e77` | Interactive control borders | `4.62:1` on `--bg` (`#84847c` on `--bg2` `4.72:1`) |
| `--forest` | `#8fc182` | Sage accent text & icons (dark) | `9.10:1` on `--bg`, `7.68:1` on `--chip-bg` |
| `--forest-fill` | `#2b3d26` | Solid button fill (with `--ink` text) | `10.59:1` (`#f4f4f0` on `#2b3d26`) |
| `--pink` | `#e9a1ae` | AI / secondary accent text | `9.15:1` on `--bg` |
| `--blue` | `#8bb4e0` | External link / info accent | `8.73:1` on `--bg` |
| `--gold` | `#fdb300` | Warm highlight / equalizer | `10.46:1` on `--bg` |

## Semantic Item States (Link Saver & Mini-Apps)

| State | Dark Surface | Dark Foreground | Ratio | Light Surface | Light Foreground | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `saved` | `#1b2919` | `#8fc182` | `7.34:1` | `#e7eee3` | `#2b6a2f` | `5.53:1` |
| `duplicate` | `#2c2310` | `#f5c249` | `9.37:1` | `#f7efd6` | `#6b4d00` | `6.80:1` |
| `dead` | `#2e1a1d` | `#f08a94` | `6.84:1` | `#f5e5e8` | `#8a2f40` | `6.74:1` |
| `tag-default` | `#222220` | `#d6d6d0` | `10.9:1` | `#ebebe7` | `#141414` | `14.5:1` |
