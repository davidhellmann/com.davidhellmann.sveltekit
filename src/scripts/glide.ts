import { find } from "./env.js";

/** One light surface for all links of a menu. It follows the pointer and stays where it is in the gaps. */
export function initGlide(cells: HTMLElement) {
  const glide = find("[data-glide]", cells);
  if (!glide) return;

  cells.addEventListener("pointerover", ({ target, pointerType }) => {
    const cell = (target as Element).closest("a");
    if (!cell || pointerType !== "mouse") return;

    glide.style.cssText = `width: ${cell.offsetWidth}px; height: ${cell.offsetHeight}px; translate: ${cell.offsetLeft}px ${cell.offsetTop}px`;
    // It only travels while it is on. Measuring makes it appear in its new place first.
    void glide.offsetWidth;
    glide.dataset.glide = "on";
  });
  cells.addEventListener("pointerleave", () => (glide.dataset.glide = ""));
}
