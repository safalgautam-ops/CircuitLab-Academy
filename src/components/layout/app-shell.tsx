import { Suspense, type ReactNode } from "react";
import { SessionKeeper } from "@/components/auth/session-keeper";
import { UserMenu, UserMenuCompact, UserMenuSheet } from "@/components/auth/user-menu";
import { Brand } from "./brand";
import { MobileNav } from "./mobile-nav";
import { NavLinks, NavLinksFallback } from "./nav-links";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <Suspense fallback={null}>
        <SessionKeeper />
      </Suspense>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">
        <div className="flex h-16 items-center px-4">
          <Brand href="/dashboard" />
        </div>
        <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-2">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <Suspense fallback={<div className="h-11" />}>
            <UserMenu />
          </Suspense>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center gap-1 border-b bg-background/85 px-2 backdrop-blur-md md:hidden">
        <MobileNav
          account={
            <Suspense fallback={null}>
              <UserMenuSheet />
            </Suspense>
          }
        />
        <Brand href="/dashboard" compact />
        <div className="ml-auto pr-1">
          <Suspense fallback={<div className="size-8" />}>
            <UserMenuCompact />
          </Suspense>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex min-w-0 flex-1 flex-col outline-none">
        {children}
      </main>
    </div>
  );
}
