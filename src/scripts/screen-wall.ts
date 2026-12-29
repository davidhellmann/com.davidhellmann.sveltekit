import { EASE, find, findAll, motion } from "./env.js";

/** Cuts the wall of pages off and opens it. */
export function initScreenWall() {
  const wall = find("[data-wall]");
  const cut = wall && find("[data-wall-cut]", wall);
  const more = wall && find("[data-wall-more]", wall);

  if (wall && cut && more) {
    const sheets = findAll("[data-zoom]", cut);
    let width = 0;
    // What lies below the cut cannot be seen, so the keyboard skips it as well. Turning a phone moves the cut.
    const measure = () => {
      if (width === innerWidth) return;
      width = innerWidth;
      wall.toggleAttribute("data-open", false);
      const bottom = cut.getBoundingClientRect().bottom - 80;
      const isShort = cut.scrollHeight <= cut.clientHeight + 80;
      wall.toggleAttribute("data-open", isShort);
      for (const sheet of sheets) sheet.inert = !isShort && sheet.getBoundingClientRect().top > bottom;
    };
    measure();
    addEventListener("resize", measure);

    more.addEventListener("click", () => {
      removeEventListener("resize", measure);
      const from = cut.clientHeight;
      for (const sheet of sheets) sheet.inert = false;
      wall.toggleAttribute("data-open", true);
      cut.focus({ preventScroll: true });
      if (!motion.matches) return;
      const to = Math.min(cut.scrollHeight, from + innerHeight);
      cut.animate({ height: [`${from}px`, `${to}px`] }, { duration: 900, easing: EASE });
    });
  }
}
