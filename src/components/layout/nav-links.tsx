"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircuitBoard, Cpu, GraduationCap, LayoutDashboard, type LucideIcon } from "lucide-react";
import { isNavItemActive, primaryNav, type NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const icons: Record<NavItem["href"], LucideIcon> = {
  "/dashboard": LayoutDashboard,
  "/learn": GraduationCap,
  "/components": Cpu,
  "/circuit-lab": CircuitBoard,
};

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col gap-1">
      {primaryNav.map((item) => {
        const active = isNavItemActive(pathname, item.href);
        const Icon = icons[item.href];
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-md border-l-2 px-3 py-2 text-sm font-medium transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                active
                  ? "border-primary bg-sidebar-accent text-sidebar-accent-foreground"
                  : "border-transparent text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
