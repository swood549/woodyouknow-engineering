export type NavigationLink = {
  href: "/" | "/articles" | "/frameworks" | "/archive" | "/about";
  label: string;
};

/** Site sections, listed in both the header and the footer. */
export const sectionLinks: readonly NavigationLink[] = [
  { href: "/articles", label: "Articles" },
  { href: "/frameworks", label: "Frameworks" },
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
];

export const primaryLinks: readonly NavigationLink[] = [
  { href: "/", label: "Home" },
  ...sectionLinks,
];
