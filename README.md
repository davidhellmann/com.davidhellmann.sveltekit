# davidhellmann.com

The website of David Hellmann, built with [Astro](https://astro.build). The content comes from Craft CMS over GraphQL, and every page is rendered on the server.

## Start

You need Node 22.23.4 or newer (22.x), pnpm 10 and a `.env` with `GQL_API_URL` and `GQL_API_TOKEN`.

```bash
pnpm install
pnpm dev
```

Without access to the CMS, `pnpm dev:demo` runs the site with content from the public pages of davidhellmann.com.

## Commands

| Command             | What it does                                                              |
| ------------------- | ------------------------------------------------------------------------- |
| `pnpm dev`          | Development server                                                        |
| `pnpm build`        | Production build into `build/`                                            |
| `pnpm preview`      | Runs the production build with `.env`                                     |
| `pnpm preview:demo` | Runs the production build without the CMS                                 |
| `pnpm verify:quick` | Lint, types, tests and the rules of the project                           |
| `pnpm verify`       | The same plus the production build and its size                           |
| `pnpm gql:schema`   | Fetches the GraphQL schema, then run `pnpm gql:turbo`                     |
| `pnpm images`       | Turns the pictures in `src/assets/originals` into AVIF files in all sizes |

## Where things are

```text
src/pages        Routes. They load the data and hand it to a view.
src/views        Whole pages that several routes share, and the styles of a page.
src/layouts      The frame of every page: head, header, footer.
src/components   Parts, each with its own CSS Module.
src/scripts      Everything that runs in the browser.
src/styles       Tokens and the few global styles.
src/lib          Data: GraphQL, content preparation, feeds, SEO.
src/lib/data     What Craft does not know yet, such as crops and names of screenshots.
```

How the design works is in [DESIGN.md](DESIGN.md), deployment in [docs/forge-node-deployment.md](docs/forge-node-deployment.md).
