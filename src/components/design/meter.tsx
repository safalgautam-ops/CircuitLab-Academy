import { cn } from "@/lib/utils";

/**
 * Progress against a total. Same-ramp track (brand-100) and fill (brand-600);
 * the value is always printed as text, so the bar is never the only signal.
 */
export function Meter({
  value,
  max,
  label,
  valueText,
  size = "md",
  className,
  hideLabel = false,
}: {
  value: number;
  max: number;
  label: string;
  valueText?: string;
  size?: "sm" | "md";
  className?: string;
  hideLabel?: boolean;
}) {
  const safeMax = max > 0 ? max : 1;
  const pct = Math.min(100, Math.max(0, (value / safeMax) * 100));
  const text = valueText ?? `${value} of ${max}`;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {!hideLabel && (
        <div className="flex items-baseline justify-between gap-3 text-sm">
          <span className="text-muted-foreground">{label}</span>
          <span className="font-medium text-foreground">{text}</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={text}
        className={cn("w-full overflow-hidden rounded-full bg-brand-100", size === "sm" ? "h-1.5" : "h-2")}
      >
        <div
          className="h-full rounded-full bg-brand-600 transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
