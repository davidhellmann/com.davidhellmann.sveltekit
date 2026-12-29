/** Whether the open page belongs to a link of the navigation: a post belongs to the blog, only the start page to "/". */
export const isWithin = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : `${pathname}/`.startsWith(`${href}/`);
