# Design conventions

A guide to the existing UI, not a redesign brief. The components and CSS are the source of truth; do not duplicate their token values here.

## Preserve the existing visual language

The site is designed as a printed design & code notebook ("制作ノート — notes on making"); no travel motifs (no itineraries, maps, routes or "lost" metaphors): black ink on white paper, brush display caps, vertical black kanji banners, table-of-contents leader lines, running heads, handwritten asides. Each section is a chapter. No cookbook metaphors either (no recipes, ingredients, menus, dishes or "served"). The full rationale lives in `.scratch/jpn-redesign/BRIEF.md`.

- Black & white first. Tints (`--color-butter`, `--color-cream`, `--color-paper-warm`) are backgrounds for whole spreads, never text or small chips. `--color-shu` (vermilion) is reserved for the Hanko seal.
- No gradients, glass, drop shadows or rounded cards. Square images; thumbnails are grayscale and return to colour on hover/focus. Photo pages stay in colour.
- Reuse the book primitives in `src/lib/components/diary/` (`KanjiTag`, `SectionTitle`, `RunningHead`, `TocEntry`, `NumberDot`, `HandNote`, `InkRule`, `Hanko`, `InkIllustration`) before creating new variants.
- Restraint with print devices: numbering is content, not decoration. Use numbers only where they mean something (years, dates, counts written as words, the numbered tool keys on About). Running heads carry no page numbers; pagination uses plain 1, 2, 3. No ❶ dots on meta labels, captions, plates or list rows, no 01–NN row numbers.
- One line per row: a list uses either TOC leaders or hairline separators, never both. Never stack two rules close together (running-head rule + section rule + meta box). Meta blocks get at most one hairline.
- Hover never changes layout: thicken lines with `background-size` (underlines drawn as `linear-gradient(currentColor 0 0)`), fixed-height leader boxes or `outline`, never by changing `border-width` or padding.
- `data-theme="dark"` marks an ink page (black paper, white ink), used sparingly (footer, code plates).

## Typography and tokens

- `src/lib/styles/app.css` is the stylesheet entry point and establishes the cascade layer order: `@layer reset, tokens, base, components, layout, utilities, animations`.
- `src/lib/styles/tokens.css` defines CSS custom properties for colors, fluid spacing, breakpoints, typography, radii, shadows, blurs, and transitions. Prefer those tokens over new hard-coded values.
- Font families (self-hosted woff2 from Fontsource in `src/lib/fonts/`, declared in `src/lib/styles/webfonts.css`): Londrina Solid 900 (`--font-display`, always uppercase), Figtree Variable (`--font-body`), Kalam (`--font-hand`), Dela Gothic One (`--font-jp`), JetBrains Mono (`--font-mono`). Legacy names `--font-sans/serif/decorative` are aliases.
- Japanese text: every string comes from `src/lib/data/japanese.ts`. The Dela Gothic One Japanese file is subset to those glyphs (`scripts/subset-jp-font.mjs`); a new string needs a re-run of the subset script. Japanese is decorative: `lang="ja"` + `aria-hidden`, with the English meaning for screen readers.
- Code highlighting uses the monochrome `sumi` Shiki theme in `src/lib/server/shiki-theme.ts`.
- Typography uses fluid sizes. `src/lib/components/text/Headline.svelte` separates semantic heading `tag` from visual `preset` and `family`; preserve correct heading order independently of appearance.

## Layout and components

- `src/lib/styles/layout.css`: responsive 12-column `.fluid-grid`, named grid lines, `.span-*` alignment classes, `.stack-*` / `.stack-space-*` vertical spacing helpers, `.aspect-*` ratios, and `.cq-container` containment helpers. Because `layout` and `utilities` follow `components` in the cascade, parent layout/utility classes override component defaults cleanly.
- Components use Svelte 5 scoped `<style>` blocks wrapped inside `@layer components` (with parent-to-child class overrides placed in `@layer utilities` using scoped `:global(...)` selectors) and data attributes (`data-variant`, `data-size`, `data-theme`, `data-preset`) for variants.
- Dark theme sections set `data-theme="dark"` (styled in `src/lib/styles/base/global.css` and component styles via `:global(:where([data-theme="dark"], [data-theme="dark"] *))`).
- Mobile navigation is a fixed black "obi" bar at the bottom (< 48rem); fixed or sticky elements must respect `var(--obi-offset)`. Every page's `<main>` carries `id="content"` for the skip link.
- `src/lib/utils/classNames.ts`: shared `cx` / `cn` helpers (`clsx`); compose classes without adding Tailwind dependencies.
- `src/lib/components/media/Image.svelte`: shared image handling. Preserve responsive sources, dimensions/aspect ratios, and intentional loading priority.
- Use relative asset paths in CSS; do not use the removed `$lib` alias for fonts or backgrounds.

## UI verification

For visual changes, check narrow and wide viewports plus the affected section's theme. Verify readable text, heading order, image cropping, keyboard focus, and overflow. Preserve reduced-motion support when changing animation; do not make essential content depend on animation completing.

Typechecks and builds do not prove visual correctness. For CSS or layout changes, prefer an independent browser verification pass against `pnpm preview` across narrow and wide viewports plus light/dark routes (`/`, `/work`, `/blog`, `/photos`, `/about`), and state explicitly whenever browser verification was not performed.
