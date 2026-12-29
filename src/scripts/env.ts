/** Shared by all client scripts: what the visitor prefers and small typed helpers. */
/** Movement is something a visitor welcomes, not the default. Without it things fade, or move a little and slowly. */
export const motion = matchMedia("(prefers-reduced-motion: no-preference)");
/** More room than a phone has. The same width as in the style sheets. */
export const wide = matchMedia("(width > 790px)");
/** People swipe through the project cards on the home page. The same condition stands in their style sheets. */
export const swipe = matchMedia("(width <= 1000px), (height < 820px), (pointer: coarse)");
export const EASE = "cubic-bezier(0.19, 1, 0.22, 1)";

export const find = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector);

export const findAll = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(selector)
];

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const wrap = (value: number, length: number) => ((value % length) + length) % length;
export const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
