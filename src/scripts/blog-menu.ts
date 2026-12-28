import { find } from "./env.js";
import { initGlide } from "./glide.js";

/** Opens the menu of the blog and lets a light surface follow the pointer from cell to cell. */
export function initBlogMenu() {
  const toggle = find("[data-blog-menu-toggle]");
  const menu = find("[data-blog-menu]");
  const cells = find("[data-cells]");
  if (!toggle || !menu || !cells) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(isOpen));
    menu.dataset.blogMenu = isOpen ? "open" : "";
  });
  initGlide(cells);
}
