# Agent guidance

## Working loop

1. Share a short plan before non-trivial work.
2. Make focused changes and preserve unrelated working-tree modifications.
3. Verify against deterministic gates: use `pnpm verify:quick` (`lint`, `check`, `test`, static guardrails) during iteration, and `pnpm verify` (adds production `build` and bundle budgets) before finishing any change to code, CSS, assets, routing, or build config.
4. Keep fixes local and report only verified results: what changed, what ran, and what remains unverified. Ask before destructive operations, pushing, or deploying, and never read or expose `.env` contents or secrets.

## Architecture & invariants

- **Stack:** SvelteKit 3, Svelte 5, TypeScript, `gql.tada` (Turbo mode), Svelte Scoped `<style>` + Modern CSS.
- **Configuration & imports:** `vite.config.ts` holds SvelteKit, adapter-node, SVG sprite generation, and Vitest config (there is no `svelte.config.js`). Use `#lib/*` imports with `.js` extensions for TS modules and `import type` for type-only dependencies; use relative `url(...)` paths in CSS.
- **CSS cascade lock:** `src/app.html` declares `@layer reset, tokens, base, components, layout, utilities, animations;` inline before `%sveltekit.head%` so Vite/LightningCSS cannot reorder route stylesheets ahead of the reset.
- **Server-only & lazy-loading boundaries:** Keep Craft CMS client access (`src/lib/graphql/client.server.ts`, `cms-content.ts`) and Shiki highlighting (`src/lib/server/`) strictly server-side. Keep heavy client libraries (GSAP, LightGallery) lazily loaded in `src/lib/actions/` and `src/lib/components/modals/`.
- **Generated artifacts:** Change GraphQL fragments/operations in `src/lib/graphql/{fragments,queries}.ts` and refresh with `pnpm gql:schema` (requires CMS access) and `pnpm gql:turbo`. Change source SVGs in `static/icons/` rather than editing `src/lib/types/heroicons-icons.d.ts` or generated sprites directly.

## Context pointers

Read only when the task enters that branch:

- **UI, layout, or styling changes:** read [DESIGN.md](DESIGN.md) and run an independent browser verification pass against `pnpm preview` across narrow and wide viewports plus the affected light/dark theme routes before calling the change done.
- **Deployment work:** check [docs/forge-node-deployment.md](docs/forge-node-deployment.md) against current `vite.config.ts` and `package.json`.
- **Continuing a tracked effort or external tracker workflow:** check `.scratch/<slug>/` and [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).
