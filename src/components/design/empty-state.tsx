import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  children,
  actions,
  className,
  headingLevel = 2,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <section className={cn("surface-card bg-dot-grid flex flex-col items-start gap-4 p-6 sm:p-8", className)}>
      <span className="flex size-11 items-center justify-center rounded-xl border bg-card text-brand-700 shadow-card">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="flex max-w-xl flex-col gap-1.5">
        <Heading className="text-lg font-semibold tracking-tight">{title}</Heading>
        <div className="text-sm text-muted-foreground">{children}</div>
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </section>
  );
}
