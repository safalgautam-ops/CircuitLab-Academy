import { AlertTriangle, CheckCircle2, Clock, XCircle, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type StatusTone = "verified" | "warning" | "error" | "neutral";

const tones: Record<StatusTone, { icon: LucideIcon; className: string }> = {
  verified: { icon: CheckCircle2, className: "border-status-verified/40 bg-status-verified/10 text-status-verified" },
  warning: { icon: AlertTriangle, className: "border-status-warning/40 bg-status-warning/10 text-status-warning" },
  error: { icon: XCircle, className: "border-status-error/40 bg-status-error/10 text-status-error" },
  neutral: { icon: Clock, className: "border-border bg-muted text-muted-foreground" },
};

/** Status is always conveyed by icon + text, never by colour alone. */
export function StatusBadge({ tone, children }: { tone: StatusTone; children: string }) {
  const { icon: Icon, className } = tones[tone];
  return (
    <span className={cn("inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", className)}>
      <Icon className="size-3.5" aria-hidden="true" />
      {children}
    </span>
  );
}
