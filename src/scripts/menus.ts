import { find, findAll } from "./env.js";
import { initGlide } from "./glide.js";

/** The menu of the header and the small one at the bottom right. Both are popovers and open without this. */
export function initMenus() {
  const menu = find("[data-menu]");
  if (menu) initGlide(menu);

  // The small one comes after 120 px of scrolling, the header is out of sight then.
  const quick = find("[data-quick]");
  const glass = find("[data-quick-glass]");
  let end = 0;
  // Half a window more above and below, but not further than the page, or it would grow.
  const cover = () => {
    if (!glass || !end) return;
    const top = Math.max(0, scrollY - innerHeight / 2);
    glass.style.top = `${top}px`;
    glass.style.height = `${Math.min(innerHeight * 2, end - top)}px`;
  };
  const scrolled = () => {
    quick?.toggleAttribute("data-shown", scrollY > 120);
    cover();
  };
  addEventListener("scroll", scrolled, { passive: true });
  find("[popover]", quick ?? undefined)?.addEventListener("beforetoggle", (event) => {
    end = (event as ToggleEvent).newState === "open" ? document.documentElement.scrollHeight : 0;
    cover();
  });

  // Coming back with the browser button must not show an open menu.
  addEventListener("pagehide", () => {
    for (const popover of findAll("[popover]")) popover.hidePopover?.();
  });
}
