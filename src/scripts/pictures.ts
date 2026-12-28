/*
 * A picture comes out of its grey area instead of popping in. Without contrast it is as flat and grey as the area, then
 * it gains contrast. Nothing waits for this script: without it the picture is simply there.
 */
const FLAT = "contrast(0) brightness(1.83)";

export function initPictures() {
  // Load events do not bubble, but they can be caught on their way down.
  document.addEventListener(
    "load",
    ({ target }) => {
      if (!(target instanceof HTMLImageElement) || !target.matches('[data-picture][loading="lazy"]')) return;
      target.animate({ filter: [FLAT, "contrast(1) brightness(1)"] }, { duration: 600, easing: "ease-out" });
    },
    true
  );
}
