import type { ThemeRegistration } from "shiki/core";

/**
 * "Sumi" — a monochrome ink theme for code plates on the black page.
 * Tokens differ by lightness and weight/style rather than hue, so code blocks
 * stay black & white like the rest of the travel diary.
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
      settings: { foreground: "#ffffff", fontStyle: "bold" }
    },
    {
      scope: ["string", "string.quoted", "string.template", "markup.inline.raw"],
      settings: { foreground: "#bdbdbd" }
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character", "support.constant"],
      settings: { foreground: "#ffffff" }
    },
    {
      scope: ["entity.name.function", "support.function", "meta.function-call entity.name.function"],
      settings: { foreground: "#ffffff", fontStyle: "underline" }
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "entity.name.tag"],
      settings: { foreground: "#f2f2f2", fontStyle: "bold" }
    },
    {
      scope: ["entity.other.attribute-name", "support.type.property-name", "meta.object-literal.key"],
      settings: { foreground: "#cfcfcf", fontStyle: "italic" }
    },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#9e9e9e" } },
    { scope: ["variable", "variable.other"], settings: { foreground: "#e8e8e8" } },
    { scope: ["markup.heading", "markup.bold"], settings: { foreground: "#ffffff", fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
    { scope: ["invalid"], settings: { foreground: "#ffffff", fontStyle: "underline" } }
  ]
};
