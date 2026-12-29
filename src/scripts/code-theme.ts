import { findAll } from "./env.js";

/*
 * Light code, dark code, or auto: dark from 8 in the evening to 7 in the morning, by the clock of the visitor.
 * One button switches every block, and the choice is kept for the next visit.
 * The first look at the storage happens inline in ArticleBody.astro, before the page is painted, with the same hours.
 */
const KEY = "codeTheme";
const MODES = ["light", "dark", "auto"];
const { dataset } = document.documentElement;

const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return dataset.codeMode;
  }
};

export function initCodeTheme() {
  const buttons = findAll<HTMLButtonElement>("[data-code-switch]");

  const show = (mode = read()) => {
    const hour = new Date().getHours();
    const isDark = mode === "dark" || (mode === "auto" && (hour >= 20 || hour < 7));

    if (isDark) dataset.code = "dark";
    else delete dataset.code;
    if (mode === "dark" || mode === "auto") dataset.codeMode = mode;
    else delete dataset.codeMode;

    const label = `Code colours: ${mode === "auto" ? "auto, dark at night" : (dataset.codeMode ?? "light")}`;
    for (const button of buttons) button.title = button.ariaLabel = label;
  };

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const mode = MODES[(MODES.indexOf(dataset.codeMode ?? "light") + 1) % MODES.length];
      try {
        localStorage.setItem(KEY, mode ?? "light");
      } catch {
        /* Storage is blocked: the choice holds for this page. */
      }
      show(mode);
    });
  }

  show();
  // Another tab, a page the browser had kept or prepared, or the hour may have changed.
  addEventListener("storage", () => show());
  addEventListener("pageshow", ({ persisted }) => persisted && show());
  document.addEventListener("visibilitychange", () => show());
  setInterval(show, 60_000);
}
