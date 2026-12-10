# Design System (`DESIGN.md`)

A dark, technical design foundation for this Next.js + Tailwind CSS v4 project.

The interface is dark by default. Set `color-scheme: dark` on `html` so form controls, scrollbars, and the canvas match the tokens below. Colors live as semantic tokens in `app/globals.css` and map into Tailwind via `@theme inline`.

---

## 1. Color Palette

| Token | Value | Usage |
| --- | --- | --- |
| `--background` | `#09090b` | Page canvas |
| `--surface` | `#111113` | Cards, callouts, code blocks |
| `--border` | `#27272a` | Dividers, input borders, table borders |
| `--foreground` | `#f4f4f5` | Primary text, headings |
| `--muted-foreground` | `#a1a1aa` | Secondary text, captions, metadata |
| `--accent` | `#22d3ee` | Primary actions, active links |
| `--accent-hover` | `#67e8f9` | Hover state for primary actions and links |
| `--accent-foreground` | `#041016` | Text and icons on solid accent fills |
| `--success` | `#4ade80` | Positive status and confirmations |
| `--warning` | `#fbbf24` | Caution states |
| `--destructive` | `#f87171` | Errors and destructive actions |

**Contrast rule:** Body text must meet at least WCAG AA (`4.5:1`); large headings and UI controls at least `3:1`. Place `--accent-foreground` on solid `--accent` fills. Status colors are for text and icons on `--background` or `--surface`, not for large filled areas.

---

## 2. Typography & Fonts

Load fonts with `next/font/google` in `app/layout.tsx` and expose them as CSS variables.

- **Sans (`--font-sans`):** `IBM Plex Sans`, system-ui, sans-serif. UI and body copy.
- **Mono (`--font-mono`):** `IBM Plex Mono`, ui-monospace, monospace. Headings, labels, metadata, code, keyboard shortcuts, and technical values.

IBM Plex is the voice of the system: a grotesque cut for technical documentation, with the mono cut carrying headings and machine-readable details.

### Type Scale

| Role | Tailwind Class | Size / Line Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| Display / Hero | `font-mono text-4xl leading-tight` | `36px / 1.2` | `600` (`font-semibold`) | `-0.03em` (`tracking-tight`) |
| Heading 1 (`h1`) | `font-mono text-3xl leading-tight` | `30px / 1.25` | `600` (`font-semibold`) | `-0.02em` (`tracking-tight`) |
| Heading 2 (`h2`) | `font-mono text-2xl leading-snug` | `24px / 1.3` | `500` (`font-medium`) | `-0.015em` (`tracking-tight`) |
| Heading 3 (`h3`) | `font-mono text-xl leading-snug` | `20px / 1.35` | `500` (`font-medium`) | `0` |
| Heading 4 (`h4`) | `font-mono text-lg leading-normal` | `18px / 1.4` | `500` (`font-medium`) | `0` |
| Label / Meta | `font-mono text-xs uppercase leading-normal` | `12px / 1.5` | `500` (`font-medium`) | `0.08em` (`tracking-widest`) |
| Body | `font-sans text-base leading-relaxed` | `16px / 1.625` | `400` (`font-normal`) | `0` |
| Small / Caption | `font-sans text-sm leading-normal` | `14px / 1.5` | `400` (`font-normal`) | `0` |
| Code (inline) | `font-mono text-[0.875em]` | `0.875em` | `400` | `0` |

---

## 3. Spacing & Margin Rules

Use Tailwind's `4px` (`0.25rem`) base spacing scale consistently. Avoid arbitrary pixel values unless strictly necessary.

### Layout & Containers

- **Page max-width:** `max-w-5xl mx-auto` (`1024px`) for general pages.
- **Reading max-width:** `max-w-[65ch]` for long-form content and rich text.
- **Page horizontal padding:** `px-4 sm:px-6 lg:px-8`.
- **Page vertical padding:** `py-10 sm:py-16`.

### Rhythm & Margins

- **Prefer `gap-*` over child margins** inside flex and grid containers (`gap-2`, `gap-4`, `gap-6`, `gap-8`).
- **Section spacing:** `space-y-12` (`48px`) or `my-12` between major page sections.
- **Card / surface padding:** `p-4` (`16px`) for compact cards, `p-6` (`24px`) for standard cards.
- **Element-to-element spacing:**
  - Label to input: `mb-1.5` (`6px`).
  - Heading to immediately following paragraph: `mb-3` (`12px`).
  - Between sibling form fields or list blocks: `space-y-4` (`16px`).
- **Edge hygiene:** Remove leading top margin on the first child (`first:mt-0`) and trailing bottom margin on the last child (`last:mb-0`) inside any bounded container.

---

## 4. Rich Text Rules

Apply these rules whenever rendering rich text (Markdown, MDX, CMS rich text fields, or user-authored articles).

### Container & Measure
- Constrain line length to `max-w-[65ch]` (`55–75` characters per line).
- Use `font-sans text-base leading-7` (`16px` / `1.75` line-height) for comfortable reading.
- Color body copy with `--foreground` on `--background`.

### Headings
- Enforce a single `h1` per page and never skip heading levels (`h1` -> `h2` -> `h3` -> `h4`).
- Render headings in `font-mono`.
- Give headings generous top margin to separate sections and tighter bottom margin to bind them to their content:
  - `h1`: `mt-0 mb-6`
  - `h2`: `mt-10 mb-4`
  - `h3`: `mt-8 mb-3`
  - `h4`: `mt-6 mb-2`
- Add `scroll-mt-20` to anchored headings so in-page links clear sticky headers.

### Paragraphs & Inline Formatting
- Paragraphs use `my-4` (`16px` vertical spacing) with `first:mt-0 last:mb-0`.
- **Bold (`strong`):** `font-semibold text-foreground`.
- **Italic (`em`):** `italic`.
- **Links (`a`):** `text-accent underline decoration-accent/40 underline-offset-4 hover:text-accent-hover hover:decoration-accent-hover transition-colors`. Always preserve a visible focus ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`).

### Lists (`ul`, `ol`)
- Vertical margin: `my-4`; left padding: `pl-6`.
- Unordered lists use `list-disc`; ordered lists use `list-decimal`.
- List items use `my-1.5` (`6px`) vertical spacing and `pl-1`.
- Nested lists use `my-2` and inherit indentation cleanly without extra top/bottom bloat.

### Blockquotes
- `my-6 border-l-2 border-accent pl-4 text-muted-foreground`.
- Remove extra top/bottom margin on inner paragraphs (`first:mt-0 last:mb-0`).

### Code (Inline & Blocks)
- **Inline `code`:** `font-mono text-[0.875em] rounded bg-surface px-1.5 py-0.5 border border-border text-accent`.
- **Code blocks (`pre`):** `my-6 overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-sm leading-6`. Reset inline `code` borders, color, and backgrounds inside `pre`.

### Media, Tables & Dividers
- **Images / Figures:** `my-6 rounded-lg border border-border`; pair with `<figcaption className="mt-2 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">`.
- **Horizontal rule (`hr`):** `my-8 border-t border-border`.
- **Tables:** Wrap in an `overflow-x-auto my-6` container. Use `w-full border-collapse text-sm`, `border-b border-border` on rows, `text-left font-mono font-medium py-2 px-3` on `th`, and `py-2 px-3` on `td`.
