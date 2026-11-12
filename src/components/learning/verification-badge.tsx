import { BookOpen, CheckCircle2, Circle, Cpu, FlaskConical, Hourglass, type LucideIcon } from "lucide-react";
import { verificationStatusLabels, type VerificationStatus } from "@/domain/learning/verification-status";
import { cn } from "@/lib/utils";

const styles: Record<VerificationStatus, { icon: LucideIcon; className: string }> = {
  not_started: { icon: Circle, className: "border-border bg-background text-muted-foreground" },
  learning: { icon: BookOpen, className: "border-primary/30 bg-primary/5 text-primary" },
  theory_verified: { icon: CheckCircle2, className: "border-status-verified/40 bg-status-verified/10 text-status-verified" },
  simulation_verified: { icon: Cpu, className: "border-status-verified/40 bg-status-verified/10 text-status-verified" },
  physical_verification_pending: { icon: Hourglass, className: "border-status-warning/40 bg-status-warning/10 text-status-warning" },
  physically_verified: { icon: FlaskConical, className: "border-status-verified/40 bg-status-verified/10 text-status-verified" },
};

/** Verification state shown with icon and text, never colour alone. */
export function VerificationBadge({ status, className }: { status: VerificationStatus; className?: string }) {
  const { icon: Icon, className: tone } = styles[status];
  return (
    <span
      className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", tone, className)}
      data-status={status}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {verificationStatusLabels[status]}
    </span>
  );
}
