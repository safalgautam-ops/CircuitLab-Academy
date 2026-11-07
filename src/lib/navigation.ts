export type NavItem = {
  href: "/dashboard" | "/learn" | "/components" | "/circuit-lab" | "/hardware-lab";
  label: string;
  description: string;
};

export type NavGroup = { label: string; items: readonly NavItem[] };

/**
 * Primary navigation, grouped by intent. Only routes that exist are listed;
 * future sections (Hardware, Protocols, Security Lab, Notebook) are added when
 * they ship.
 */
export const navGroups: readonly NavGroup[] = [
  {
    label: "Learn",
    items: [
      { href: "/dashboard", label: "Dashboard", description: "Your progress and next steps" },
      { href: "/learn", label: "Learn", description: "Learning paths, courses and lessons" },
    ],
  },
  {
    label: "Build",
    items: [
      { href: "/components", label: "Components", description: "Component catalog and datasheets" },
      { href: "/circuit-lab", label: "Circuit Lab", description: "Build and simulate DC circuits" },
    ],
  },
  {
    label: "Practice",
    items: [{ href: "/hardware-lab", label: "Hardware Hacking Lab", description: "Practical embedded and hardware security labs" }],
  },
];

export const primaryNav: readonly NavItem[] = navGroups.flatMap((g) => g.items);

/** True when `pathname` is `href` or a descendant route of it. */
export function isNavItemActive(pathname: string, href: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return normalized === href || normalized.startsWith(`${href}/`);
}
