"use client";

import { Suspense, useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BrandMark } from "./brand";
import { NavLinks, NavLinksFallback } from "./nav-links";

/** Mobile navigation sheet. `account` is server-rendered and passed in. */
export function MobileNav({ account }: { account?: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation menu">
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex w-[18rem] flex-col gap-0 bg-sidebar p-0 text-sidebar-foreground">
        <SheetHeader className="border-b border-sidebar-border">
          <SheetTitle className="flex items-center gap-2.5">
            <BrandMark />
            CircuitLab Academy
          </SheetTitle>
          <SheetDescription className="sr-only">Primary navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Primary" className="flex-1 overflow-y-auto p-3">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks onNavigate={() => setOpen(false)} />
          </Suspense>
        </nav>
        {account && <div className="border-t border-sidebar-border p-3">{account}</div>}
      </SheetContent>
    </Sheet>
  );
}
