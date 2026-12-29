import { describe, expect, it } from "vitest";
import { highlightCode, languageMap, warmUpHighlighter } from "./shiki.js";
import { samples } from "./shiki-samples.js";

describe("highlightCode", () => {
  it("highlights known languages and their short names", () => {
    expect(highlightCode("const answer = 42;", "js")).toContain('style="color:var(--code-number)"> 42');
    expect(highlightCode("const answer: number = 42;", "ts")).toContain("answer");
    expect(highlightCode("<?php echo 'hi';", "php")).toContain("var(--code-string)");
  });

  it("shows unknown languages as plain text", () => {
    expect(highlightCode("const x = 1;", "unknown-lang")).toContain("const x = 1;");
  });

  it("only uses the colours of the site", () => {
    expect(highlightCode('<a href="/">Hi</a>\n{# note #}', "twig")).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });

  it("marks the indentation of every line", () => {
    expect(highlightCode(".a {\n  color: red;\n}", "css")).toContain('data-line="" style="--indent:2"');
  });

  it("warms up every language", async () => {
    expect(Object.keys(samples).sort()).toEqual(Object.keys(languageMap).sort());
    await expect(warmUpHighlighter(0)).resolves.toBeUndefined();
  });
});
