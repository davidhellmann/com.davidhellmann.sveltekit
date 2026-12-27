import { describe, expect, it } from "vitest";
import { isContentBlockType } from "./blocks.js";

describe("isContentBlockType", () => {
  it("recognises the type of a block and survives empty ones", () => {
    const text = { __typename: "block_text_Entry" as const, id: "1", richText: "<p>Hello</p>" };
    expect(isContentBlockType(text, "block_text_Entry")).toBe(true);
    expect(isContentBlockType(text, "block_code_Entry")).toBe(false);
    expect(isContentBlockType({}, "block_text_Entry")).toBe(false);
    expect(isContentBlockType(undefined, "block_text_Entry")).toBe(false);
  });
});
