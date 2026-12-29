import { readBlocks, type Block, type Link } from "#lib/content/blocks.js";
import { PUBLIC_FEED_CACHE_HEADERS } from "#lib/server/cache-headers.js";

const YAML_ESCAPED_QUOTE = String.fromCharCode(92, 34);

export const escapeYaml = (s: string) => `"${s.replace(/\\/g, "\\\\").replace(/"/g, YAML_ESCAPED_QUOTE)}"`;

type FrontmatterInput = Record<string, string | number | string[] | null | undefined>;

export const frontmatter = (data: FrontmatterInput): string => {
  const lines = ["---"];
  for (const [key, value] of Object.entries(data)) {
    if (value === null || value === undefined || value === "") continue;
    if (Array.isArray(value)) {
      if (!value.length) continue;
      lines.push(`${key}: [${value.map((v) => escapeYaml(v)).join(", ")}]`);
    } else if (typeof value === "number") {
      lines.push(`${key}: ${value}`);
    } else {
      lines.push(`${key}: ${escapeYaml(String(value))}`);
    }
  }
  lines.push("---");
  return lines.join("\n");
};

type Asset = {
  url?: string | null;
  alt?: string | null;
  title?: string | null;
  caption?: string | null;
};

/** Image only rendered if alt or caption carries information. */
export const imageMd = (a: Asset | null | undefined): string => {
  if (!a?.url) return "";
  const alt = a.alt?.trim() || a.title?.trim() || "";
  const caption = a.caption?.trim();
  if (!alt && !caption) return ""; // pure decoration — skip
  const img = `![${alt}](${a.url})`;
  return caption ? `${img}\n\n*${caption}*` : img;
};

/** Rich text / CKEditor HTML passes through verbatim (Markdown allows raw HTML).
 *  Wrapped in blank lines so Markdown doesn't parse it inline. */
export const htmlBlock = (html: string | null | undefined): string => {
  if (!html?.trim()) return "";
  return `\n${html.trim()}\n`;
};

export const linkMd = ({ url, text }: Link): string => `[${text}](${url})`;

export const join = (parts: (string | null | undefined)[]): string =>
  parts
    .map((p) => p?.trim())
    .filter((p): p is string => Boolean(p))
    .join("\n\n")
    .replace(/\n{3,}/g, "\n\n");

export const mdResponse = (body: string) =>
  new Response(body.trim() + "\n", {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      ...PUBLIC_FEED_CACHE_HEADERS
    }
  });

export const notFound = () => new Response("Not Found", { status: 404, headers: { "Content-Type": "text/plain" } });

const renderBlock = (block: Block): string => {
  switch (block.type) {
    case "text":
      return htmlBlock(block.html);
    case "code": {
      const { code, language = "", name, description } = block;
      return join([name && `**${name}**`, description, `\`\`\`${language}\n${code}\n\`\`\``]);
    }
    case "images":
      return block.images.map(imageMd).filter(Boolean).join("\n\n");
    case "quote": {
      const { quote, source, url } = block;
      const origin = url ? linkMd({ url, text: source ?? url }) : source;
      return [...quote.split("\n"), ...(origin ? ["", `— ${origin}`] : [])]
        .map((line) => `> ${line}`.trim())
        .join("\n");
    }
    case "cta": {
      const { headline, description, links } = block;
      return join([headline && `### ${headline}`, description, links.map(linkMd).join(" · ")]);
    }
  }
};

export const renderBlocks = (blocks: Parameters<typeof readBlocks>[0]): string =>
  join(readBlocks(blocks).map(renderBlock));
