import { find, findAll, motion } from "./env.js";

/**
 * Every project opens where it stands and the others stay as they are, so nothing above the pointer ever moves. When it
 * is open, the page scrolls once, just as far as it takes to see it.
 */
export function initClientWork() {
  for (const [i, row] of findAll("[data-client-work] [data-project]").entries()) {
    const button = find("[data-project-toggle]", row);
    const fold = find("[data-fold]", row);
    if (!button || !fold) continue;

    // Without JavaScript every project is open, so the page itself tells no one that some are closed.
    button.ariaExpanded = String(i === 0);

    // The pictures load when the list comes near. Reaching for a row unpacks its picture, so nothing has to while it opens.
    for (const type of ["pointerenter", "focusin"]) {
      row.addEventListener(type, () => {
        find<HTMLImageElement>("img", fold)
          ?.decode()
          .catch(() => {});
      });
    }

    button.addEventListener("click", async () => {
      const isOpen = row.dataset.open !== "true";
      row.dataset.open = button.ariaExpanded = String(isOpen);
      await Promise.allSettled(fold.getAnimations().map(({ finished }) => finished));
      if (isOpen && row.dataset.open === "true") {
        row.scrollIntoView({ block: "nearest", behavior: motion.matches ? "smooth" : "instant" });
      }
    });
  }
}
