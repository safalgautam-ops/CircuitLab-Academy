import { Text } from "./diagram-parts";

export type Curve = { fn: (x: number) => number; label: string; dashed?: boolean; labelAt: number };
export type Guide = { x: number; y?: number; label: string; anchor?: "start" | "end" };

/**
 * A small x-y graph. Curves are sampled from real functions, so their shapes
 * are mathematically correct; values outside the y-range are clipped.
 */
export function Plot({
  curves,
  xMin,
  xMax,
  yMin,
  yMax,
  xLabel,
  yLabel,
  xTicks,
  yTicks,
  guides = [],
  xTickLabel = (t: number) => String(t),
  axisAtLeft = false,
  width = 400,
  height = 230,
}: {
  curves: Curve[];
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xLabel: string;
  yLabel: string;
  xTicks: number[];
  yTicks: number[];
  guides?: Guide[];
  xTickLabel?: (t: number) => string;
  /** Draw the vertical axis on the left edge even if x = 0 is inside the range (e.g. log scales). */
  axisAtLeft?: boolean;
  width?: number;
  height?: number;
}) {
  const left = 52;
  const right = width - 16;
  const top = 18;
  const bottom = height - 44;
  const px = (x: number) => left + ((x - xMin) / (xMax - xMin)) * (right - left);
  const py = (y: number) => bottom - ((Math.min(Math.max(y, yMin), yMax) - yMin) / (yMax - yMin)) * (bottom - top);
  // Axes sit on the plot edges unless zero lies inside the range.
  const axisY = yMin <= 0 && yMax >= 0 ? py(0) : bottom;
  const axisX = !axisAtLeft && xMin < 0 && xMax > 0 ? px(0) : left;
  return (
    <g>
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line x1={left} x2={right} y1={py(t)} y2={py(t)} strokeWidth={1} className="opacity-15" />
          <Text x={left - 6} y={py(t) + 4} anchor="end" small>{String(t)}</Text>
        </g>
      ))}
      {xTicks.map((t, i) => (
        <Text key={`x${t}`} x={px(t)} y={bottom + 16} anchor={i === xTicks.length - 1 && px(t) > right - 20 ? "end" : "middle"} small>
          {xTickLabel(t)}
        </Text>
      ))}
      <path d={`M${left},${axisY} H${right}`} strokeWidth={1.5} />
      <path d={`M${axisX},${top} V${bottom}`} strokeWidth={1} className="opacity-60" />
      <Text x={(left + right) / 2} y={height - 8} anchor="middle">{xLabel}</Text>
      <text x={14} y={(top + bottom) / 2} textAnchor="middle" transform={`rotate(-90 14 ${(top + bottom) / 2})`} className="fill-current stroke-none text-[12px]">
        {yLabel}
      </text>
      {guides.map((g) => (
        <g key={g.label}>
          <path d={`M${px(g.x)},${bottom} V${g.y !== undefined ? py(g.y) : top}${g.y !== undefined ? ` H${left}` : ""}`} strokeWidth={1} strokeDasharray="4 4" className="opacity-60" />
          <Text x={g.anchor === "end" ? px(g.x) - 4 : px(g.x) + 4} y={(g.y !== undefined ? py(g.y) : top) - 6} anchor={g.anchor ?? "start"} small>{g.label}</Text>
        </g>
      ))}
      {curves.map((c) => {
        const n = 240;
        const pts: string[] = [];
        for (let i = 0; i <= n; i++) {
          const x = xMin + ((xMax - xMin) * i) / n;
          const y = c.fn(x);
          if (!Number.isFinite(y)) continue;
          pts.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`);
          if (y > yMax) break;
        }
        return (
          <g key={c.label}>
            <polyline points={pts.join(" ")} strokeWidth={2.5} strokeDasharray={c.dashed ? "6 5" : undefined} />
            <Text x={px(c.labelAt) + 6} y={py(c.fn(c.labelAt)) - 6} small>{c.label}</Text>
          </g>
        );
      })}
    </g>
  );
}
