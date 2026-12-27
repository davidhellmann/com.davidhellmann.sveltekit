import { describe, expect, it } from "vitest";
import { renderLlms, renderLlmsFull } from "./llms.js";

const index = {
  blog: [{ slug: "post", title: "Post", descriptionPlain: "Two\n lines" }],
  work: [{ slug: "site", title: "Site", customTitle: "A site" }]
};

describe("llms files", () => {
  it("link to the markdown next to the page", () => {
    for (const text of [renderLlms(index), renderLlmsFull(index)]) {
      expect(text).toContain("(https://davidhellmann.com/about.md)");
      expect(text).toContain("- [Post](https://davidhellmann.com/blog/post.md): Two lines");
      expect(text).toContain("- [A site](https://davidhellmann.com/work/site.md)\n");
    }
  });

  it("leads from the short file to the full one", () => {
    expect(renderLlms(index)).toContain("/llms-full.txt)");
  });
});
