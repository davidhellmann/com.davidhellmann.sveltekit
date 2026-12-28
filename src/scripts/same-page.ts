import { motion } from "./env.js";

/*
 * A link to the page that is already open would load it again, with the whole page change. It leads to the top instead
 * and closes the menu it may stand in. `data-reload` marks links that are meant to load again.
 */
export function initSamePage() {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;

    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link || link.target || link.hash || "reload" in link.dataset) return;
    if (link.href !== location.href.split("#")[0]) return;

    event.preventDefault();
    link.closest("dialog")?.close();
    scrollTo({ top: 0, behavior: motion.matches ? "smooth" : "instant" });
  });
}
