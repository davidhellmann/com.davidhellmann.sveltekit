import { find, findAll, motion, wait } from "./env.js";

/** As long as a row takes to open (`--time-medium`). */
const DURATION = 500;

const isOpen = ({ dataset }: HTMLElement) => dataset.open === "true";
const toggle = (row: HTMLElement, willOpen: boolean) => {
  row.dataset.open = String(willOpen);
  const button = find("button", row);
  if (button) button.ariaExpanded = String(willOpen);
};

/**
 * Closes a project above the one that was clicked, and the page scrolls along. A page only scrolls by whole pixels, so
 * the project shrinks by whole pixels as well. With fractions all words below would tremble.
 */
function closeAbove(row: HTMLElement) {
  const { style: page } = document.documentElement;
  const { style, offsetHeight } = find("[data-fold]", row) ?? row;
  const start = performance.now();
  let height = offsetHeight;
  page.overflowAnchor = style.transition = "none";
  toggle(row, false);

  const step = () => {
    const rest = motion.matches ? Math.max(0, 1 - (performance.now() - start) / DURATION) : 0;
    const next = Math.round(offsetHeight * rest ** 4);
    style.gridTemplateRows = `${next}px`;
    scrollBy({ top: next - height, behavior: "instant" });
    height = next;
    if (next) requestAnimationFrame(step);
    else page.overflowAnchor = style.cssText = "";
  };
  step();
}

/** At most one project is open. It opens where it stands, then the page scrolls as far as it takes to see it. */
export function initClientWork() {
  const rows = findAll("[data-client-work] [data-project]");

  for (const [i, row] of rows.entries()) {
    // Without JavaScript every project is open, so the page itself tells no one that some are closed.
    toggle(row, !i);

    find("button", row)?.addEventListener("click", async () => {
      const open = rows.findIndex(isOpen);
      const other = rows[open];
      toggle(row, open !== i);
      if (other && open < i) closeAbove(other);
      else if (other) toggle(other, false);

      const { matches: isMoving } = motion;
      if (isMoving) await wait(DURATION);
      if (isOpen(row)) row.scrollIntoView({ block: "nearest", behavior: isMoving ? "smooth" : "instant" });
    });
  }
}
