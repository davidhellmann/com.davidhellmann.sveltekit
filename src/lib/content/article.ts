import { parse } from "node-html-parser";
import { highlightCode } from "#lib/server/shiki.js";
import type { ContentBlock, Hyperlink, ImageAsset } from "#lib/types/content.js";
import { isContentBlockType } from "./blocks.js";
import { getImages } from "./images.js";
import { freeSpaces } from "./text.js";

export type ArticleBlock =
  | { type: "text"; html: string }
  | { type: "code"; id: string; title: string; language?: string; html: string; description?: string }
  | { type: "images"; images: ImageAsset[]; columns: number }
  | { type: "quote"; quote: string; source?: string; url?: string }
  | { type: "cta"; headline?: string; description?: string; links: Hyperlink[] };

export type OutlineItem = { id: string; label: string; type: "heading" | "code"; children: OutlineItem[] };

export type Article = { blocks: ArticleBlock[]; outline: OutlineItem[] };

const LANGUAGES: Record<string, string> = {
  css: "CSS",
  graphql: "GraphQL",
  html: "HTML",
  javascript: "JavaScript",
  json: "JSON",
  php: "PHP",
  plaintext: "Text",
  twig: "Twig",
  typescript: "TypeScript"
};

const nameLanguage = (language: string | undefined) => language && (LANGUAGES[language.toLowerCase()] ?? language);

/** Hands out ids that work as an anchor and never repeat. */
const createIds = () => {
  const used = new Map<string, number>();

  return (label: string) => {
    const id =
      label
        .toLowerCase()
        .replaceAll("ß", "ss")
        .normalize("NFKD")
        .replace(/\p{M}/gu, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "section";
    const count = (used.get(id) ?? 0) + 1;
    used.set(id, count);
    return count === 1 ? id : `${id}-${count}`;
  };
};

const getColumns = (viewMode: string | undefined, count: number) => {
  const columns = Number(viewMode?.match(/\d/)?.[0] ?? (viewMode === "gallery" ? 2 : 1));
  return Math.min(columns, count);
};

/** Turns the blocks of an entry into what the page renders, and collects the headings and code files on the way. */
export const toArticle = (source: readonly (ContentBlock | undefined)[] | null | undefined): Article => {
  const createId = createIds();
  const blocks: ArticleBlock[] = [];
  const outline: OutlineItem[] = [];

  const addToOutline = (item: OutlineItem) => {
    const parent = item.type === "code" ? outline.findLast(({ type }) => type === "heading") : undefined;
    (parent?.children ?? outline).push(item);
  };

  for (const [index, block] of (source ?? []).entries()) {
    if (isContentBlockType(block, "block_text_Entry") && block.richText) {
      const html = parse(freeSpaces(block.richText));
      for (const heading of html.querySelectorAll("h2")) {
        const label = heading.textContent.trim();
        const id = createId(label);
        heading.setAttribute("id", id);
        heading.setAttribute("tabindex", "-1");
        addToOutline({ id, label, type: "heading", children: [] });
      }
      // Links to deleted entries still carry the reference tag of Craft.
      for (const link of html.querySelectorAll("a")) {
        if (/^(\{|%7B)/i.test(link.getAttribute("href") ?? "")) link.replaceWith(link.innerHTML);
      }
      if (index === 0 && html.firstElementChild?.tagName === "P") {
        html.firstElementChild.setAttribute("data-opening", "");
      }
      blocks.push({ type: "text", html: html.toString() });
    }

    if (isContentBlockType(block, "block_code_Entry") && block.codeSnippet?.value) {
      const { language, value } = block.codeSnippet;
      const name = block.codeSnippetName?.trim();
      const languageName = nameLanguage(language);
      const id = createId(name || `code-${languageName ?? ""}`);
      if (name) addToOutline({ id, label: name, type: "code", children: [] });
      blocks.push({
        type: "code",
        id,
        title: name || languageName || "Code",
        language: name ? languageName : undefined,
        html: highlightCode(value.trimEnd(), language),
        description: block.codeSnippetDescription || undefined
      });
    }

    if (isContentBlockType(block, "block_image_Entry")) {
      const images = getImages(block.image);
      if (images.length) blocks.push({ type: "images", images, columns: 1 });
    }

    if (isContentBlockType(block, "block_images_Entry")) {
      const images = getImages(block.images);
      if (images.length) {
        blocks.push({ type: "images", images, columns: getColumns(block.imagesViewMode, images.length) });
      }
    }

    if (isContentBlockType(block, "block_quote_Entry") && block.quote) {
      blocks.push({
        type: "quote",
        quote: block.quote,
        source: block.source || undefined,
        url: block.hyperLink?.[0]?.url
      });
    }

    if (isContentBlockType(block, "block_cta_Entry")) {
      // Craft returns links to deleted entries as empty items.
      const links = (block.hyperLinks ?? []).filter((link): link is Hyperlink => Boolean(link?.url));
      if (links.length || block.headline) {
        blocks.push({
          type: "cta",
          headline: block.headline || undefined,
          description: block.description || undefined,
          links
        });
      }
    }
  }

  return { blocks, outline };
};

const GERMAN = /\b(der|die|das|und|ich|nicht|ist|ein|eine|mit|auf|auch|es|zu)\b/gi;
const ENGLISH = /\b(the|and|is|of|to|a|in|that|it|for|with|you|this)\b/gi;

/** Posts are German or English and Craft does not say which. Browsers need to know it to read and hyphenate them. */
export const detectLanguage = (blocks: readonly ArticleBlock[], title = ""): "de" | "en" => {
  const text = `${title} ${blocks.map((block) => (block.type === "text" ? block.html : "")).join(" ")}`.replace(
    /<[^>]+>/g,
    " "
  );
  const count = (words: RegExp) => text.match(words)?.length ?? 0;
  return count(GERMAN) > count(ENGLISH) ? "de" : "en";
};
