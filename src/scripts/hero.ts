import { find, findAll } from "./env.js";

/*
 * The picture of a project grows into the large window of its page. `data-hero` on a picture holds the address of that
 * page, so only the picture that belongs to the next page travels. The large window itself never travels on.
 */
export function initHero() {
  const name = (element: HTMLElement | null, value: string) => {
    if (element) element.style.viewTransitionName = value;
  };

  addEventListener("pageswap", ({ viewTransition, activation }) => {
    const target = activation?.entry?.url;
    if (!viewTransition || !target) return;

    const { pathname } = new URL(target);
    const picture = findAll("[data-hero]").find(
      (element) => element.dataset.hero === pathname && element.checkVisibility({ visibilityProperty: true })
    );
    name(find("[data-hero-window]"), "none");
    name(picture ?? null, "hero");
  });

  // The browser may bring this page back just as it was left.
  addEventListener("pageshow", ({ persisted }) => {
    if (persisted) for (const element of findAll("[data-hero], [data-hero-window]")) name(element, "");
  });
}
