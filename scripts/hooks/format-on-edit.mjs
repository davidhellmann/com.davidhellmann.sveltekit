import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { extname, relative, resolve } from "node:path";

const FORMATTABLE_EXTENSIONS = new Set([".ts", ".js", ".mjs", ".svelte", ".css", ".html", ".md", ".json"]);
const IGNORED_PREFIXES = [".scratch/", ".delta/", "build/", ".svelte-kit/", "node_modules/"];
const GENERATED_FILES = new Set([
  "src/lib/graphql/schema.graphql",
  "src/lib/graphql/graphql-env.d.ts",
  "src/lib/graphql/graphql-cache.d.ts",
  "src/lib/types/heroicons-icons.d.ts",
  "pnpm-lock.yaml"
]);

function main() {
  let payload;
  try {
    const raw = readFileSync(0, "utf8");
    if (!raw.trim()) return;
    payload = JSON.parse(raw);
  } catch {
    return;
  }

  const rawPath = payload?.tool_input?.file_path ?? payload?.tool_input?.path;
  if (typeof rawPath !== "string" || !rawPath) return;

  const root = process.cwd();
  const absPath = resolve(root, rawPath);
  const relPath = relative(root, absPath).replaceAll("\\", "/");

  if (!relPath || relPath.startsWith("..")) return;
  if (!existsSync(absPath)) return;
  if (!FORMATTABLE_EXTENSIONS.has(extname(absPath))) return;
  if (IGNORED_PREFIXES.some((prefix) => relPath.startsWith(prefix))) return;
  if (GENERATED_FILES.has(relPath)) return;

  try {
    execFileSync("pnpm", ["exec", "prettier", "--write", absPath], {
      cwd: root,
      stdio: "ignore",
      timeout: 15000
    });
  } catch {
    // Formatting failure must not interrupt an active edit loop.
  }
}

main();
