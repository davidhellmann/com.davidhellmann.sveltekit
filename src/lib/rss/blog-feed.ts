import { parse } from "node-html-parser";
import { readBlocks, type Block, type Link } from "#lib/content/blocks.js";
import { SITE_URL } from "#lib/data/site.js";
import type { BlogFeedEntry, ImageAsset } from "#lib/types/content.js";
import { toDate } from "#lib/utils/date.js";

const FEED_URL = `${SITE_URL}/rss.xml`;
const CHANNEL_TITLE = "David Hellmann - Digital Designer & Developer";
const CHANNEL_DESCRIPTION =
  "David Hellmann is a self-taught designer and developer from Germany with over 20 years of experience. He lives in Linz, Austria, and works at Dynatrace.";
const URL_PROTOCOL_PATTERN = /^[a-z][a-z\d+.-]*:/i;
const LOCAL_SITE_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "davidhellmann.sveltekit.test"]);
const LOCAL_ASSET_HOSTS = new Set(["content.davidhellmann.test"]);
const STATIC_ASSET_URL = "https://static.davidhellmann.com";
// eslint-disable-next-line no-control-regex -- matches the control characters XML forbids
const INVALID_XML_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g;
const UNSAFE_HTML_ELEMENTS = [
  "script",
  "iframe",
  "object",
  "embed",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "option",
  "svg",
  "math",
  "link",
  "meta",
  "style"
];
const UNSAFE_HTML_ATTRIBUTES = new Set(["action", "formaction", "srcdoc", "srcset", "style", "xlink:href"]);

function sanitizeXmlText(value: unknown): string {
  return String(value ?? "").replace(INVALID_XML_CHARS, "");
}

