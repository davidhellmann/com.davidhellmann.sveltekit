import { parse } from "node-html-parser";
import type { ContentBlock, ImageAsset } from "#lib/types/content.js";
import { getImages } from "./images.js";
import { clean, freeSpaces } from "./text.js";

/*
 * The one place that reads the content blocks of Craft. The page, the Markdown and the RSS feed all start from what
 * comes out here and only give it their own form.
 */
export type Link = { url: string; text: string };

export type Block =
  | { type: "text"; html: string }
  | { type: "code"; code: string; language?: string; name?: string; description?: string }
  | { type: "images"; images: ImageAsset[]; viewMode?: string }
  | { type: "quote"; quote: string; source?: string; url?: string }
  | { type: "cta"; headline?: string; description?: string; links: Link[] };

type MaybeBlock = ContentBlock | null | undefined;
type MaybeText = string | null | undefined;
type MaybeLink = { url?: MaybeText; linkUrl?: MaybeText; text?: MaybeText; linkText?: MaybeText } | null | undefined;

/** Links to deleted entries still carry the reference tag of Craft, as in `{entry:12:url||}`. */
const isUnresolved = (url: string) => /^(\{|%7B)/i.test(url);

/** The links of a field. Craft returns links to deleted entries as empty items. */
export const getLinks = (links: readonly MaybeLink[] | null | undefined): Link[] =>
  (links ?? []).flatMap((link) => {
    const url = clean(link?.url) ?? clean(link?.linkUrl);
    return url && !isUnresolved(url) ? [{ url, text: clean(link?.text) ?? clean(link?.linkText) ?? url }] : [];
  });

/** The address of a field that holds a single link. */
export const getUrl = (links: Parameters<typeof getLinks>[0]): string | undefined => getLinks(links)[0]?.url;

/** Text from the editor. A link that leads nowhere becomes plain text. */
export const cleanHtml = (html: MaybeText): string | undefined => {
  if (!clean(html)) return undefined;

  const root = parse(freeSpaces(html ?? ""));
  for (const link of root.querySelectorAll("a")) {
    if (isUnresolved(link.getAttribute("href") ?? "")) link.replaceWith(link.innerHTML);
  }
  return clean(root.toString());
};

const readBlock = (block: MaybeBlock): Block | undefined => {
  if (!block || !("__typename" in block)) return undefined;

  switch (block.__typename) {
    case "block_text_Entry": {
      const html = cleanHtml(block.richText);
      return html ? { type: "text", html } : undefined;
    }
    case "block_code_Entry": {
      const { language, value } = block.codeSnippet ?? {};
      const code = value?.trimEnd();
      if (!code) return undefined;
      return {
        type: "code",
        code,
        language: clean(language),
        name: clean(block.codeSnippetName),
        description: cleanHtml(block.codeSnippetDescription)
      };
    }
    case "block_image_Entry": {
      const images = getImages(block.image);
      return images.length ? { type: "images", images } : undefined;
    }
    case "block_images_Entry": {
      const images = getImages(block.images);
      return images.length
        ? { type: "images", images, viewMode: "imagesViewMode" in block ? block.imagesViewMode : undefined }
        : undefined;
    }
    case "block_quote_Entry": {
      const quote = clean(block.quote);
      if (!quote) return undefined;
      return { type: "quote", quote, source: clean(block.source), url: getUrl(block.hyperLink) };
    }
    case "block_cta_Entry": {
      const links = getLinks(block.hyperLinks);
      const headline = clean(block.headline);
      if (!links.length && !headline) return undefined;
      return { type: "cta", headline, description: cleanHtml(block.description), links };
    }
    default:
      return undefined;
  }
};

/** Everything an entry has to show, in order and without what is empty or broken. */
export const readBlocks = (blocks: readonly MaybeBlock[] | null | undefined): Block[] =>
  (blocks ?? []).flatMap((block) => readBlock(block) ?? []);

/** The description as one line for the large opening sentence. What is bold in Craft stands in ink, the rest in grey. */
export function getOpening(html: string | null | undefined) {
  const root = parse(cleanHtml(html) ?? "");
  for (const strong of root.querySelectorAll("strong")) strong.replaceWith(`<b>${strong.innerHTML}</b>`);
  for (const paragraph of root.querySelectorAll("p")) paragraph.replaceWith(`${paragraph.innerHTML} `);
  return root.toString().trim() || undefined;
}
