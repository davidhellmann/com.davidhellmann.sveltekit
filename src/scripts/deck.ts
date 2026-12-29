import { find, findAll, swipe } from "./env.js";
import { initViews } from "./views.js";

/** The project cards of the home page: their switches and arrows, and what comes with stacking or swiping them. */
export function initDeck() {
  const deck = find("[data-deck]");
  if (!deck) return;

  const cards = findAll("[data-card]", deck);
  for (const card of cards) initViews(card);

  // The style sheets decide which of the two it is. Each brings its script only where it is needed.
  const startStack = async () => (await import("./deck-stack.js")).initStack(deck, cards);
  const startSwipe = async () => (await import("./deck-swipe.js")).initSwipe(cards);
  void (swipe.matches ? startSwipe : startStack)();
  swipe.addEventListener("change", swipe.matches ? startStack : startSwipe, { once: true });
}