export function escapeXml(value: unknown): string {
  return sanitizeXmlText(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function cdata(value: unknown): string {
  return `<![CDATA[${sanitizeXmlText(value).replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
}

function toSafeUrl(value: string | null | undefined, allowedProtocols: readonly string[]): string | undefined {
  if (!value) return undefined;

  const trimmedValue = value.trim();
  if (!trimmedValue) return undefined;

  try {
    const isAbsolute = URL_PROTOCOL_PATTERN.test(trimmedValue);
    const url = isAbsolute ? new URL(trimmedValue) : new URL(trimmedValue, `${SITE_URL}/`);

    if (!allowedProtocols.includes(url.protocol)) return undefined;

    if (LOCAL_SITE_HOSTS.has(url.hostname)) {
      return new URL(`${url.pathname}${url.search}${url.hash}`, `${SITE_URL}/`).toString();
    }

    if (LOCAL_ASSET_HOSTS.has(url.hostname) && url.pathname.startsWith("/transforms/imager/")) {
      return new URL(`${url.pathname}${url.search}${url.hash}`, `${STATIC_ASSET_URL}/`).toString();
    }

    return url.toString();
  } catch {
    return undefined;
  }
}

export function toAbsoluteUrl(value: string | null | undefined): string | undefined {
  return toSafeUrl(value, ["http:", "https:"]);
}

function toLinkUrl(value: string | null | undefined): string | undefined {
  return toSafeUrl(value, ["http:", "https:", "mailto:"]);
}

export function toRssDate(value: unknown): string | undefined {
  return toDate(value)?.toUTCString();
}

function getEntryTitle(entry: BlogFeedEntry): string {
  return entry.customTitle?.trim() || entry.title?.trim() || "Untitled";
}

function getEntryUrl(entry: BlogFeedEntry): string {
  const url = toAbsoluteUrl(entry.url);
  if (url) return url;

  const uri = toAbsoluteUrl(entry.uri);
  if (uri) return uri;

  const slug = entry.slug?.trim();
  return toAbsoluteUrl(slug ? `/blog/${slug}` : "/blog") ?? `${SITE_URL}/blog`;
}

function getEntryAuthor(entry: BlogFeedEntry): string {
  return entry.authors?.[0]?.fullName?.trim() || "David Hellmann";
}

function getEntrySummary(entry: BlogFeedEntry): string {
  return entry.description?.trim() || entry.descriptionPlain?.trim() || "";
}

function normalizeHtmlUrls(html: string): string {
  if (!html) return "";

  const root = parse(sanitizeXmlText(html));

  UNSAFE_HTML_ELEMENTS.forEach((tagName) => {
    root.querySelectorAll(tagName).forEach((element) => element.remove());
  });

  root.querySelectorAll("*").forEach((element) => {
    Object.keys(element.attributes).forEach((attribute) => {
      const normalizedAttribute = attribute.toLowerCase();
      if (normalizedAttribute.startsWith("on") || UNSAFE_HTML_ATTRIBUTES.has(normalizedAttribute)) {
        element.removeAttribute(attribute);
      }
    });
  });

  root.querySelectorAll("[href]").forEach((element) => {
    const href = toLinkUrl(element.getAttribute("href"));
    if (href) {
      element.setAttribute("href", href);
    } else {
      element.removeAttribute("href");
    }
  });

  root.querySelectorAll("[src]").forEach((element) => {
    const src = toAbsoluteUrl(element.getAttribute("src"));
    if (src) {
      element.setAttribute("src", src);
    } else {
      element.removeAttribute("src");
    }
  });

  return sanitizeXmlText(root.toString());
}

function getSrcsetUrl(srcset: string | null | undefined): string | undefined {
  const candidates =
    srcset
      ?.split(",")
      .map((candidate) => candidate.trim().split(/\s+/)[0])
      .filter(Boolean) ?? [];

  return toAbsoluteUrl(candidates.at(-1));
}

function renderImage(image: ImageAsset): string {
  const src = getSrcsetUrl(image.srcset) || toAbsoluteUrl(image.url);
  if (!src) return "";

  const alt = image.alt || image.title || "";
  const width = image.width ? ` width="${escapeXml(image.width)}"` : "";
  const height = image.height ? ` height="${escapeXml(image.height)}"` : "";

  return `<figure><img src="${escapeXml(src)}" alt="${escapeXml(alt)}"${width}${height} /></figure>`;
}

function renderLink({ url, text }: Link): string {
  const href = toLinkUrl(url);
  return href ? `<a href="${escapeXml(href)}">${escapeXml(text)}</a>` : escapeXml(text);
}

function renderBlock(block: Block): string {
  switch (block.type) {
    case "text":
      return normalizeHtmlUrls(block.html);

    case "images":
      return block.images.map(renderImage).join("");

    case "quote": {
      const { quote, source, url } = block;
      const cite = source ? `<cite>${url ? renderLink({ url, text: source }) : escapeXml(source)}</cite>` : "";
      return `<blockquote><p>${escapeXml(quote)}</p>${cite}</blockquote>`;
    }

    case "code": {
      const { code, language, name, description = "" } = block;
      const attribute = language ? ` class="language-${escapeXml(language)}"` : "";
      return `${name ? `<h2>${escapeXml(name)}</h2>` : ""}${normalizeHtmlUrls(description)}<pre><code${attribute}>${escapeXml(code)}</code></pre>`;
    }

    case "cta": {
      const { headline, description = "", links } = block;
      const items = links.map((link) => `<li>${renderLink(link)}</li>`).join("");
      return `${headline ? `<h2>${escapeXml(headline)}</h2>` : ""}${normalizeHtmlUrls(description)}${items && `<ul>${items}</ul>`}`;
    }
  }
}

export function renderContentBuilder(blocks: Parameters<typeof readBlocks>[0]): string {
  return readBlocks(blocks).map(renderBlock).join("");
}

export function renderBlogRssItem(entry: BlogFeedEntry): string {
  const title = escapeXml(getEntryTitle(entry));
  const url = getEntryUrl(entry);
  const pubDate = toRssDate(entry.postDate);
  const summary = normalizeHtmlUrls(getEntrySummary(entry));
  const content = renderContentBuilder(entry.contentBuilder);
  const terms = [...(entry.category ?? []), ...(entry.topics ?? [])].flatMap((term) => term?.title ?? []);

  return [
    "    <item>",
    `      <title>${title}</title>`,
    `      <link>${escapeXml(url)}</link>`,
    pubDate ? `      <pubDate>${escapeXml(pubDate)}</pubDate>` : "",
    // `author` would have to be an e-mail address.
    `      <dc:creator>${escapeXml(getEntryAuthor(entry))}</dc:creator>`,
    ...terms.map((term) => `      <category>${escapeXml(term)}</category>`),
    `      <guid>${escapeXml(url)}</guid>`,
    summary ? `      <description>${cdata(summary)}</description>` : "",
    content ? `      <content:encoded>${cdata(content)}</content:encoded>` : "",
    "    </item>"
  ]
    .filter(Boolean)
    .join("\n");
}

function sortEntriesByPostDate(entries: readonly BlogFeedEntry[]): BlogFeedEntry[] {
  const getTime = ({ postDate }: BlogFeedEntry) => toDate(postDate)?.getTime() ?? 0;
  return entries.toSorted((a, b) => getTime(b) - getTime(a));
}

export function renderBlogRssFeed(entries: readonly BlogFeedEntry[], buildDate = new Date()): string {
  const sortedEntries = sortEntriesByPostDate(entries);
  const newestPostDate = sortedEntries.map((entry) => toRssDate(entry.postDate)).find(Boolean);
  const lastBuildDate = buildDate.toUTCString();
  const items = sortedEntries.map((entry) => renderBlogRssItem(entry)).join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${escapeXml(CHANNEL_TITLE)}</title>`,
    `    <link>${SITE_URL}/</link>`,
    `    <atom:link href="${FEED_URL}" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml(CHANNEL_DESCRIPTION)}</description>`,
    "    <language>en</language>",
    `    <pubDate>${escapeXml(newestPostDate ?? lastBuildDate)}</pubDate>`,
    `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    items,
    "  </channel>",
    "</rss>"
  ]
    .filter(Boolean)
    .join("\n");
}
