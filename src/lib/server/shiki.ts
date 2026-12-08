import { createHighlighterCoreSync, type HighlighterCore, type LanguageRegistration } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import css from "shiki/langs/css.mjs";
import graphql from "shiki/langs/graphql.mjs";
import html from "shiki/langs/html.mjs";
import js from "shiki/langs/javascript.mjs";
import json from "shiki/langs/json.mjs";
import markdown from "shiki/langs/markdown.mjs";
import php from "shiki/langs/php.mjs";
import shell from "shiki/langs/shell.mjs";
import twig from "shiki/langs/twig.mjs";
import typescript from "shiki/langs/typescript.mjs";
import yaml from "shiki/langs/yaml.mjs";
import { sumiTheme as theme } from "#lib/server/shiki-theme.js";
import { isContentBlockType, type ContentBuilderBlock } from "#lib/components/builders/content-blocks.js";

const languageMap: Record<string, LanguageRegistration[]> = {
  javascript: js,
  css,
  graphql,
  html,
  json,
  markdown,
  php,
  shell,
  twig,
  typescript,
  yaml
};

const languageAliases: Record<string, string> = {
  js: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  ts: "typescript",
  mts: "typescript",
  cts: "typescript",
  sh: "shell",
  bash: "shell",
  zsh: "shell",
  yml: "yaml",
  md: "markdown"
};

let highlighter: HighlighterCore | undefined;

function getHighlighter(): HighlighterCore {
  if (!highlighter) {
    highlighter = createHighlighterCoreSync({
      themes: [theme],
      langs: Object.values(languageMap),
      engine: createJavaScriptRegexEngine()
    });
  }
  return highlighter;
}

function resolveLanguage(language?: string): string {
  const normalized = language?.trim().toLowerCase() ?? "";
  const canonical = languageAliases[normalized] ?? normalized;
  return canonical in languageMap ? canonical : "javascript";
}

export function highlightCode(code: string, language?: string): string {
  const lang = resolveLanguage(language);
  return getHighlighter().codeToHtml(code, { lang, theme });
}

export function highlightContentBlocks<T extends ContentBuilderBlock>(blocks: readonly T[] | null | undefined): T[] {
  if (!blocks) return [];

  return blocks.map((block) => {
    if (isContentBlockType(block, "block_code_Entry") && block.codeSnippet?.value) {
      return {
        ...block,
        highlightedHtml: highlightCode(block.codeSnippet.value, block.codeSnippet.language)
      };
    }

    return block;
  });
}
