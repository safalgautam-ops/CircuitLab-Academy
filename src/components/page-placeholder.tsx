import type { ReactNode } from "react";
import { StatusBadge } from "./status-badge";

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
      <p className="max-w-prose text-muted-foreground">{description}</p>
    </header>
  );
}

/** Honest empty state for routes whose features arrive in later phases. */
export function PlannedSection({ title, children }: { title: string; children: ReactNode }) {
  const headingId = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`;
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3 rounded-lg border border-dashed p-6">
      <div className="flex flex-wrap items-center gap-3">
        <h2 id={headingId} className="font-medium">{title}</h2>
        <StatusBadge tone="neutral">Planned for a later phase</StatusBadge>
      </div>
      <div className="text-sm text-muted-foreground">{children}</div>
    </section>
  );
}
