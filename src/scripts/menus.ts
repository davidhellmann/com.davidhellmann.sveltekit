import { find, findAll } from "./env.js";
import { initGlide } from "./glide.js";

/** The menu of the header and the small one at the bottom right. Both are popovers and open without this. */
export function initMenus() {
  const menu = find("[data-menu]");
  if (menu) initGlide(menu);

  // The small one comes after 120 px of scrolling, the header is out of sight then.
  const quick = find("[data-quick]");
  addEventListener("scroll", () => quick?.toggleAttribute("data-shown", scrollY > 120), { passive: true });

  // Coming back with the browser button must not show an open menu.
  addEventListener("pagehide", () => {
    for (const popover of findAll("[popover]")) popover.hidePopover?.();
  });
}
