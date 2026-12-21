# DESIGN_SYSTEM.md

Active design system reference for **CurriculumPort** (`ciaodar.github.io`). Full spec lives in [`design-system/MASTER.md`](./design-system/MASTER.md).

## Core Tokens
- **Direction**: Technical-editorial monochrome (zinc surfaces + single blue accent `#2563EB` light / `#60A5FA` dark, sharp `2px` radii, `1px` hairline borders, flat structure).
- **Theme Mode (Zero-JS)**: Automatic OS preference via `@media (prefers-color-scheme: dark)` and CSS variables in `src/styles/global.css`. `/cv` and `/tr/cv` print strictly pure black-on-white A4 regardless of OS theme.
- **Languages & Routes**: Astro 7 built-in i18n — English default (`/`), Turkish (`/tr/...`).
- **Typography**: `IBM Plex Sans` (UI, headings, prose) + `JetBrains Mono` (dates, metrics, tags, code) with full Turkish `latin-ext` glyph coverage. Measure `65ch`, `tabular-nums`.
- **Motion**: Emil Kowalski CSS-first micro-interactions (`130ms–200ms`, `cubic-bezier(0.23, 1, 0.32, 1)`, `active:scale-[0.98]`, visible `:focus-visible`, `prefers-reduced-motion`).
- **Palette (Light / Dark)**:
  - bg: `#FAFAFA` / `#09090B` · surface: `#FFFFFF` / `#111113` · surface-muted: `#F1F3F5` / `#18181B`
  - ink: `#09090B` / `#FAFAFA` · ink-secondary: `#3F3F46` / `#D4D4D8` · ink-muted: `#475569` / `#A1A1AA`
  - border: `#E4E4E7` / `#27272A` · primary: `#18181B` / `#FAFAFA` · accent: `#2563EB` / `#60A5FA`
