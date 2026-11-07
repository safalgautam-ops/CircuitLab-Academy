import type { ReactNode } from "react";
import type { Level } from "@/domain/electronics/digital-timing";

export type TimingSignal = { name: string; levels: readonly Level[] };

/** Geometry shared by timing diagrams and their annotations. */
export function timingGeometry(steps: number, width = 400, labelWidth = 56) {
  const unit = (width - labelWidth - 12) / steps;
  return { unit, x0: labelWidth, xAt: (t: number) => labelWidth + t * unit };
}

/**
 * Clean digital waveforms drawn from sampled levels, one row per signal.
 * Optional dashed markers highlight chosen time steps such as clock edges.
 */
export function TimingRows({
  signals,
  markers = [],
  top = 10,
  rowHeight = 46,
  width = 400,
  children,
}: {
  signals: TimingSignal[];
  markers?: number[];
  top?: number;
  rowHeight?: number;
  width?: number;
  children?: ReactNode;
}) {
  const steps = signals[0]?.levels.length ?? 0;
  const { xAt } = timingGeometry(steps, width);
  const bottom = top + signals.length * rowHeight;
  return (
    <g>
      {markers.map((t) => (
        <line key={t} x1={xAt(t)} y1={top - 4} x2={xAt(t)} y2={bottom - 10} strokeWidth={1} strokeDasharray="3 4" className="opacity-50" />
      ))}
      {signals.map((sig, row) => {
        const high = top + row * rowHeight + 6;
        const low = high + 24;
        const y = (v: Level) => (v === 1 ? high : low);
        let d = `M${xAt(0)},${y(sig.levels[0] ?? 0)}`;
        sig.levels.forEach((v, t) => {
          if (t > 0 && v !== sig.levels[t - 1]) d += ` V${y(v)}`;
          d += ` H${xAt(t + 1)}`;
        });
        return (
          <g key={sig.name}>
            <text x={8} y={(high + low) / 2 + 4} className="fill-current stroke-none font-mono text-[12px]">{sig.name}</text>
            <path d={d} strokeWidth={2} />
          </g>
        );
      })}
      {children}
    </g>
  );
}
