import { describe, expect, it } from "vitest";
import type { ContentBuilderBlock } from "#lib/components/builders/content-blocks.js";
import { highlightCode, highlightContentBlocks } from "./shiki.js";

describe("server shiki highlighter", () => {
  it("renders syntax-highlighted HTML for known languages and aliases", () => {
    const jsHtml = highlightCode("const answer = 42;", "js");
    const tsHtml = highlightCode("const answer: number = 42;", "ts");
    const phpHtml = highlightCode("<?php echo 'hi';", "php");
    const fallbackHtml = highlightCode("const x = 1;", "unknown-lang");

    expect(jsHtml).toContain('<pre class="shiki');
    expect(jsHtml).toContain("answer");
    expect(tsHtml).toContain('<pre class="shiki');
    expect(phpHtml).toContain('<pre class="shiki');
    expect(fallbackHtml).toContain('<pre class="shiki');
  });

  it("enriches block_code_Entry blocks with highlightedHtml and leaves other blocks untouched", () => {
    const textBlock = {
      __typename: "block_text_Entry",
      id: "text-1",
      richText: "<p>Hello</p>"
    } as unknown as ContentBuilderBlock;

    const codeBlock = {
      __typename: "block_code_Entry",
      id: "code-1",
      codeSnippet: {
        language: "typescript",
        value: "export const n: number = 1;"
      }
    } as unknown as ContentBuilderBlock;

    const result = highlightContentBlocks([textBlock, codeBlock]);

    expect(result[0]).toBe(textBlock);
    expect(result[1]).toMatchObject({
      __typename: "block_code_Entry",
      id: "code-1"
    });
    expect((result[1] as { highlightedHtml?: string }).highlightedHtml).toContain('<pre class="shiki');
  });
});
