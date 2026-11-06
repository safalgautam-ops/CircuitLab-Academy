import type { ReactNode } from "react";
import { Brand } from "./brand";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">
        <div className="flex h-14 items-center border-b border-sidebar-border px-4">
          <Brand href="/dashboard" />
        </div>
        <nav aria-label="Primary" className="flex-1 p-3">
          <NavLinks />
        </nav>
      </aside>

      <header className="flex h-14 items-center gap-2 border-b px-3 md:hidden">
        <MobileNav />
        <Brand href="/dashboard" />
      </header>

      <main id="main-content" tabIndex={-1} className="flex min-w-0 flex-1 flex-col outline-none">
        {children}
      </main>
    </div>
  );
}
