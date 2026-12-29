import { clamp, find, findAll, motion, swipe } from "./env.js";

/** The browser does the swiping. This tells the cards how many lie on top of them, and the dots which one is open. */
export function initSwipe(cards: readonly HTMLElement[]) {
  const view = find("[data-deck-window]");
  if (!view) return;
  const dots = findAll("[data-dot]");
  const arrows = findAll("[data-deck-step]");
  let active = 0;
  /** Where the cards are on their way to after a click, so quick clicks add up. */
  let goal = 0;
  let isTravelling = false;

  const readStep = () => (view.scrollWidth - view.clientWidth) / (cards.length - 1) || 1;
  const draw = () => {
    if (!swipe.matches) return;
    const place = view.scrollLeft / readStep();
    active = clamp(Math.round(place), 0, cards.length - 1);
    if (!isTravelling || Math.abs(place - goal) < 0.01) {
      isTravelling = false;
      goal = active;
    }
    for (const arrow of arrows) arrow.ariaDisabled = String(!cards[active + Number(arrow.dataset.deckStep)]);
    for (const [i, card] of cards.entries()) card.style.setProperty("--depth", clamp(place - i, 0, 2).toFixed(3));
    for (const [i, dot] of dots.entries()) dot.ariaCurrent = i === active ? "true" : null;
  };
  const go = (index: number) => {
    if (!swipe.matches || index === goal || !cards[index]) return;
    goal = index;
    isTravelling = true;
    view.scrollTo({ left: index * readStep(), behavior: motion.matches ? "smooth" : "instant" });
  };

  for (const arrow of arrows) arrow.addEventListener("click", () => go(goal + Number(arrow.dataset.deckStep)));
  for (const [i, dot] of dots.entries()) dot.addEventListener("click", () => go(i));
  for (const [i, card] of cards.entries()) {
    // A covered card is in view for the browser, so it would keep the focus out of sight.
    card.addEventListener("focusin", () => go(i));
    card.addEventListener("click", () => go(i));
  }
  // Whoever takes over with a finger or the wheel decides where it goes.
  for (const type of ["pointerdown", "wheel"])
    view.addEventListener(type, () => (isTravelling = false), { passive: true });
  view.addEventListener("scroll", draw, { passive: true });
  addEventListener("resize", draw);
  draw();

  // Pictures at the side only load when they come into view, which is too late for a swipe.
  new IntersectionObserver(([entry], observer) => {
    if (!entry?.isIntersecting || !swipe.matches) return;
    observer.disconnect();
    for (const card of cards)
      for (const image of findAll<HTMLImageElement>("[data-tile] img", card).slice(0, 3)) image.loading = "eager";
  }).observe(view);
}
