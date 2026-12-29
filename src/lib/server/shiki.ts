import {
  createHighlighterCoreSync,
  type HighlighterCore,
  type LanguageRegistration,
  type ShikiTransformer
} from "shiki/core";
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
import theme from "shiki/themes/synthwave-84.mjs";
import { samples } from "./shiki-samples.js";

export const languageMap: Record<string, LanguageRegistration[]> = {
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

/*
 * Synthwave '84 for a light page: the colours of the theme become tokens, their light values are in styles/tokens.css.
 */
const colors: Record<string, string> = {
  "#848bbd": "var(--code-comment)",
  "#fede5d": "var(--code-keyword)",
  "#36f9f6": "var(--code-function)",
  "#ff7edb": "var(--code-text)",
  "#ff7edbff": "var(--code-text)",
  "#72f1b8": "var(--code-text)",
  "#ff8b39": "var(--code-string)",
  "#dd5500": "var(--code-string)",
  "#d50": "var(--code-string)",
  "#f97e72": "var(--code-number)",
  "#2ee2fa": "var(--code-number)",
  "#fe4450": "var(--code-type)",
  "#b6b1b1": "var(--code-punctuation)",
  "#b6b1b1cc": "var(--code-punctuation)",
  "#ffffffee": "var(--code-punctuation)",
  "#bbbbbb": "var(--code-punctuation)"
};

/** Drops the styles of the theme and tells every line how far it is indented, so long lines wrap below their start. */
const cleanUp: ShikiTransformer = {
  pre: (node) => {
    node.properties = {};
  },
  line(node, line) {
    const text = this.source.split("\n")[line - 1] ?? "";
    const indent = text.match(/^\s*/)?.[0].replaceAll("\t", "  ").length ?? 0;
    node.properties = { "data-line": "", style: `--indent:${indent}` };
  }
};

let highlighter: HighlighterCore | undefined;

function getHighlighter(): HighlighterCore {
  highlighter ??= createHighlighterCoreSync({
    themes: [theme],
    langs: Object.values(languageMap),
    engine: createJavaScriptRegexEngine()
  });
  return highlighter;
}

function resolveLanguage(language?: string): string {
  const normalized = language?.trim().toLowerCase() ?? "";
  const canonical = languageAliases[normalized] ?? normalized;
  return canonical in languageMap ? canonical : "text";
}

export function highlightCode(code: string, language?: string): string {
  return getHighlighter().codeToHtml(code, {
    lang: resolveLanguage(language),
    theme,
    colorReplacements: colors,
    transformers: [cleanUp]
  });
}

/**
 * Shiki prepares the rules of a language when it meets them for the first time, for Twig that takes a fifth of a second.
 * This does it before a visitor has to wait. Between two languages the server has time for its visitors.
 */
export async function warmUpHighlighter(pauseMs = 50): Promise<void> {
  for (const [language, sample] of Object.entries(samples)) {
    highlightCode(sample, language);
    await new Promise((resolve) => setTimeout(resolve, pauseMs).unref());
  }
}
