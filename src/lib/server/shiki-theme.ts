import type { ThemeRegistration } from "shiki/core";

/**
 * "Sumi" — ink-black code plates with the site's accent colours, lightened for the dark
 * ground: vermilion (shu) keywords, butter strings, sand numbers, wash-blue functions.
 * Comments and punctuation stay grey, so the colour marks only what carries meaning.
 */
export const sumiTheme: ThemeRegistration = {
  name: "sumi",
  type: "dark",
  colors: {
    "editor.background": "#1b1b1b",
    "editor.foreground": "#e8e8e8"
  },
  settings: [
    { settings: { foreground: "#e8e8e8", background: "#1b1b1b" } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#8a8a8a", fontStyle: "italic" } },
    {
      scope: ["keyword", "storage", "storage.type", "keyword.control", "keyword.operator.new", "variable.language"],
      settings: { foreground: "#ff7452" }
    },
    {
      scope: ["string", "string.quoted", "string.template", "markup.inline.raw"],
      settings: { foreground: "#f3dc8e" }
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character", "support.constant"],
      settings: { foreground: "#f5b98a" }
    },
    {
      scope: ["entity.name.function", "support.function", "meta.function-call entity.name.function"],
      settings: { foreground: "#8fc6e6" }
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "entity.name.tag"],
      settings: { foreground: "#ff9f86" }
    },
    {
      scope: ["entity.other.attribute-name", "support.type.property-name", "meta.object-literal.key"],
      settings: { foreground: "#bcd8e8", fontStyle: "italic" }
    },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#9e9e9e" } },
    { scope: ["variable", "variable.other"], settings: { foreground: "#e8e8e8" } },
    { scope: ["markup.heading", "markup.bold"], settings: { foreground: "#ff7452", fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
    { scope: ["invalid"], settings: { foreground: "#ff7452", fontStyle: "underline" } }
  ]
};
