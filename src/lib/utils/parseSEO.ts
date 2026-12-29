export type IParseSEO = {
  metaTitleContainer?: string;
  metaTagContainer?: string;
  metaLinkContainer?: string;
  metaJsonLdContainer?: string;
};

type Meta = Record<string, unknown>;

export type TSEO = {
  metaTitleContainer?: {
    title?: {
      title?: string;
    };
  };
  metaTagContainer?: Record<string, unknown>;
  metaLinkContainer?: Record<string, unknown>;
  metaJsonLdContainer?: Record<string, unknown>;
};

export type ISEO = {
  seoTitle: string;
  meta: Meta[];
  links: Meta[];
  jsonLd: Meta[];
};

const isEmptyValue = (value: unknown): boolean => {
  if (value == null) return true;
  if (typeof value === "string") return value.length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
};

const flattenValues = (obj: Record<string, unknown> | undefined): Meta[] => {
  if (!obj) return [];
  return Object.values(obj)
    .filter((item) => !isEmptyValue(item))
    .flat() as Meta[];
};

export const parseSEO = (seo: IParseSEO): ISEO => {
  const parsed: TSEO = {};
  for (const [key, value] of Object.entries(seo)) {
    if (typeof value === "string" && value.length > 0) {
      try {
        parsed[key as keyof TSEO] = JSON.parse(value);
      } catch (error) {
        // A page without some of its SEO data is better than no page.
        console.error(`SEOmatic sent a broken ${key}:`, error);
      }
    }
  }

  const { metaTitleContainer, metaTagContainer, metaLinkContainer, metaJsonLdContainer } = parsed;

  return {
    seoTitle: metaTitleContainer?.title?.title ?? "",
    meta: flattenValues(metaTagContainer),
    links: flattenValues(metaLinkContainer),
    jsonLd: flattenValues(metaJsonLdContainer)
  };
};

/** SEOmatic only knows the first page of a list. From page 2 on a page has its own title and address. */
export const toLaterPage = (seo: ISEO, page: number): ISEO => {
  if (page < 2) return seo;

  const addPage = (value: unknown) => `${String(value).replace(/\/$/, "")}/${page}`;
  const address = seo.links.find(({ rel }) => rel === "canonical")?.href;
  return {
    ...seo,
    seoTitle: seo.seoTitle && seo.seoTitle.replace(/^(.*?)(?= \| |$)/, `$1, page ${page}`),
    meta: seo.meta.map((item) => {
      const name = String(item.property ?? item.name);
      if (/:title$/.test(name)) return { ...item, content: `${String(item.content)}, page ${page}` };
      return name === "og:url" ? { ...item, content: addPage(item.content) } : item;
    }),
    links: seo.links.map((item) => (item.rel === "canonical" ? { ...item, href: addPage(item.href) } : item)),
    jsonLd: seo.jsonLd.map((item) => {
      const own = ["url", "mainEntityOfPage"].filter((key) => address && item[key] === address);
      return own.length ? { ...item, ...Object.fromEntries(own.map((key) => [key, addPage(address)])) } : item;
    })
  };
};
