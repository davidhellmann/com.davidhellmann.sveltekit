# Redesign brief — "制作の旅日記 · A Design & Code Travel Diary"

Branch: `jpn`. Orchestrator: the main Claude session. This file is the shared contract for every agent.

## 1. Concept

The whole portfolio is re-imagined as a printed **culinary travel diary** (inspiration: Prestel's _Japan — A Culinary
Travel Diary_ by Clémence Leleu & Anna Shoji, illustrations by Adrien Martin). We borrow its _language_, not its
content: black ink on white paper, brush-lettered caps, vertical black kanji banners, table-of-contents leader lines,
running heads with page numbers, numbered "ingredient" keys, handwritten asides, and a few soft paper tints
(butter yellow, cream) for whole spreads.

**The portfolio is the travel diary; each section is a chapter; each project is a recipe.**

Quality bar: it must feel like a well-designed book that happens to be a website — confident whitespace, strict
grid, typographic hierarchy, very few colours. Not a Japan theme park. No emoji, no clip-art torii gates,
no gradients, no glassmorphism, no drop shadows, no rounded "SaaS cards".

### Book → portfolio mapping

| Book element                                      | Portfolio use                                                                                                                                               |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cover (JAPAN + vertical 料理の旅日記 banner + ink collage) | Home hero: huge brush title, vertical `制作の旅日記` banner, ink/illustrated collage                                                                             |
| "Our itinerary" (butter page, TOC + map)           | Home index: chapters Work / Blog / Photos / About with leader lines + folios (counts), hand-drawn "map of this site"                                          |
| Running heads (`Tokyo · 21`, `料理の旅 · The konbini`) | `RunningHead` at the top of section pages and article spreads                                                                                               |
| Recipe page (Difficulty ●○○, Makes 2, Prep 5 min, ingredients column, preparation steps) | **Work single**: meta row (client, year, role, difficulty), "Ingredients" = stack / services, "Preparation" = process / description, big image left |
| Basic ingredients (numbered keys ❶ + ink drawings of bottles) | **About**: "Basic tools" — numbered tools & skills, optional line drawings                                                               |
| Konbini spread (multi-column text, photo, handwritten quote, big ink illustration) | **Blog article**: book-like measure, handwritten pull quotes, running head, captions                                         |
| Photo plates with numbered captions                | **Photos**: plates on white, numbered captions, generous margins                                                                                            |
| Imprint page (Prestel · Munich · London · New York) | **Footer**: ink-black colophon page (done)                                                                                                                 |

## 2. Foundation (done — do not edit, ask the orchestrator instead)

- Tokens: `src/lib/styles/tokens.css`
  - Ink & paper: `--color-ink`, `--color-ink-soft`, `--color-graphite`, `--color-pencil`, `--color-paper`
  - Tints for whole sections/spreads only: `--color-butter`, `--color-cream`, `--color-paper-warm`, `--color-sand`
    (illustration fill), `--color-wash` (watercolour blue, maps only)
  - `--color-shu` vermilion: **only** the Hanko seal and tiny marks
  - Fonts: `--font-display` (Londrina Solid 900, always UPPERCASE), `--font-body` (Figtree Variable 300–900),
    `--font-hand` (Kalam 400/700), `--font-jp` (Dela Gothic One, **subset**), `--font-mono` (JetBrains Mono)
  - Legacy names (`--font-sans/serif/decorative`, `--color-accent-purple-*`, `--color-neon-*`) are remapped so old
    code stays on-brand. **Do not use legacy names in new code.**
  - Print details: `--rule-hair`, `--rule-thin`, `--rule-thick`, `--leader`, `--measure` (64ch), `--measure-narrow`
  - Fluid type scale `--text-2xs … --text-11xl` unchanged.
- Utilities (`src/lib/styles/layout.css`): `.fluid-grid` + `.span-*`, `.stack-*`, `.sr-only`, `.page-butter`,
  `.page-cream`, `.page-warm`, `.page-ink`, `.display-caps`, `.ink-art` (multiply line art; inverts on dark).
- `data-theme="dark"` = "ink page" (black paper, white ink). Use for one strong inverse section per page at most.
- Header (sticky running-head bar on ≥48rem) + mobile **obi** (fixed black bottom nav), Footer (ink colophon): done.
  Mobile content must leave room for the obi — the footer handles it; fixed/sticky elements you add must respect
  `var(--obi-offset)`.
- Root layout adds a skip link to `#content`: **every page's `<main>` must have `id="content"`**.

### Book primitives — `src/lib/components/diary/`

| Component          | Use                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| `KanjiTag`         | Black vertical (or horizontal) banner with white kanji. `text`, `label` (English, for SR), `size` xs–xl, `tone` |
| `SectionTitle`     | KanjiTag + brush display title (`旅行 OUR ITINERARY`). `title`, `jp`, `kicker`, `tag`, `size` md/lg/xl |
| `RunningHead`      | `section · jp · folio`, `verso` mirrors it. Decorative (aria-hidden).                                   |
| `TocEntry`         | `<li>`: Title ——— folio + description. `href`, `title`, `folio`, `folioLabel`, `description`, `headingTag` |
| `NumberDot`        | ❶ filled ink circle number. `n`, `size`, `tone` ink/paper/outline                                      |
| `Difficulty`       | ●●○ rating with SR label                                                                               |
| `HandNote`         | Kalam handwritten note with optional hand-drawn arrow (`left/right/up/down`)                          |
| `InkRule`          | `hair` / `thin` / `thick` (brushed bar under cover titles)                                             |
| `Hanko`            | vermilion seal stamp (1–4 glyphs)                                                                      |
| `text/Headline`    | now has `family="display" | "body" | "hand"` (default `body`)                                          |

