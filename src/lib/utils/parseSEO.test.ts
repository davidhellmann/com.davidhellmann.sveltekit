import { describe, expect, it, vi } from "vitest";
import { parseSEO, toLaterPage } from "./parseSEO.js";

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

  it("leaves out a container it cannot read", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const seo = parseSEO({
      metaTitleContainer: JSON.stringify({ title: { title: "Hello" } }),
      metaJsonLdContainer: '{"cut off'
    });
    expect(seo).toEqual({ seoTitle: "Hello", meta: [], links: [], jsonLd: [] });
    expect(log).toHaveBeenCalledOnce();
    log.mockRestore();
  });
});

describe("toLaterPage", () => {
  const seo = {
    seoTitle: "Blog | David Hellmann",
    meta: [
      { property: "og:title", content: "Blog" },
      { property: "og:url", content: "https://davidhellmann.com/blog" },
      { property: "og:site_name", content: "David Hellmann" }
    ],
    links: [
      { rel: "canonical", href: "https://davidhellmann.com/blog" },
      { rel: "home", href: "https://davidhellmann.com/" }
    ],
    jsonLd: [
      { "@type": "WebSite", url: "https://davidhellmann.com/blog", mainEntityOfPage: "https://davidhellmann.com/blog" },
      { "@type": "Person", url: "https://davidhellmann.com" }
    ]
  };

  it("gives a later page its own title and address", () => {
    expect(toLaterPage(seo, 3)).toEqual({
      seoTitle: "Blog, page 3 | David Hellmann",
      meta: [
        { property: "og:title", content: "Blog, page 3" },
        { property: "og:url", content: "https://davidhellmann.com/blog/3" },
        { property: "og:site_name", content: "David Hellmann" }
      ],
      links: [
        { rel: "canonical", href: "https://davidhellmann.com/blog/3" },
        { rel: "home", href: "https://davidhellmann.com/" }
      ],
      jsonLd: [
        {
          "@type": "WebSite",
          url: "https://davidhellmann.com/blog/3",
          mainEntityOfPage: "https://davidhellmann.com/blog/3"
        },
        { "@type": "Person", url: "https://davidhellmann.com" }
      ]
    });
  });

  it("leaves the first page and pages without SEO data alone", () => {
    expect(toLaterPage(seo, 1)).toBe(seo);
    expect(toLaterPage({ seoTitle: "", meta: [], links: [], jsonLd: [] }, 2).seoTitle).toBe("");
  });
});
