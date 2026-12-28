import { find, motion } from "./env.js";

/*
 * A page inside of the page must not catch the scroll wheel. So it only scrolls after the mouse has stood still on it
 * for a moment. A short nudge shows that there is more below.
 */
const HOLD = 800;
const NUDGE = 1300;
/* Counts as moving until this long after the last movement, in ms. */
const REST = 120;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

export function initScrollWindow() {
  const port = find("[data-scroll-window]");
  const hint = find("[data-scroll-hint]");
  const thumb = port?.nextElementSibling as HTMLElement | null;
  if (!port || !hint || !thumb) return;

  let isOver = false;
  let wasNudged = false;
  let isNudging = false;
  let held = 0;
  let last = 0;
  let moved = 0;
  let scrolled = -Infinity;
  let frame = 0;
  let timer = 0;

  const isFree = () => port.hasAttribute("data-free");
  const canScroll = () => port.scrollHeight > port.clientHeight + 8;

  const drawThumb = () => {
    const { clientHeight, scrollHeight, scrollTop } = port;
    const height = Math.max(32, ((clientHeight - 10) * clientHeight) / scrollHeight);
    const share = scrollTop / Math.max(1, scrollHeight - clientHeight);
    thumb.style.setProperty("--thumb-height", `${height}px`);
    thumb.style.setProperty("--thumb-top", `${5 + (clientHeight - 10 - height) * share}px`);
  };

  const free = () => {
    port.toggleAttribute("data-free", true);
    drawThumb();
  };

  const stopNudge = () => {
    isNudging = false;
    port.toggleAttribute("data-peek", false);
  };

  const nudge = () => {
    if (wasNudged || !motion.matches || port.scrollTop) return;
    wasNudged = isNudging = true;
    port.toggleAttribute("data-peek", true);
    const distance = Math.min(port.clientHeight * 0.15, port.scrollHeight - port.clientHeight);
    const start = performance.now();

    const step = (now: number) => {
      if (!isNudging) return;
      const t = Math.min(1, Math.max(0, now - start) / NUDGE);
      port.scrollTop = distance * (t < 0.45 ? ease(t / 0.45) : 1 - ease((t - 0.45) / 0.55));
      drawThumb();
      if (t < 1) requestAnimationFrame(step);
      else stopNudge();
    };
    requestAnimationFrame(step);
  };

  const count = (now: number) => {
    frame = 0;
    if (!isOver || isFree()) return;
    const isPageStill = now - scrolled > REST;

    if (isPageStill && !hint.hasAttribute("data-shown")) {
      hint.toggleAttribute("data-done", false);
      hint.toggleAttribute("data-shown", true);
      nudge();
    }
    if (isPageStill && now - moved > REST) held += now - last;
    last = now;
    hint.style.setProperty("--progress", String(Math.min(1, held / HOLD)));

    if (held < HOLD) {
      frame = requestAnimationFrame(count);
      return;
    }
    free();
    hint.toggleAttribute("data-done", true);
    timer = window.setTimeout(() => hint.toggleAttribute("data-shown", false), 1600);
  };

  port.addEventListener("pointerenter", ({ pointerType }) => {
    if (pointerType !== "mouse" || !canScroll()) return;
    isOver = true;
    held = 0;
    last = moved = performance.now();
    if (!frame) frame = requestAnimationFrame(count);
  });

  port.addEventListener("pointerleave", () => {
    isOver = false;
    clearTimeout(timer);
    hint.toggleAttribute("data-shown", false);
    if (!port.matches(":focus-visible")) port.toggleAttribute("data-free", false);
  });

  port.addEventListener("focus", () => port.matches(":focus-visible") && canScroll() && free());
  port.addEventListener("blur", () => isOver || port.toggleAttribute("data-free", false));
  port.addEventListener("scroll", () => isNudging || drawThumb(), { passive: true });

  addEventListener(
    "pointermove",
    ({ clientX, clientY }) => {
      moved = performance.now();
      if (!isOver) return;
      hint.style.left = `${Math.min(clientX + 18, innerWidth - hint.offsetWidth - 12)}px`;
      hint.style.top = `${Math.min(clientY + 20, innerHeight - 56)}px`;
    },
    { passive: true }
  );
  addEventListener(
    "wheel",
    () => {
      moved = performance.now();
      stopNudge();
      if (isFree()) hint.toggleAttribute("data-shown", false);
    },
    { passive: true }
  );
  addEventListener("scroll", () => (scrolled = performance.now()), { passive: true });
}
