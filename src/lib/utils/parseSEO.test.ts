import { describe, expect, it } from "vitest";
import { parseSEO } from "./parseSEO.js";

describe("parseSEO", () => {
  it("parses SEOmatic JSON containers and filters empty entries", () => {
    const result = parseSEO({
      metaTitleContainer: JSON.stringify({ title: { title: "Hello World" } }),
      metaTagContainer: JSON.stringify({
        description: { name: "description", content: "Test page" },
        emptyObj: {},
        emptyArr: [],
        og: [{ property: "og:title", content: "Hello World" }]
      }),
      metaLinkContainer: JSON.stringify({
        canonical: { rel: "canonical", href: "https://davidhellmann.com/" },
        empty: {}
      }),
      metaJsonLdContainer: JSON.stringify({
        mainEntityOfPage: { "@type": "WebPage", name: "Home" },
        unused: []
      })
    });

    expect(result.seoTitle).toBe("Hello World");
    expect(result.meta).toEqual([
      { name: "description", content: "Test page" },
      { property: "og:title", content: "Hello World" }
    ]);
    expect(result.links).toEqual([{ rel: "canonical", href: "https://davidhellmann.com/" }]);
    expect(result.jsonLd).toEqual([{ "@type": "WebPage", name: "Home" }]);
  });

  it("handles missing or empty containers safely", () => {
    const empty = parseSEO({});
    expect(empty).toEqual({
      seoTitle: "",
      meta: [],
      links: [],
      jsonLd: []
    });
  });
});
