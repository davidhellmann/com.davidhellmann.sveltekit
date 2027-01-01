import { find, findAll, getZoom, motion } from "./env.js";

/** Marks where the reader is, folds the outline on narrow windows and leads to its headings. */
export function initOutline() {
  const outline = find("[data-outline]");
  const toggle = find("[data-outline-toggle]");
  const label = find("[data-outline-current]");

  if (outline && toggle && label) {
    const links = findAll<HTMLAnchorElement>("a", outline);
    const targets = links.map(({ hash }) => document.getElementById(decodeURIComponent(hash.slice(1))));
    const narrow = matchMedia("(width <= 73.75rem)");
    const title = label.textContent;
    let current = -1;
    let quietUntil = 0;
    let frame = 0;

    /** A long outline scrolls along, so the active item is never out of sight. */
    const keepInView = (link?: HTMLElement) => {
      if (outline.scrollHeight <= outline.clientHeight) return;
      const box = outline.getBoundingClientRect();
      const item = link?.getBoundingClientRect();
      const top = item ? outline.scrollTop + item.top - box.top - (box.height - item.height) / 2 : 0;
      outline.scrollTo({ top, behavior: motion.matches ? "smooth" : "auto" });
    };

    const mark = (index: number) => {
      if (index === current) return;
      current = index;
      for (const link of links) link.ariaCurrent = link === links[index] ? "location" : null;
      label.textContent = links[index]?.textContent?.trim() ?? title;
      if (!narrow.matches) keepInView(links[index]);
    };

    const update = () => {
      frame = 0;
      if (performance.now() < quietUntil) return;
      const line = narrow.matches
        ? parseFloat(getComputedStyle(outline).top) + toggle.offsetHeight + 42 * getZoom()
        : innerHeight * 0.3;
      mark(targets.findLastIndex((target) => target && target.getBoundingClientRect().top <= line));
    };
    const request = () => (frame ||= requestAnimationFrame(update));

    const fold = (isOpen: boolean) => (toggle.ariaExpanded = String(isOpen));
    toggle.addEventListener("click", () => fold(toggle.ariaExpanded !== "true"));
    document.addEventListener("pointerdown", ({ target }) => {
      if (!outline.contains(target as Node)) fold(false);
    });
    outline.addEventListener("keydown", ({ key }) => {
      if (key !== "Escape") return;
      fold(false);
      toggle.focus();
    });

    outline.addEventListener("click", (event) => {
      const index = links.indexOf((event.target as Element).closest("a") as HTMLAnchorElement);
      const target = targets[index];
      if (!target) return;

      event.preventDefault();
      fold(false);
      mark(index);
      quietUntil = performance.now() + 900;
      history.replaceState(null, "", links[index]?.hash);
      target.scrollIntoView({ behavior: motion.matches ? "smooth" : "auto" });
      target.focus({ preventScroll: true });
      if (!target.matches("figure")) return;
      target.dataset.hit = "";
      setTimeout(() => delete target.dataset.hit, 700);
    });

    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    request();
  }
}
