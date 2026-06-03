import type { NavLink } from "../types";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "About", key: "home", isActive: true },
  { href: "/posts", label: "Blog", key: "posts", isActive: true },
  { href: "/tags", label: "Tags", key: "tags", isActive: true },
];
