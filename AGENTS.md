# Agent guidance

## Working loop

1. Share a short plan before non-trivial work.
2. Make focused changes and preserve unrelated working-tree modifications.
3. Verify against deterministic gates: use `pnpm verify:quick` (`lint`, `check`, `test`, static guardrails) during iteration, and `pnpm verify` (adds production `build` and bundle budgets) before finishing any change to code, CSS, assets, routing, or build config.
4. Keep fixes local and report only verified results: what changed, what ran, and what remains unverified. Ask before destructive operations, pushing, or deploying, and never read or expose `.env` contents or secrets.

## Architecture & invariants

- **Stack:** Astro 7 with the Node adapter (every page is rendered on the server), TypeScript, `gql.tada` (Turbo mode), CSS Modules, Shiki, Embla 9 for rows of pictures, PhotoSwipe for the lightbox. No UI framework.
- **Layers:** `src/pages` loads data and hands it to views and components as props. `src/lib/routes` holds loaders that several routes share. Nothing below `src/components` or `src/views` talks to the CMS, with one exception: `Header.astro` loads its counts itself, because it stands on every page. It waits 400 ms at most and then does without them. `src/lib/content/blocks.ts` is the only place that reads content blocks, links and rich text, `entry.ts` next to it the one for titles, names of related entries and neighbours. The page, the Markdown and the RSS feed all use them.
- **Configuration & imports:** `astro.config.mjs` and `vitest.config.ts`. Use `#lib/*` with `.js` extensions for modules in `src/lib`, relative paths for components, and `import type` for types.
- **Browser code:** lives in `src/scripts` and finds its elements by data attributes, never by class. Embla (`belt.ts`) and PhotoSwipe (`lightbox.ts`) load with `import()` when they are needed. Craft access, Shiki and the HTML parser stay on the server.
- **CSS:** tokens in `src/styles/tokens.css`, global styles in cascade layers, components in CSS Modules outside the layers.
- **Not found:** a page returns `new Response(null, { status: 404 })`, Astro then renders `src/pages/404.astro`.
- **Generated artifacts:** Change GraphQL fragments/operations in `src/lib/graphql/{fragments,queries}.ts` and run `pnpm gql:turbo`. A fragment only asks for what its view shows. After a change to the fields in Craft run `pnpm gql:schema` first (requires CMS access). Pictures of the site itself: change `src/assets/originals` and run `pnpm images`, never edit `src/assets/images` or `src/lib/data/images.json`. Icons and screenshots of the projects are in Craft (`icon` and `screens` of a project), `src/lib/data/screens.ts` finds them by their title.

## Context pointers

Read only when the task enters that branch:

- **UI, layout, or styling changes:** read [DESIGN.md](DESIGN.md) and run an independent browser verification pass against `pnpm preview` across narrow and wide viewports before calling the change done. The Elyx files and the logo are in [design/](design/README.md).
- **Deployment work:** check [docs/forge-node-deployment.md](docs/forge-node-deployment.md) against current `astro.config.mjs` and `package.json`.
- **Continuing a tracked effort or external tracker workflow:** check `.scratch/<slug>/` and [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).
