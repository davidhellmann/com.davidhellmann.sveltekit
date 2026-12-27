export type SiteLink = { name: string; href: string };

export const pages: readonly SiteLink[] = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Photos", href: "/photos" },
  { name: "About", href: "/about" }
];

export const social: readonly SiteLink[] = [
  { name: "GitHub", href: "https://github.com/davidhellmann/" },
  { name: "Instagram", href: "https://instagram.com/davidhellmann/" },
  { name: "Twitter", href: "https://twitter.com/davidhellmann/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/davidhellmann/" },
  { name: "RSS", href: "/rss.xml" }
];

export const legal: readonly SiteLink[] = [
  { name: "Legal notice", href: "/legal-notice" },
  { name: "Privacy policy", href: "/privacy-policy" }
];
