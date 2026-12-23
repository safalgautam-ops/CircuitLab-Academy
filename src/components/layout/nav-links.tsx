"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircuitBoard, Cpu, FlaskConical, GraduationCap, LayoutDashboard, type LucideIcon } from "lucide-react";
import { isNavItemActive, navGroups, primaryNav, type NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const icons: Record<NavItem["href"], LucideIcon> = {
  "/dashboard": LayoutDashboard,
  "/learn": GraduationCap,
  "/components": Cpu,
  "/circuit-lab": CircuitBoard,
  "/hardware-lab": FlaskConical,
};

function NavList({ activeHref, onNavigate }: { activeHref: string | null; onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-5">
      {navGroups.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="eyebrow px-3 pb-1">{group.label}</p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = item.href === activeHref;
              const Icon = icons[item.href];
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "focus-ring group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    {active && (
                      <span aria-hidden="true" className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-brand-600" />
                    )}
                    <Icon
                      className={cn("size-4 shrink-0", active ? "text-brand-700" : "text-muted-foreground group-hover:text-foreground")}
                      aria-hidden="true"
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const active = primaryNav.find((item) => isNavItemActive(pathname, item.href))?.href ?? null;
  return <NavList activeHref={active} onNavigate={onNavigate} />;
}

/** Shown while the pathname is unknown during prerendering of dynamic routes. */
export function NavLinksFallback() {
  return <NavList activeHref={null} />;
}
