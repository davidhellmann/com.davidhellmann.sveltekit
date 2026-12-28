import { parse } from "node-html-parser";
import { highlightCode } from "#lib/server/shiki.js";
import type { ContentBlock, ImageAsset } from "#lib/types/content.js";
import { readBlocks, type Block } from "./blocks.js";

/** Images in a row are equally high. `share` is the part of the width that an image takes, from 0 to 1. */
export type RowImage = { image: ImageAsset; share: number };

export type ArticleBlock =
  | { type: "text"; html: string }
  | { type: "code"; id: string; title: string; language?: string; html: string; description?: string }
  | { type: "images"; rows: RowImage[][] }
  | Extract<Block, { type: "quote" | "cta" }>;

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

/** Puts images into rows and keeps their order. A single one left over joins the row before it. */
export const toRows = (images: readonly ImageAsset[], columns: number): RowImage[][] => {
  const rows: ImageAsset[][] = [];
  for (let start = 0; start < images.length; start += columns) rows.push(images.slice(start, start + columns));
  if (columns > 1 && rows.length > 1 && rows.at(-1)?.length === 1) rows.at(-2)?.push(...(rows.pop() ?? []));

  return rows.map((row) => {
    const ratios = row.map(({ width, height }) => (width && height ? width / height : 1));
    const sum = ratios.reduce((total, ratio) => total + ratio, 0);
    return row.map((image, index) => ({ image, share: (ratios[index] ?? 1) / sum }));
  });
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

  for (const [index, block] of readBlocks(source).entries()) {
    switch (block.type) {
      case "text": {
        const html = parse(block.html);
        for (const heading of html.querySelectorAll("h2")) {
          const label = heading.textContent.trim();
          const id = createId(label);
          heading.setAttribute("id", id);
          heading.setAttribute("tabindex", "-1");
          addToOutline({ id, label, type: "heading", children: [] });
        }
        if (index === 0 && html.firstElementChild?.tagName === "P") {
          html.firstElementChild.setAttribute("data-opening", "");
        }
        blocks.push({ type: "text", html: html.toString() });
        break;
      }
      case "code": {
        const { code, language, name, description } = block;
        const languageName = nameLanguage(language);
        const id = createId(name || `code-${languageName ?? ""}`);
        if (name) addToOutline({ id, label: name, type: "code", children: [] });
        blocks.push({
          type: "code",
          id,
          title: name || languageName || "Code",
          language: name ? languageName : undefined,
          html: highlightCode(code, language),
          description
        });
        break;
      }
      case "images": {
        const { images, viewMode } = block;
        blocks.push({ type: "images", rows: toRows(images, getColumns(viewMode, images.length)) });
        break;
      }
      default:
        blocks.push(block);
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
