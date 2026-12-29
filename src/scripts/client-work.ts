import { find, findAll } from "./env.js";

/* A little longer than the fold takes to open or close. */
const SETTLE = 1000;

/**
 * At most one project is open. When one closes above the row that was clicked, the page scrolls along, so the row stays
 * under the pointer.
 */
export function initClientWork() {
  const list = find("[data-client-work]");
  if (!list) return;

  const root = document.documentElement;
  const rows = findAll("[data-project]", list);
  let frame = 0;

  const toggle = (row: HTMLElement, isOpen: boolean) => {
    row.dataset.open = String(isOpen);
    const button = find("[data-project-toggle]", row);
    if (button) button.ariaExpanded = String(isOpen);
  };

  /** Balances every pixel the closing fold loses. */
  const keepInPlace = (fold: HTMLElement) => {
    const end = performance.now() + SETTLE;
    let height = fold.offsetHeight;
    root.style.overflowAnchor = "none";

    const step = () => {
      const now = fold.offsetHeight;
      if (now !== height) scrollBy({ top: now - height, behavior: "instant" });
      height = now;
      if (performance.now() < end) frame = requestAnimationFrame(step);
      else root.style.overflowAnchor = "";
    };
    frame = requestAnimationFrame(step);
  };

  for (const [i, row] of rows.entries()) {
    // Without JavaScript every project is open, so the page itself tells no one that some are closed.
    toggle(row, i === 0);

    // The pictures load when the list comes near. Reaching for a row unpacks its picture, so nothing has to while it opens.
    for (const type of ["pointerenter", "focusin"]) {
      row.addEventListener(type, () =>
        find<HTMLImageElement>("[data-fold] img", row)
          ?.decode()
          .catch(() => {})
      );
    }

    find("[data-project-toggle]", row)?.addEventListener("click", () => {
      const willOpen = row.dataset.open !== "true";
      const before = rows.findIndex((other) => other !== row && other.dataset.open === "true");
      const fold = rows[before] && find("[data-fold]", rows[before]);

      cancelAnimationFrame(frame);
      root.style.overflowAnchor = "";
      if (fold && before < i) keepInPlace(fold);
      if (rows[before]) toggle(rows[before], false);
      toggle(row, willOpen);
    });
  }
}
