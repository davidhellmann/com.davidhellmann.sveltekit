// Subsets Dela Gothic One (Japanese) to the glyphs used in src/lib/data/japanese.ts.
//
// The upstream Fontsource Japanese file is ~940 KB and not split by
// unicode-range, so the site self-hosts a subset instead.
//
// Usage:
//   SOURCE_FONT=/path/to/dela-gothic-one-japanese-400-normal.woff2 \
//   PYFTSUBSET=/path/to/pyftsubset \
//   node scripts/subset-jp-font.mjs
//
// SOURCE_FONT comes from the @fontsource/dela-gothic-one tarball
// (`npm pack @fontsource/dela-gothic-one`, files/dela-gothic-one-japanese-400-normal.woff2).
// PYFTSUBSET is fonttools' subsetter (`pip install fonttools brotli`).
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = process.cwd();
const SOURCE_FONT = process.env.SOURCE_FONT;
const PYFTSUBSET = process.env.PYFTSUBSET ?? "pyftsubset";
const OUTPUT = resolve(ROOT, "src/lib/fonts/dela-gothic-one-jp-subset.woff2");

if (!SOURCE_FONT) {
  console.error("Set SOURCE_FONT to the Fontsource dela-gothic-one-japanese-400-normal.woff2 file.");
  process.exit(1);
}

const source = readFileSync(resolve(ROOT, "src/lib/data/japanese.ts"), "utf8");
// Only take characters from string literals, skip comments (they hold romaji and kanji glosses too,
// but we want the subset to match what can render).
const literals = [...source.matchAll(/"([^"]*)"/g)].map((match) => match[1]).join("");
const glyphs = [...new Set([...literals].filter((char) => char.codePointAt(0) > 0x2fff))].sort().join("");

// Japanese punctuation that typesetting commonly needs.
const extras = "・ー、。「」";
const text = [...new Set([...glyphs, ...extras])].join("");

execFileSync(
  PYFTSUBSET,
  [SOURCE_FONT, `--text=${text}`, "--flavor=woff2", "--layout-features=*", `--output-file=${OUTPUT}`],
  { stdio: "inherit" }
);

console.log(`Subset ${[...text].length} glyphs → ${OUTPUT}`);
console.log(text);
