import { find, findAll, motion } from "./env.js";

/** Marks where the reader is, folds the outline on narrow windows and leads to its headings. */
export function initOutline() {
  const outline = find("[data-outline]");
  const toggle = find("[data-outline-toggle]");
  const label = find("[data-outline-current]");

  if (outline && toggle && label) {
    const links = findAll<HTMLAnchorElement>("a", outline);
    const targets = links.map(({ hash }) => document.getElementById(decodeURIComponent(hash.slice(1))));
    const narrow = matchMedia("(width <= 1180px)");
    const title = label.textContent;
    let current = -1;
    let quietUntil = 0;
    let frame = 0;

    const mark = (index: number) => {
      if (index === current) return;
      current = index;
      links.forEach((link, i) => {
        if (i === index) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      label.textContent = links[index]?.textContent?.trim() ?? title;
    };

    const update = () => {
      frame = 0;
      if (performance.now() < quietUntil) return;
      const line = narrow.matches ? 110 : innerHeight * 0.3;
      mark(targets.findLastIndex((target) => target && target.getBoundingClientRect().top <= line));
    };
    const request = () => (frame ||= requestAnimationFrame(update));

    const fold = (isOpen: boolean) => toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.addEventListener("click", () => fold(toggle.getAttribute("aria-expanded") !== "true"));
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
