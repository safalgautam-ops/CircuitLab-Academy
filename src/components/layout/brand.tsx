import Link from "next/link";
import { cn } from "@/lib/utils";

/** Logo mark: a resistor-like zig-zag between two terminals. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-8 items-center justify-center rounded-lg bg-brand-600 text-white shadow-card", className)}
    >
      <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h3l1.5-4 3 8 3-8 3 8 1.5-4h3" />
      </svg>
    </span>
  );
}

export function Brand({ href = "/", compact = false }: { href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="focus-ring flex items-center gap-2.5 rounded-md font-semibold tracking-tight">
      <BrandMark />
      <span className="leading-none">
        CircuitLab{compact ? null : <span className="text-muted-foreground"> Academy</span>}
      </span>
      {compact && <span className="sr-only"> Academy</span>}
    </Link>
  );
}
