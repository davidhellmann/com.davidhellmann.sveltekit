import { find, findAll } from "./env.js";

/** Pointing at a company in the list or at its name shows its part of the bar in colour and says how long it was. */
export function initCareer() {
  const root = find("[data-career]");
  const detail = root && find("[data-career-detail]", root);
  if (!root || !detail) return;

  const items = findAll("[data-job]", root);

  const show = (target: EventTarget | null) => {
    const id = target instanceof Element ? target.closest<HTMLElement>(":is(button, li)[data-job]")?.dataset.job : null;
    for (const item of items) {
      const isOn = item.dataset.job === id;
      item.toggleAttribute("data-on", isOn);
      if (isOn && item.dataset.detail) detail.textContent = item.dataset.detail;
    }
    root.toggleAttribute("data-active", !!id);
  };

  root.addEventListener("pointerover", ({ target }) => show(target));
  // A finger leaves right after the tap, what it chose stays.
  root.addEventListener("pointerleave", ({ pointerType }) => pointerType === "mouse" && show(null));
  root.addEventListener("focusin", ({ target }) => show(target));
  root.addEventListener("focusout", ({ relatedTarget }) => show(relatedTarget));
}
