import { findAll } from "./env.js";

/*
 * Light or dark code. One button switches every block, and the choice is kept for the next visit.
 * The first look at the storage happens inline in ArticleBody.astro, before the page is painted.
 */
const KEY = "codeTheme";
const root = document.documentElement;

const read = () => {
  try {
    return localStorage.getItem(KEY) === "dark";
  } catch {
    return root.dataset.code === "dark";
  }
};

export function initCodeTheme() {
  const buttons = findAll<HTMLButtonElement>("[data-code-switch]");

  const show = (isDark: boolean) => {
    if (isDark) root.dataset.code = "dark";
    else delete root.dataset.code;
    for (const button of buttons) button.ariaPressed = String(isDark);
  };

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const isDark = root.dataset.code !== "dark";
      try {
        localStorage.setItem(KEY, isDark ? "dark" : "light");
      } catch {
        /* Storage is blocked: the choice holds for this page. */
      }
      show(isDark);
    });
  }

  show(read());
  // Another tab, or a page the browser had kept or prepared, may be behind.
  addEventListener("storage", () => show(read()));
  addEventListener("pageshow", ({ persisted }) => persisted && show(read()));
}
