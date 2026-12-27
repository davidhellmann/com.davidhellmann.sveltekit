import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = process.cwd();
const SRC_DIR = resolve(ROOT, "src");
const IMMUTABLE_DIR = resolve(ROOT, "build/client/_app/immutable");
const NODES_DIR = resolve(ROOT, ".svelte-kit/generated/build/client-optimized/nodes");
const MANIFEST_PATH = resolve(ROOT, ".svelte-kit/output/client/.vite/manifest.json");

const CODE_EXTENSIONS = new Set([".ts", ".js", ".svelte", ".css", ".html"]);

function walkFiles(dir) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

function collectStaticReachable(manifest, seedKeys) {
  const visited = new Set();
  const queue = [...seedKeys];
  const files = new Set();

  while (queue.length > 0) {
    const key = queue.shift();
    if (!key || visited.has(key)) continue;
    visited.add(key);
    const entry = manifest[key];
    if (!entry) continue;
    if (entry.file?.startsWith("_app/immutable/") && entry.file.endsWith(".js")) {
      files.add(entry.file.slice("_app/immutable/".length));
    }
    for (const imp of entry.imports ?? []) {
      if (!visited.has(imp)) queue.push(imp);
    }
  }

  return files;
}

function runStaticGuardrails() {
  const failures = [];
  const srcFiles = walkFiles(SRC_DIR).filter((file) => CODE_EXTENSIONS.has(extname(file)));

  const legacyAliasPattern =
    /(?:from\s+["']|import\s+["']|import\(["']|url\(["']?)\$(?:lib|components|graphql|styles|images|utils)\b/;
  const tailwindPattern =
    /@apply\b|@reference\b|@theme\b|@utility\b|@custom-variant\b|--tw-|tailwind-merge|tailwind-variants|@tailwindcss\/vite/;
  const serverBoundaryPattern = /#lib\/server\/|#lib\/graphql\/client\.server\.js|["']shiki(?:\/[^"']*)?["']/;

  for (const file of srcFiles) {
    const rel = relative(ROOT, file);
    const content = readFileSync(file, "utf8");

    if (legacyAliasPattern.test(content)) {
      failures.push(`Legacy SvelteKit alias found in ${rel} (use #lib/* or relative CSS url()).`);
    }

    if (tailwindPattern.test(content)) {
      failures.push(`Tailwind directive or legacy token pattern found in ${rel}.`);
    }

    if (file.endsWith(".svelte") && serverBoundaryPattern.test(content)) {
      failures.push(`Server-only import detected inside component ${rel}.`);
    }
  }

  for (const configFile of ["vite.config.ts", "package.json"]) {
    const fullPath = resolve(ROOT, configFile);
    if (existsSync(fullPath) && tailwindPattern.test(readFileSync(fullPath, "utf8"))) {
      failures.push(`Tailwind dependency or plugin reference remains in ${configFile}.`);
    }
  }

  const appHtmlPath = resolve(ROOT, "src/app.html");
  if (!existsSync(appHtmlPath)) {
    failures.push("Missing src/app.html.");
  } else {
    const appHtml = readFileSync(appHtmlPath, "utf8");
    const layerDecl = "@layer reset, tokens, base, components, layout, utilities, animations;";
    const layerIdx = appHtml.indexOf(layerDecl);
    const headIdx = appHtml.indexOf("%sveltekit.head%");
    if (layerIdx === -1 || headIdx === -1 || layerIdx > headIdx) {
      failures.push("src/app.html must declare the @layer order before %sveltekit.head%.");
    }
  }

  const layoutCssPath = resolve(ROOT, "src/lib/styles/layout.css");
  if (existsSync(layoutCssPath) && readFileSync(layoutCssPath, "utf8").includes('[class*="stack-"]')) {
    failures.push('src/lib/styles/layout.css must not use greedy [class*="stack-"] substring selectors.');
  }

  return failures;
}

function runBundleGuardrails() {
  const failures = [];

  if (!existsSync(IMMUTABLE_DIR) || !existsSync(MANIFEST_PATH)) {
    failures.push('Missing production build output or Vite manifest. Run "pnpm build" before "--bundle".');
    return { failures, summary: [] };
  }

  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
  const immutableFiles = walkFiles(IMMUTABLE_DIR).map((filePath) => {
    const buf = readFileSync(filePath);
    return {
      path: relative(IMMUTABLE_DIR, filePath),
      gzipBytes: gzipSync(buf).byteLength
    };
  });

  const jsFiles = immutableFiles.filter((f) => f.path.endsWith(".js"));
  const cssFiles = immutableFiles.filter((f) => f.path.endsWith(".css"));

  const allEntryKeys = Object.keys(manifest).filter((key) => manifest[key]?.isEntry);
  const staticReachableFiles = collectStaticReachable(manifest, allEntryKeys);

  const homeSeedNames = new Set(["entry/start", "entry/app", "nodes/0", "nodes/2"]);
  const homeSeedKeys = Object.keys(manifest).filter((key) => homeSeedNames.has(manifest[key]?.name));
  const homeCriticalFiles = collectStaticReachable(manifest, homeSeedKeys);
  const homeCriticalJs = jsFiles.filter((f) => homeCriticalFiles.has(f.path));

  const findManifestJsBySrc = (needle) => {
    const matches = new Set();
    for (const [key, entry] of Object.entries(manifest)) {
      const src = entry?.src ?? key;
      if (src.includes(needle) && entry?.file?.startsWith("_app/immutable/") && entry.file.endsWith(".js")) {
        matches.add(entry.file.slice("_app/immutable/".length));
      }
    }
    return [...matches];
  };

  const totalJsGzip = jsFiles.reduce((sum, f) => sum + f.gzipBytes, 0);
  const homeCriticalGzip = homeCriticalJs.reduce((sum, f) => sum + f.gzipBytes, 0);
  // Node numbers shift whenever a route is added, so look the page up by its source file.
  const blogSingleNode = walkFiles(NODES_DIR).find((file) =>
    readFileSync(file, "utf8").includes("src/routes/blog/[slug=slug]/+page.svelte")
  );
  const blogSinglePrefix = blogSingleNode && `nodes/${basename(blogSingleNode, ".js")}.`;
  const blogSingleGzip = jsFiles
    .filter((f) => blogSinglePrefix && f.path.startsWith(blogSinglePrefix))
    .reduce((sum, f) => sum + f.gzipBytes, 0);
  const rootCssGzip = cssFiles.filter((f) => /^assets\/0\./.test(f.path)).reduce((sum, f) => sum + f.gzipBytes, 0);

  const gsapFiles = findManifestJsBySrc("/node_modules/gsap/");
  const lightGalleryFiles = findManifestJsBySrc("/node_modules/lightgallery/");

  const budgets = [
    { name: "Total Client JS (gzip)", actual: totalJsGzip, limit: 180 * 1024 },
    { name: "Home Initial Critical JS (gzip)", actual: homeCriticalGzip, limit: 60 * 1024 },
    { name: "Blog Single JS (gzip)", actual: blogSingleGzip, limit: 12 * 1024 },
    { name: "Root CSS assets/0 (gzip)", actual: rootCssGzip, limit: 12 * 1024 }
  ];

  const summary = [];
  for (const check of budgets) {
    const ok = check.actual > 0 && check.actual <= check.limit;
    summary.push(
      `  ${ok ? "PASS" : "FAIL"}  ${check.name}: ${(check.actual / 1024).toFixed(2)} KB <= ${(check.limit / 1024).toFixed(2)} KB`
    );
    if (!ok) {
      failures.push(
        `${check.name} (${(check.actual / 1024).toFixed(2)} KB) out of range (0..${check.limit / 1024} KB).`
      );
    }
  }

  for (const [label, files] of [
    ["GSAP", gsapFiles],
    ["LightGallery", lightGalleryFiles]
  ]) {
    const isDynamicOnly = files.length > 0 && files.every((file) => !staticReachableFiles.has(file));
    summary.push(`  ${isDynamicOnly ? "PASS" : "FAIL"}  ${label} loading: ${isDynamicOnly ? "dynamic-only" : "eager"}`);
    if (!isDynamicOnly) {
      failures.push(`${label} must remain dynamic-only and not reachable from static entry chunks.`);
    }
  }

  return { failures, summary };
}

function main() {
  const checkBundle = process.argv.includes("--bundle");
  const failures = [...runStaticGuardrails()];
  let bundleSummary = [];

  if (checkBundle) {
    const bundleResult = runBundleGuardrails();
    failures.push(...bundleResult.failures);
    bundleSummary = bundleResult.summary;
  }

  if (failures.length > 0) {
    console.error("Guardrails failed:");
    for (const failure of failures) {
      console.error(`  - ${failure}`);
    }
    if (bundleSummary.length > 0) {
      console.error("\nBundle checks:");
      console.error(bundleSummary.join("\n"));
    }
    process.exit(1);
  }

  console.log(`Guardrails passed${checkBundle ? " (static + bundle)" : " (static)"}.`);
  if (bundleSummary.length > 0) {
    console.log(bundleSummary.join("\n"));
  }
}

main();
