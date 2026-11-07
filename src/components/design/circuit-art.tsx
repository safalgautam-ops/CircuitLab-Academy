import { cn } from "@/lib/utils";

/**
 * Decorative PCB-style traces. Purely ornamental: hidden from assistive tech
 * and drawn with currentColor so it adapts to light and dark surfaces.
 */
export function CircuitTraces({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 240"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none fill-none stroke-current", className)}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0 40 H90 L110 60 H210 L230 40 H400" />
      <path d="M0 120 H60 L80 100 H150 L170 120 H260 L280 140 H400" />
      <path d="M0 200 H120 L140 180 H240 L260 200 H330 L350 180 H400" />
      <path d="M150 0 V30 L170 50 V100" />
      <path d="M300 240 V200 L320 180 V150 L300 130 V60" />
      <g className="fill-current stroke-none">
        <circle cx="110" cy="60" r="3.5" />
        <circle cx="230" cy="40" r="3.5" />
        <circle cx="80" cy="100" r="3.5" />
        <circle cx="170" cy="100" r="3.5" />
        <circle cx="280" cy="140" r="3.5" />
        <circle cx="140" cy="180" r="3.5" />
        <circle cx="350" cy="180" r="3.5" />
        <circle cx="300" cy="60" r="3.5" />
      </g>
      <rect x="196" y="88" width="44" height="24" rx="3" />
      <path d="M204 88 V80 M218 88 V80 M232 88 V80 M204 112 V120 M218 112 V120 M232 112 V120" />
    </svg>
  );
}