You may add new **route-specific** components in your own folders. If you need a new _generic_ primitive, create it
in `src/lib/components/diary/` with a new file name (never edit existing diary files) and mention it in your report.

### Japanese text — strict rule

All Japanese strings come from `src/lib/data/japanese.ts` (`import { jp } from "#lib/data/japanese.js"`). The
Japanese font is subset to exactly those glyphs. If you need a new string, add it to that file **and** regenerate the
subset:

```sh
SOURCE_FONT=/private/tmp/claude-501/fonts/src/dela-gothic-one-japanese-400-normal.woff2 \
PYFTSUBSET=/private/tmp/claude-501/ftvenv/bin/pyftsubset \
node scripts/subset-jp-font.mjs
```

Use correct, natural Japanese only (one or two words; no machine-translated sentences). Japanese is decoration:
always `lang="ja"` + `aria-hidden="true"`, with the English meaning available to screen readers.

## 3. Visual rules

- **Black & white first.** Text is ink. Tints are page backgrounds for whole spreads (e.g. a butter "itinerary"
  spread, a warm-white recipe page) — never text colour, never small chips.
- **Typography:** Londrina display caps for big titles only (≥ `--text-3xl`), tight leading (0.84–0.9). Figtree for
  everything else: heavy 800 for list titles ("Tokyo" in the TOC), 600 for meta/folios, 400 body. Kalam for asides,
  map labels, pull quotes, captions with personality. Body copy at `--text-base`, max `--measure`.
- **Print grid:** use `.fluid-grid` / `span-*`. Asymmetric two-page "spreads" on wide screens (e.g. 5/7 or 6/6 with a
  gutter rule), single column on mobile. Big margins. Hairline rules (`--rule-hair`) between rows; thick brushed rule
  under major titles.
- **Images:** square corners, no shadows. Work/blog thumbnails: `filter: grayscale(1) contrast(1.05)` and back to
  colour on hover/focus-visible (instant under `prefers-reduced-motion: reduce`). Photo pages keep colour (it is
  photography) but are presented as book plates with numbered captions (`NumberDot`).
- **Numbers:** folios as tabular numerals, zero-padded where it reads as a page number (`07`).
- **Motion:** quiet. Reuse `useWaypoint` (`data-waypoint` / `data-waypoint-target` + animation classes from
  `src/lib/styles/animations.css`) for subtle fade/slide-ins. Everything must render without JS and with
  `prefers-reduced-motion: reduce`. GSAP and LightGallery stay lazily loaded.
- **Illustrations:** inline SVG line art only, drawn like a fine-liner: `stroke: currentColor` (ink), stroke-width
  1.25–2.25, round caps/joins, slightly imperfect paths, optional flat fills in `--color-sand` / `--color-wash` /
  `--color-butter`. Keep them simple and confident (objects, maps, frames, arrows, small scenes) rather than
  attempting detailed portraits. Put them in `src/lib/components/illustrations/` (one component per drawing,
  `aria-hidden` unless meaningful). The orchestrator may later swap in generated ink illustrations.
- **Responsive:** design mobile first; verify mentally at 360px, 768px, 1280px, 1920px. No horizontal scroll. Long
  German/English words in display caps must not overflow (`overflow-wrap: anywhere` on display titles).
- **Accessibility:** semantic headings in order, one `<h1>` per page, visible focus (global ink outline), link text
  meaningful, contrast ≥ 4.5:1 for body text (graphite only for ≥ 14px bold/meta).

## 4. Code rules (from AGENTS.md)

- Svelte 5 runes, TypeScript, scoped `<style>` wrapped in `@layer components { … }`; parent → child overrides in
  `@layer utilities` with `:global(...)`. Props pattern: `compName`, `className`, `data-comp`, `data-*` variants.
- `#lib/*` imports with `.js` extension for TS modules; `import type` for types; relative `url()` in CSS.
- Do not touch GraphQL queries/fragments unless the field already exists in `src/lib/graphql/schema.graphql`; if you
  do, run `./node_modules/.bin/gql.tada generate output && ./node_modules/.bin/gql.tada generate turbo`.
- Keep `src/lib/server/` and `client.server.ts` server-only. Do not read `.env`.
- Delete components that become unused **only inside your ownership area**; list deletions in your report.
- Do not commit, push, or install packages.

## 5. Verification (sandbox notes)

`pnpm` cannot run inside the sandbox (store lock) and `localhost` is not reachable, so no dev-server/browser checks.
Run the gates directly:

```sh
./node_modules/.bin/prettier --write <your files>
./node_modules/.bin/eslint <your files>
./node_modules/.bin/svelte-kit sync && ./node_modules/.bin/svelte-check --tsconfig ./tsconfig.json --threshold error
./node_modules/.bin/vitest run
node scripts/verify-guardrails.mjs
```

Other agents are editing other files at the same time: if `svelte-check` reports errors **outside** your ownership
area, ignore them (mention them in the report). Do not "fix" files you do not own.

## 6. Report format (final message)

1. What you built (files created / changed / deleted).
2. Design decisions worth knowing.
3. Verification run + results.
4. Open points: anything you could not verify, data-shape uncertainty, requests to the orchestrator (token changes,
   new Japanese strings, shared-component changes).
