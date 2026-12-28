import { find } from "./env.js";

/** Opens the menu of the blog and lets a light surface follow the pointer from cell to cell. */
export function initBlogMenu() {
  const toggle = find("[data-blog-menu-toggle]");
  const menu = find("[data-blog-menu]");
  const cells = find("[data-cells]");
  const glide = find("[data-glide]");

  if (toggle && menu && cells && glide) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(isOpen));
      menu.dataset.blogMenu = isOpen ? "open" : "";
    });

    /* One light surface for all cells. It follows the pointer and stays where it is in the gaps. */
    cells.addEventListener("pointerover", ({ target, pointerType }) => {
      const cell = (target as Element).closest("a");
      if (!cell || pointerType !== "mouse") return;

      const isHidden = Number(getComputedStyle(glide).opacity) < 0.05;
      if (isHidden) glide.style.transition = "none";
      glide.style.width = `${cell.offsetWidth}px`;
      glide.style.height = `${cell.offsetHeight}px`;
      glide.style.translate = `${cell.offsetLeft}px ${cell.offsetTop}px`;
      if (isHidden) {
        void glide.offsetWidth;
        glide.style.transition = "";
      }
      glide.dataset.glide = "on";
    });
    cells.addEventListener("pointerleave", () => (glide.dataset.glide = ""));
  }
}
