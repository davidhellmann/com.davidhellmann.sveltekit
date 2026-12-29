import { writeFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import node from "@astrojs/node";

/** Lets `node build` start the site and stop it cleanly, which is what Supervisor and deploy.sh expect. */
const startFile = () => ({
  name: "start-file",
  hooks: {
    "astro:build:done": () =>
      writeFile(
        new URL("./build/index.js", import.meta.url),
        `process.env.ASTRO_NODE_AUTOSTART = "disabled";
const { startServer } = await import("./server/entry.mjs");
const { server, done } = startServer();
const stop = () => {
  server.server.close();
  server.server.closeIdleConnections();
  setTimeout(() => process.exit(0), Number(process.env.SHUTDOWN_TIMEOUT ?? 30) * 1000).unref();
};
process.once("SIGTERM", stop);
process.once("SIGINT", stop);
await done;
`
      )
  }
});

export default defineConfig({
  site: "https://davidhellmann.com",
  output: "server",
  outDir: "./build",
  publicDir: "./static",
  trailingSlash: "never",
  // Keeps every space that shows. The default of Astro 7 drops the ones at line breaks.
  compressHTML: true,
  adapter: node({ mode: "standalone" }),
  integrations: [startFile()],
  build: {
    // The styles of a page are small, so they travel with the HTML and nothing blocks the first paint.
    inlineStylesheets: "always"
  },
  security: {
    allowedDomains: [{ hostname: "davidhellmann.com" }, { hostname: "**.davidhellmann.com" }]
  },
  devToolbar: { enabled: false },
  vite: {
    build: {
      // Pictures stay files. In the HTML they would travel again with every page.
      assetsInlineLimit: (file) => (/\.(?:avif|svg|woff2)$/.test(file) ? false : undefined),
      cssTarget: ["chrome120", "firefox121", "safari17.2"]
    }
  }
});
