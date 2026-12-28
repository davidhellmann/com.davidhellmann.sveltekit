import { describe, expect, it } from "vitest";
import type { ContentBlock } from "#lib/types/content.js";
import { detectLanguage, toArticle } from "./article.js";

const text = (richText: string) => ({ __typename: "block_text_Entry", id: "t", richText }) as ContentBlock;
const code = (codeSnippetName: string | undefined, value = "a {}") =>
  ({
    __typename: "block_code_Entry",
    id: "c",
    codeSnippetName,
    codeSnippet: { language: "css", value }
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
