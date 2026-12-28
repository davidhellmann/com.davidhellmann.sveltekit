export const SITE_URL = "https://davidhellmann.com";

export type SiteLink = {
  name: string;
  href: string;
  icon?: "home" | "work" | "projects" | "pencil" | "camera" | "glasses";
};

export const pages: readonly SiteLink[] = [
  { name: "Home", href: "/", icon: "home" },
  { name: "Work", href: "/work", icon: "work" },
  { name: "Projects", href: "/projects", icon: "projects" },
  { name: "Blog", href: "/blog", icon: "pencil" },
  { name: "Photos", href: "/photos", icon: "camera" },
  { name: "About", href: "/about", icon: "glasses" }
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
