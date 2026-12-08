import { jp } from "#lib/data/japanese.js";

export type NavItem = { href: string; label: string; jp: string; mobileOnly: boolean };

/** Primary chapters, shared by the header nav, the mobile obi and the desktop dock. */
export const navigationItems: readonly NavItem[] = [
  { href: "/", label: "Index", jp: jp.contents, mobileOnly: true },
  { href: "/work", label: "Work", jp: jp.work, mobileOnly: false },
  { href: "/blog", label: "Blog", jp: jp.blog, mobileOnly: false },
  { href: "/photos", label: "Photos", jp: jp.photos, mobileOnly: false },
  { href: "/about", label: "About", jp: jp.about, mobileOnly: false }
];

/** `aria-current` value for a nav link: the home link matches only `/`, chapters match their subtree. */
export const currentFor = (pathname: string, href: string): "page" | undefined => {
  const matches = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  return matches ? "page" : undefined;
};
