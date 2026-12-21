# CurriculumPort — Design System Master Specification

> Generated and curated using **UI/UX Pro Max** (`search.py`) plus **Impeccable** and **Emil Kowalski** design engineering principles.
> Mode: **Read / Editorial Utility** — high typographic clarity, crisp monochrome structure, restrained accent color, zero AI clichés.

## 1. Aesthetic Direction & Anti-Slop Principles

- **Personality**: Technical editorial precision. Ink-on-paper readability on screen; pure ATS-grade monochrome document in print.
- **What we do**: Crisp hairline borders (`1px`), sharp-to-minimal radii (`0px`–`4px`), tabular numbers for dates/metrics, strong typographic hierarchy, generous whitespace.
- **What we strictly avoid**:
  - Purple/indigo/neon AI gradients or glowing dark-mode hero blobs
  - Glassmorphism, fake floating mockup cards, heavy drop shadows
  - Decorative pulsing status dots, emoji icons, star-rating/progress-bar skills on `/cv`
  - Stock marketing copy ("digital transformation", "passionate developer")
  - Generic 3-column icon-card grids on the landing page

## 2. Color Palette

High-contrast light-first monochrome system with a single disciplined technical accent (`#2563EB`). All foreground/background pairs exceed WCAG AA (most exceed AAA).

| Token | CSS Variable | Hex | Role | Contrast Notes |
| :--- | :--- | :--- | :--- | :--- |
| Background | `--color-bg` | `#FAFAFA` | Page canvas (warm off-white paper) | Base surface |
| Surface | `--color-surface` | `#FFFFFF` | Elevated sheet (e.g. `/cv` web preview, code blocks) | Crisp separation vs `#FAFAFA` |
| Surface Muted | `--color-surface-muted` | `#F1F3F5` | Subtle tags, code inline bg, hover tint | Restrained neutral |
| Foreground | `--color-ink` | `#09090B` | Primary headings & body text | > 18:1 on `#FAFAFA` |
| Secondary | `--color-ink-secondary` | `#3F3F46` | Supporting prose, descriptions | > 9.5:1 on `#FAFAFA` |
| Muted | `--color-ink-muted` | `#475569` | Dates, metadata, labels | > 7:1 on `#FAFAFA` (WCAG AAA) |
| Border | `--color-border` | `#E4E4E7` | Hairline dividers, structural rules | Quiet structure |
| Border Strong | `--color-border-strong` | `#18181B` | Active rules, brutalist accents, print HR | High precision |
| Primary | `--color-primary` | `#18181B` | Primary buttons, active markers | > 16:1 with `#FFFFFF` |
| Accent | `--color-accent` | `#2563EB` | Active links, focus highlights, subtle key markers | > 4.9:1 on `#FAFAFA` |
| Accent Hover | `--color-accent-hover` | `#1D4ED8` | Hover state for accent links | > 6.3:1 on `#FAFAFA` |
| Destructive | `--color-destructive` | `#DC2626` | Error states only | Reserved |

### Dark Mode Tokens (`@media (prefers-color-scheme: dark)`, Zero-JS)
- Background: `#09090B` · Surface: `#111113` · Surface Muted: `#18181B`
- Foreground: `#FAFAFA` · Secondary: `#D4D4D8` · Muted: `#A1A1AA`
- Border: `#27272A` · Border Strong: `#F4F4F5`
- Primary: `#FAFAFA` (on-primary `#09090B`) · Accent: `#60A5FA` (hover `#93C5FD`)

### Print Tokens (`/cv` & `/tr/cv` under `@media print`)
- Background: `#FFFFFF`
- Text & Headings: `#000000`
- Secondary Meta: `#27272A`
- Dividers: `#18181B` (`0.75pt solid`)
- Links: `#000000` (no blue print ink required; underlined only when useful)

## 3. Typography System

Full Turkish (`latin-ext`: `ğ, ü, ş, ı, ö, ç, İ, Ğ, Ü, Ş, Ö, Ç`) support required.

