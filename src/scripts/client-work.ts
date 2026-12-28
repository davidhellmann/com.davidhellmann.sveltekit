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
    const [button, fold] = [find("button", row), find("[data-fold]", row)];
    if (button) button.ariaExpanded = String(isOpen);
    if (fold) fold.inert = !isOpen;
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
    find("button", row)?.addEventListener("click", () => {
      const willOpen = row.dataset.open !== "true";
      const before = rows.findIndex((other) => other !== row && other.dataset.open === "true");
      const fold = rows[before] && find("[data-fold]", rows[before]);

      cancelAnimationFrame(frame);
      root.style.overflowAnchor = "";
      list.toggleAttribute("data-touched", true);
      if (fold && before < i) keepInPlace(fold);
      if (rows[before]) toggle(rows[before], false);
      toggle(row, willOpen);
    });
  }

  // The window becomes the large one of the next page.
  for (const row of rows) {
    const hero = find("[data-hero]", row);
    for (const link of findAll("a", row)) {
      link.addEventListener("click", () => {
        if (hero) hero.style.viewTransitionName = "hero";
      });
    }
  }
  addEventListener("pageshow", ({ persisted }) => {
    if (persisted) for (const hero of findAll("[data-hero]", list)) hero.style.viewTransitionName = "";
  });
}
