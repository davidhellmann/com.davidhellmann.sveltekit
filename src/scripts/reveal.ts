import { findAll } from "./env.js";

/*
 * Waypoints: elements with data-reveal fade in when they scroll into view, and the pictures in them settle.
 * Only what starts below the window waits for its entrance. The first screen is never touched, so it paints at once.
 */
export function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;

      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const element = target as HTMLElement;
        const isWaiting = element.dataset.reveal === "waiting";

        if (!isWaiting && boundingClientRect.top >= innerHeight) {
          element.dataset.reveal = "waiting";
          continue;
        }

        if (isWaiting && !isIntersecting && boundingClientRect.top > 0) continue;

        observer.unobserve(element);
        if (!isWaiting) continue;

        element.style.setProperty("--reveal-delay", `${Math.min(order++, 6) * 70}ms`);
        element.dataset.reveal = "shown";
        element.addEventListener("transitionend", ({ target: ended }) => {
          if (ended !== element) return;
          delete element.dataset.reveal;
          element.style.removeProperty("--reveal-delay");
        });
      }
    },
    { rootMargin: "0px 0px -6% 0px" }
  );

  for (const element of findAll("[data-reveal]")) observer.observe(element);
}