| Role | Family | Fallback | Weights |
| :--- | :--- | :--- | :--- |
| Sans (UI & Body) | `IBM Plex Sans` | `ui-sans-serif, system-ui, -apple-system, sans-serif` | `400, 500, 600, 700` |
| Display / Headings | `IBM Plex Sans` | `ui-sans-serif, system-ui, sans-serif` | `600, 700` (tight tracking) |
| Mono (Code, Dates, Tech Stack, Labels) | `JetBrains Mono` | `ui-monospace, SFMono-Regular, Menlo, monospace` | `400, 500` |

### Type Scale
| Element | Size | Line Height | Tracking | Weight |
| :--- | :--- | :--- | :--- | :--- |
| Hero `h1` | `clamp(2rem, 4.5vw, 3.25rem)` | `1.08` | `-0.03em` | `700` |
| Page `h1` | `clamp(1.75rem, 3vw, 2.25rem)` | `1.15` | `-0.025em` | `700` |
| Section `h2` | `1.25rem` (`20px`) | `1.3` | `-0.015em` | `600` |
| Item `h3` | `1.0625rem` (`17px`) | `1.35` | `-0.01em` | `600` |
| Body | `1rem` (`16px`) | `1.65` | `0` | `400` |
| Blog Prose | `1.0625rem` (`17px`) | `1.75` | `0` | `400` |
| Meta / Mono | `0.8125rem` (`13px`) | `1.4` | `0.01em` | `400` / `500` |
| Micro Label | `0.75rem` (`12px`) | `1.3` | `0.06em` | `500` uppercase |

### Reading Measure & Numeric Rules
- Blog prose max width: **`65ch`**
- Hero description max width: **`58ch`**
- Always apply `font-variant-numeric: tabular-nums` to dates, indices, years, and metrics.

## 4. Spacing, Grid & Layout Containers

Base unit: **`4px` / `8px` rhythm**. Mobile-first breakpoints: `375px` (base), `640px` (`sm`), `768px` (`md`), `1024px` (`lg`), `1280px` (`xl`).

- **Portfolio / Index / Projects / Blog container**: `max-w-4xl mx-auto px-5 sm:px-8`
- **Blog Reading container**: `max-w-3xl mx-auto px-5 sm:px-8` (prose capped at `65ch`)
- **ATS `/cv` sheet container**:
  - Web: `max-w-[780px] mx-auto px-6 sm:px-10 py-10 bg-surface border border-border`
  - Print (`A4`): `width: 100%; max-width: none; padding: 0; border: 0; background: #fff;`
- **Vertical section rhythm**:
  - Major homepage sections: `py-12 md:py-16` with `border-t border-border`
  - List rows: `py-5 border-b border-border` (editorial rows, not boxy cards)
  - CV section gaps: `mt-6` (`print:mt-4`)

## 5. Radii, Borders & Elevation

- **Corner radius**: `2px` (`--radius-xs`) on tags/inputs/buttons, `0px` on editorial rows & dividers, `0px` on print sheet.
- **Elevation**: Flat structural design. Separation comes from hairline borders (`1px solid var(--color-border)`) and contrast between `#FAFAFA` canvas and `#FFFFFF` sheet — never heavy blurred shadows.

## 6. Micro-Interaction Tokens (Emil Kowalski Rules)

- `--ease-out-quint`: `cubic-bezier(0.23, 1, 0.32, 1)`
- `--ease-in-exit`: `cubic-bezier(0.4, 0, 1, 1)`
- `--duration-fast`: `130ms` (press, hover tint, focus)
- `--duration-base`: `200ms` (underline/state shift)
- Buttons: `active:scale-[0.98] transition-[background-color,border-color,transform] duration-150`
- Links: `underline underline-offset-4 decoration-border hover:decoration-accent`
- Focus ring: `2px solid var(--color-accent)` with `outline-offset: 2px` on `:focus-visible`
- Reduced motion: all animations/transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`

## 7. ATS Print Rules (`/cv`)

- `@page { size: A4; margin: 14mm 16mm; }`
- Strictly single-column flow with semantic HTML: `<header>`, `<h1>`, `<section>`, `<h2>`, `<h3>`, `<ul>`, `<li>`, `<time>`.
- All navigation, footer, skip-links, and the PDF print utility bar carry `print:hidden`.
- `break-after: avoid` on `h1, h2, h3`; `break-inside: avoid` on experience/project blocks.
- 100% selectable text — no SVG icons substituting labels, no canvas, no image text.
