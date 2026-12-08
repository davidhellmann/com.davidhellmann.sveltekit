import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const currentDir = dirname(fileURLToPath(import.meta.url));
const read = (path: string) => readFileSync(resolve(currentDir, path), "utf8");
const readStack = () => read("Photos.svelte");
const readCard = () => read("../cards/Photos.svelte");

describe("Photos stack post date", () => {
  it("passes entry.postDate to the plate, which renders it with the shared Time component", () => {
    expect(readStack()).toContain("date={entry?.postDate}");

    const card = readCard();
    expect(card).toContain('import Time from "#lib/components/text/Time.svelte";');
    expect(card).toMatch(/<Time[\s\S]*timestamp=\{date\}[\s\S]*\/>/);
  });
});

describe("Photos stack archive projection", () => {
  it("uses lightweight archive metadata for the count and EXIF summary", () => {
    const source = readStack();

    expect(source).toContain("entry?.archiveImages ?? []");
    expect(source).toContain("getExifData(archiveImages)");
    expect(source).toContain("count={archiveImages.length}");
  });

  it("uses the first image of the dedicated preview projection as the plate", () => {
    const source = readStack();

    expect(source).toContain("entry?.previewImages ?? []");
    expect(source).toContain("image={previewImages[0]}");
  });

  it("loads only the first plate eagerly and lets the rest lazy-load", () => {
    const source = readStack();

    expect(source).toContain("lazy={!isFirst}");
    expect(source).toContain("preload={isFirst}");
    expect(source).toContain('fetchPriority={isFirst ? "high" : "auto"}');
  });
});
