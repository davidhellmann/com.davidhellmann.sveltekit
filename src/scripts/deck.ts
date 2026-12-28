import { calm, clamp, find, findAll, wrap } from "./env.js";

/* From here on a card counts as covered: its tab takes over and its content rests. */
const COVERED = 0.78;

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
    title: find("h2", card)
  }));
  const readSize = (name: string) => parseFloat(getComputedStyle(deck).getPropertyValue(name));
  let frame = 0;
  /** The card someone chose by its tab. It gets the focus as soon as it lies open. */
  let wanted: HTMLElement | null = null;

  const setCovered = ({ card, tab, stage, title }: (typeof parts)[number], value: number) => {
    const isCovered = value >= COVERED;
    card.style.setProperty("--covered", value.toFixed(3));
    card.toggleAttribute("data-covered", isCovered);
    if (tab) tab.inert = !isCovered;
    if (stage) stage.inert = isCovered;
    if (wanted === card && !isCovered) {
      wanted = null;
      title?.focus({ preventScroll: true });
    }
  };

  /** Measures all cards first and writes afterwards, so the browser lays out the page only once. */
  const update = () => {
    frame = 0;
    const height = cards[0]?.offsetHeight ?? 0;
    const tab = readSize("--tab-height");
    const tops = cards.map((card) => card.getBoundingClientRect().top);

    for (const [i, part] of parts.entries()) {
      const [top = 0, next] = [tops[i], tops[i + 1]];
      const share = !wide.matches || next === undefined ? 0 : clamp((top + height - next) / (height - tab), 0, 1);
      setCovered(part, calm.matches ? Number(share > 0.8) : share);
    }
  };
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };

  /** Scrolls to the place where this card lies open. */
  const open = (card: HTMLElement, index: number) => {
    const sticky = parseFloat(getComputedStyle(cards[0] ?? card).top) || 0;
    const start = deck.getBoundingClientRect().top + scrollY;
    wanted = card;
    scrollTo({
      top: start + index * (card.offsetHeight + readSize("--gap") - readSize("--tab-height")) - sticky,
      behavior: calm.matches ? "instant" : "smooth"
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

/** Switch and arrows of one card. The arrows leaf through the open view, or through all views in a row. */
function initViews(card: HTMLElement) {
  const buttons = findAll("[data-switch] button", card);
  const output = find("[data-name]", card);
  const runsThroughAll = card.dataset.range === "all";
  const views = findAll("[data-view]", card).map((element) => ({
    element,
    count: Number(element.dataset.frames ?? 1),
    names: element.dataset.names?.split("|") ?? [],
    frame: 0
  }));
  let active = Math.max(
    0,
    views.findIndex(({ element }) => !element.inert)
  );

  const show = (index: number, frame = views[index]?.frame ?? 0) => {
    const view = views[index];
    if (!view) return;
    active = index;
    view.frame = frame;
    for (const [i, { element }] of views.entries()) element.inert = i !== index;
    for (const [i, button] of buttons.entries()) button.ariaPressed = String(i === index);
    if (output) output.textContent = view.names[frame] ?? "";
    void showFrame(view.element, frame, view.count);
  };

  /** Steps count through all views: the four looks are step 0, the single looks follow. */
  const goTo = (step: number) => {
    let rest = step;
    for (const [i, { count }] of views.entries()) {
      if (rest < count) return show(i, rest);
      rest -= count;
    }
  };

  const move = (direction: number) => {
    const view = views[active];
    if (!view) return;
    if (!runsThroughAll) return show(active, wrap(view.frame + direction, view.count));
    const total = views.reduce((sum, { count }) => sum + count, 0);
    const before = views.slice(0, active).reduce((sum, { count }) => sum + count, 0);
    goTo(wrap(before + view.frame + direction, total));
  };

  for (const [i, button] of buttons.entries()) button.addEventListener("click", () => show(i));
  for (const button of findAll("[data-step]", card)) {
    button.addEventListener("click", () => move(Number(button.dataset.step)));
  }
  for (const button of findAll("[data-open]", card)) {
    button.addEventListener("click", () => {
      goTo(Number(button.dataset.open));
      find('[data-step="1"]', card)?.focus({ preventScroll: true });
    });
  }
}

/** Loads the picture first and then fades it in. The neighbours follow, so the next step is instant. */
async function showFrame(view: HTMLElement, frame: number, count: number) {
  view.dataset.frame = String(frame);
  const images = findAll<HTMLImageElement>("img[data-frame]", view);
  const at = (index: number) => images.filter((image) => Number(image.dataset.frame) === wrap(index, count));
  const next = at(frame).filter((image) => image.hidden);
  if (!next.length) return;

  for (const image of next) image.loading = "eager";
  await Promise.allSettled(next.map((image) => image.decode()));
  if (view.dataset.frame !== String(frame)) return;

  for (const image of images) image.hidden = Number(image.dataset.frame) !== frame;
  for (const image of next) {
    if (!calm.matches) image.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 240 });
  }
  for (const image of [...at(frame + 1), ...at(frame - 1)]) image.loading = "eager";
}
