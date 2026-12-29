import { describe, expect, it } from "vitest";
import { cleanHtml, getLinks, getOpening, readBlocks } from "./blocks.js";

const read = (...blocks: unknown[]) => readBlocks(blocks as Parameters<typeof readBlocks>[0]);

describe("readBlocks", () => {
  it("reads every kind of block", () => {
    const image = { id: "1", url: "/a.avif" };
    expect(
      read(
        { __typename: "block_text_Entry", richText: "<p>Hello</p>" },
        {
          __typename: "block_code_Entry",
          codeSnippetName: " a.css ",
          codeSnippet: { language: "css", value: "a {}\n" }
        },
        { __typename: "block_image_Entry", image: [image] },
        { __typename: "block_images_Entry", images: [image, null], imagesViewMode: "grid2" },
        { __typename: "block_quote_Entry", quote: "Less", source: "Rams", hyperLink: [{ url: "https://a.b" }] },
        { __typename: "block_cta_Entry", headline: "More", hyperLinks: [{ url: "https://a.b", text: "Go" }, {}] }
      )
    ).toEqual([
      { type: "text", html: "<p>Hello</p>" },
      { type: "code", code: "a {}", language: "css", name: "a.css" },
      { type: "images", images: [image] },
      { type: "images", images: [image], viewMode: "grid2" },
      { type: "quote", quote: "Less", source: "Rams", url: "https://a.b" },
      { type: "cta", headline: "More", links: [{ url: "https://a.b", text: "Go" }] }
    ]);
  });

  it("leaves out what is empty or unknown", () => {
    expect(
      read(
        null,
        {},
        { __typename: "block_unknown_Entry" },
        { __typename: "block_text_Entry", richText: " " },
        { __typename: "block_image_Entry", image: [undefined] },
        { __typename: "block_quote_Entry", quote: "" },
        { __typename: "block_cta_Entry", headline: "", hyperLinks: [] }
      )
    ).toEqual([]);
  });

  it("turns links that lead nowhere into text", () => {
    expect(cleanHtml('<p>See <a href="{entry:12:url||}">this</a></p>')).toBe("<p>See this</p>");
    expect(getLinks([{ url: "{entry:12:url||}", text: "Gone" }, undefined])).toEqual([]);
  });

  it("names a link by its address when it has no text", () => {
    expect(getLinks([{ linkUrl: "https://a.b", text: " " }])).toEqual([{ url: "https://a.b", text: "https://a.b" }]);
  });
});

describe("getOpening", () => {
  it("turns the description into one sentence with the bold part marked", () => {
    expect(getOpening("<p><strong>RB Leipzig</strong> relaunched.</p><p>In 2017.</p>")).toBe(
      "<b>RB Leipzig</b> relaunched. In 2017."
    );
    expect(getOpening("<p></p>")).toBeUndefined();
    expect(getOpening(null)).toBeUndefined();
  });
});
