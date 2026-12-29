import { clamp, find, findAll, motion } from "./env.js";
import { initViews } from "./views.js";

/* From here on a card counts as covered: its tab takes over and its content rests. */
const COVERED = 0.78;
/** The cards follow the scrolling softly: after this many milliseconds a third of the way is left. */
const LAG = 110;

/** The project cards of the home page: how far they cover each other, their tabs, switches and arrows. */
export function initDeck() {
  const deck = find("[data-deck]");
  if (!deck) return;

  const cards = findAll("[data-card]", deck);
  for (const card of cards) initViews(card);
  initStack(deck, cards);
}

function initStack(deck: HTMLElement, cards: readonly HTMLElement[]) {
  const wide = matchMedia("(width > 1000px)");
  const parts = cards.map((card) => ({
    card,
    tab: find("[data-tab]", card),
    stage: find("[data-stage]", card),
    title: find("[data-title]", card),
    covered: -1
  }));
  const readSize = (name: string) => parseFloat(getComputedStyle(deck).getPropertyValue(name));
  let frame = 0;
  let last = 0;
  /** The card someone chose by its tab. It gets the focus as soon as it lies open. */
  let wanted: HTMLElement | null = null;

  const setCovered = (part: (typeof parts)[number], value: number) => {
    if (part.covered === value) return;
    const { card, tab, stage, title } = part;
    const isCovered = value >= COVERED;
    part.covered = value;
    card.style.setProperty("--covered", value.toFixed(4));
    card.toggleAttribute("data-covered", isCovered);
    if (tab) tab.inert = !isCovered;
    if (stage) stage.inert = isCovered;
    if (wanted === card && !isCovered) {
      wanted = null;
      title?.focus({ preventScroll: true });
    }
  };

  /**
   * Measures all cards first and writes afterwards, so the browser lays out the page only once. Runs on after the
   * scrolling has stopped, until every card has arrived.
   */
  const update = (now: number) => {
    const height = cards[0]?.offsetHeight ?? 0;
    const tab = readSize("--tab-height");
    const tops = cards.map((card) => card.getBoundingClientRect().top);
    const step = 1 - Math.exp(-Math.min(now - last, 50) / LAG);
    let isMoving = false;

    for (const [i, part] of parts.entries()) {
      const [top = 0, next] = [tops[i], tops[i + 1]];
      const share = !wide.matches || next === undefined ? 0 : clamp((top + height - next) / (height - tab), 0, 1);
      const goal = motion.matches ? share : Number(share > 0.8);
      const rest = goal - part.covered;
      const isThere = !motion.matches || part.covered < 0 || Math.abs(rest) < 0.001;
      setCovered(part, isThere ? goal : part.covered + rest * step);
      isMoving ||= !isThere;
    }
    last = now;
    frame = isMoving ? requestAnimationFrame(update) : 0;
  };
  const schedule = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(update);
  };

  /** Scrolls to the place where this card lies open. */
  const open = (card: HTMLElement, index: number) => {
    const sticky = parseFloat(getComputedStyle(cards[0] ?? card).top) || 0;
    const start = deck.getBoundingClientRect().top + scrollY;
    wanted = card;
    scrollTo({
      top: start + index * (card.offsetHeight + readSize("--gap") - readSize("--tab-height")) - sticky,
      behavior: motion.matches ? "smooth" : "instant"
    });
  };

  for (const [i, { card, tab }] of parts.entries()) tab?.addEventListener("click", () => open(card, i));

  new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) addEventListener("scroll", schedule, { passive: true });
    else removeEventListener("scroll", schedule);
    schedule();
  }).observe(deck);
  addEventListener("resize", schedule);
  addEventListener("wheel", () => (wanted = null), { passive: true });
}
