export type NavItem = {
  href: "/dashboard" | "/learn" | "/components" | "/circuit-lab";
  label: string;
  description: string;
};

/**
 * Primary navigation. Only routes that exist are listed; future sections
 * (Hardware, Protocols, Security Lab, Notebook) are added when they ship.
 */
export const primaryNav: readonly NavItem[] = [
  { href: "/dashboard", label: "Dashboard", description: "Your progress and next steps" },
  { href: "/learn", label: "Learn", description: "Learning paths, courses and lessons" },
  { href: "/components", label: "Components", description: "Component catalog and datasheets" },
  { href: "/circuit-lab", label: "Circuit Lab", description: "Build and simulate DC circuits" },
];

/** True when `pathname` is `href` or a descendant route of it. */
export function isNavItemActive(pathname: string, href: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return normalized === href || normalized.startsWith(`${href}/`);
}
