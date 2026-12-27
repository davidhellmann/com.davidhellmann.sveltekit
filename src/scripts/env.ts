/** Shared by all client scripts: what the visitor prefers and small typed helpers. */
export const calm = matchMedia("(prefers-reduced-motion: reduce)");
export const EASE = "cubic-bezier(0.19, 1, 0.22, 1)";

export const find = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector);

export const findAll = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(selector)
];

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const wrap = (value: number, length: number) => ((value % length) + length) % length;
export const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
