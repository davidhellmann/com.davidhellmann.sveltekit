/*
 * Rules of this project that no other tool checks.
 *
 *   node scripts/verify-guardrails.mjs            the source
 *   node scripts/verify-guardrails.mjs --bundle   also the size and loading of the built JavaScript
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const CLIENT = "build/client/_astro";
const CODE = new Set([".ts", ".astro", ".css"]);
const KB = 1024;

const read = (file) => readFileSync(file, "utf8");
const list = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

function checkSource() {
  const failures = [];
  const files = list("src")
    .filter((file) => CODE.has(extname(file)) && !file.endsWith(".d.ts"))
    .map((file) => ({ file: relative(".", file), text: read(file) }));

  // Every custom property that is used must exist: in a style sheet, in a style attribute or set by a script.
  // Names of one or two letters are coordinates that components calculate, --pswp-* belongs to PhotoSwipe.
  const isCalculated = (name) => name.length <= 4 || name.startsWith("--pswp-");
  const known = new Set(
    files.flatMap(({ text }) => [...text.matchAll(/(--[\w-]+)["']?\s*[:,]/g)].map(([, name]) => name))
  );
  for (const { file, text } of files) {
    const report = (message) => failures.push(`${file}: ${message}`);
    const isStyle = file.endsWith(".css");

    if (isStyle) {
      for (const [, name] of text.matchAll(/var\((--[\w-]+)/g)) {
        if (!known.has(name) && !isCalculated(name)) report(`uses ${name}, which is defined nowhere`);
      }
      if (/#[\da-f]{3,8}\b|\b(?:rgba?|hsla?)\(/i.test(text.replace(/\/\*[\s\S]*?\*\//g, ""))) {
        report("colours are written in oklch() or come from src/styles/tokens.css");
      }
      if (/\.module\.css$/.test(file) && /@layer/.test(text)) {
        report("CSS Modules stay outside the cascade layers, so they always win over the global styles");
      }
    }
    if (file.endsWith(".astro") && /<style[\s>]/.test(text)) report("styles belong into a CSS Module");

    if (/^src\/(?:components|views)\//.test(file) && file !== "src/components/Header.astro") {
      if (/^\s*import (?!type\b).*["'][^"']*\/(?:graphql\/|routes\/load-)/m.test(text)) {
        report("pages load the data and hand it over, only Header.astro loads its counts itself");
      }
    }

    const inBrowser = file.startsWith("src/scripts/")
      ? text
      : [...text.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => code).join("\n");
    if (/["'][^"']*\/(?:server|graphql|content)\/|["'](?:shiki|node-html-parser|gql\.tada)["']/.test(inBrowser)) {
      report("server code must not reach the browser");
    }
    for (const [, name] of inBrowser.matchAll(/import .* from ["'](.*\/(?:belt|lightbox)\.js)["']/g)) {
      report(`${name} brings a large library along, load it with import() when it is needed`);
    }
  }
  return failures;
}

function checkBundle() {
  if (!existsSync(CLIENT)) return { failures: ['There is no build. Run "pnpm build" first.'], lines: [] };

  const scripts = new Map(
    list(CLIENT)
      .filter((file) => file.endsWith(".js"))
      .map((file) => [basename(file), read(file)])
  );
  const eager = new Set([...scripts.keys()].filter((name) => name.includes("_astro_type_script_")));
  for (const name of eager) {
    for (const [, imported] of scripts.get(name).matchAll(/(?:from|import)\s*["']\.\/([^"']+)["']/g))
      eager.add(imported);
  }
  const sizeOf = (names) => names.reduce((sum, name) => sum + gzipSync(scripts.get(name) ?? "").byteLength, 0);

  const budgets = [
    { name: "All JavaScript", size: sizeOf([...scripts.keys()]), limit: 48 * KB },
    { name: "Loaded at once, all pages together", size: sizeOf([...eager]), limit: 12 * KB }
  ];
  const failures = [];
  const lines = budgets.map(({ name, size, limit }) => {
    const isFine = size > 0 && size <= limit;
    const line = `${name}: ${(size / KB).toFixed(1)} of ${limit / KB} KB (gzip)`;
    if (!isFine) failures.push(line);
    return `  ${isFine ? "PASS" : "FAIL"}  ${line}`;
  });

  for (const library of ["belt", "lightbox"]) {
    const name = [...scripts.keys()].find((file) => file.startsWith(`${library}.`));
    const isLazy = Boolean(name) && !eager.has(name);
    if (!isLazy) failures.push(`${library} must stay a chunk of its own that loads later`);
    lines.push(`  ${isLazy ? "PASS" : "FAIL"}  ${library} loads later`);
  }
  return { failures, lines };
}

const failures = checkSource();
if (process.argv.includes("--bundle")) {
  const bundle = checkBundle();
  failures.push(...bundle.failures);
  console.log(["Bundle:", ...bundle.lines].join("\n"));
}

if (failures.length) {
  console.error(["Guardrails failed:", ...failures.map((failure) => `  - ${failure}`)].join("\n"));
  process.exit(1);
}
console.log("Guardrails passed.");
