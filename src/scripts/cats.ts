import { find } from "./env.js";

/** Runs once, as soon as the element comes near the window. What a style sheet hides never does. */
const whenNear = (selector: string, start: (element: HTMLElement) => unknown) => {
  const element = find(selector);
  if (!element) return;
  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      start(element);
    },
    { rootMargin: "300px" }
  ).observe(element);
};

/** The cats load when they are needed: the one of the reading line and the two on the edge of the paper. */
export function initCats() {
  whenNear("[data-reading]", async (line) => (await import("./reading-cat.js")).startReading(line));
  whenNear("[data-paper-cat]", async (stage) => (await import("./paper-cat.js")).startPaperCats(stage));
}
