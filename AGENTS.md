# Agent guidance

## Working loop

1. Share a short plan before non-trivial work.
2. Make focused changes and preserve unrelated working-tree modifications.
3. Verify against deterministic gates: use `pnpm verify:quick` (`lint`, `check`, `test`, static guardrails) during iteration, and `pnpm verify` (adds production `build` and bundle budgets) before finishing any change to code, CSS, assets, routing, or build config.
4. Keep fixes local and report only verified results: what changed, what ran, and what remains unverified. Ask before destructive operations, pushing, or deploying, and never read or expose `.env` contents or secrets.

## Architecture & invariants

- **Stack:** Astro 7 with the Node adapter (every page is rendered on the server), TypeScript, `gql.tada` (Turbo mode), CSS Modules, Shiki, Embla 9 for rows of pictures, PhotoSwipe for the lightbox. No UI framework.
- **Layers:** `src/pages` loads data and hands it to views and components as props. `src/lib/routes` holds loaders that several routes share. Nothing below `src/components` or `src/views` talks to the CMS, with one exception: `Header.astro` loads its counts itself, because it stands on every page and never waits for them. `src/lib/content/blocks.ts` is the only place that reads content blocks, for the page, the Markdown and the RSS feed.
- **Configuration & imports:** `astro.config.mjs` and `vitest.config.ts`. Use `#lib/*` with `.js` extensions for modules in `src/lib`, relative paths for components, and `import type` for types.
- **Browser code:** lives in `src/scripts` and finds its elements by data attributes, never by class. Embla (`belt.ts`) and PhotoSwipe (`lightbox.ts`) load with `import()` when they are needed. Craft access, Shiki and the HTML parser stay on the server.
- **CSS:** tokens in `src/styles/tokens.css`, global styles in cascade layers, components in CSS Modules outside the layers.
- **Not found:** a page returns `new Response(null, { status: 404 })`, Astro then renders `src/pages/404.astro`.
- **Generated artifacts:** Change GraphQL fragments/operations in `src/lib/graphql/{fragments,queries}.ts` and refresh with `pnpm gql:schema` (requires CMS access) and `pnpm gql:turbo`. Pictures of the site itself: change `src/assets/originals` and run `pnpm images`, never edit `src/assets/images` or `src/lib/data/images.json`.
- **Without CMS access:** `pnpm dev:demo` and `pnpm preview:demo` run the site with content read from the public pages. That ends when the old site goes, see [docs/open-points.md](docs/open-points.md).

## Context pointers

Read only when the task enters that branch:

- **UI, layout, or styling changes:** read [DESIGN.md](DESIGN.md) and run an independent browser verification pass against `pnpm preview` (or `pnpm preview:demo`) across narrow and wide viewports before calling the change done. The Elyx files and the logo are in [design/](design/README.md).
- **Deployment work:** check [docs/forge-node-deployment.md](docs/forge-node-deployment.md) against current `astro.config.mjs` and `package.json`.
- **Planning what comes next, or finishing a point on the list:** read and update [docs/open-points.md](docs/open-points.md).
- **Continuing a tracked effort or external tracker workflow:** check `.scratch/<slug>/` and [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).
