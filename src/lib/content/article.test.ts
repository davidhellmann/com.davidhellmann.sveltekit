import { describe, expect, it } from "vitest";
import type { ContentBlock } from "#lib/types/content.js";
import { detectLanguage, toArticle, toRows } from "./article.js";

const text = (richText: string) => ({ __typename: "block_text_Entry", richText }) as ContentBlock;
const code = (codeSnippetName: string | undefined, value = "a {}") =>
  ({
    __typename: "block_code_Entry",
    codeSnippetName,
    codeSnippet: { language: "css", value },
    codeSnippetDescription: undefined
  }) as ContentBlock;

describe("toArticle", () => {
  it("gives headings an id and puts code files below the heading before them", () => {
    const { blocks, outline } = toArticle([
      text("<p>Hello</p>"),
      code("first.css"),
      text("<h2>Größe</h2><p>…</p><h2>Größe</h2>"),
      code("second.css"),
      code(undefined)
    ]);

    expect(outline.map(({ id, children }) => [id, children.map(({ label }) => label)])).toEqual([
      ["first-css", []],
      ["grosse", []],
      ["grosse-2", ["second.css"]]
    ]);
    expect(blocks[0]).toEqual({ type: "text", html: "<p data-opening>Hello</p>" });
    expect(blocks[2]).toMatchObject({ html: expect.stringContaining('<h2 id="grosse"') });
    expect(blocks[4]).toMatchObject({ type: "code", title: "CSS", language: undefined });
  });

  it("keeps the text of links that lead nowhere", () => {
    const { blocks } = toArticle([undefined, text('<p>See <a href="{entry:12:url||}">this</a></p>')]);
    expect(blocks).toEqual([{ type: "text", html: "<p data-opening>See this</p>" }]);
  });

  it("leaves out empty blocks", () => {
    expect(toArticle([undefined, text(""), code("empty.css", "")]).blocks).toEqual([]);
    expect(toArticle(null).blocks).toEqual([]);
  });
});

describe("detectLanguage", () => {
  it("tells German from English", () => {
    expect(detectLanguage([{ type: "text", html: "<p>Das ist ein Test und ich mag es nicht.</p>" }])).toBe("de");
    expect(detectLanguage([{ type: "text", html: "<p>This is the end of it.</p>" }])).toBe("en");
  });
});

describe("toRows", () => {
  const tall = { width: 1000, height: 1500 };
  const wide = { width: 1500, height: 1000 };
  const rows = (images: object[], columns: number) => toRows(images as Parameters<typeof toRows>[0], columns);

  it("shares the width by format, so a row is equally high", () => {
    const [row = []] = rows([tall, wide], 2);
    const heights = row.map(({ image, share }) => (share * (image.height ?? 0)) / (image.width ?? 1));

    expect(heights[0]).toBeCloseTo(heights[1] ?? 0);
    expect(row.reduce((sum, { share }) => sum + share, 0)).toBeCloseTo(1);
  });

  it("puts a single last image into the row before", () => {
    expect(rows([wide, wide, wide, wide, tall], 2).map((row) => row.length)).toEqual([2, 3]);
    expect(rows([wide, wide, wide], 1).map((row) => row.length)).toEqual([1, 1, 1]);
  });
});
