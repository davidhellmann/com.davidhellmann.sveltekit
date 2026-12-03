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
  if (!seo) {
    return {} as ISEO;
  }

  const parsed: TSEO = {};
  for (const [key, value] of Object.entries(seo)) {
    if (typeof value === "string" && value.length > 0) {
      parsed[key as keyof TSEO] = JSON.parse(value);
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
