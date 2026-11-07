import type { ReactNode } from "react";

/**
 * Schematic primitives shared by lesson diagrams. Everything is drawn with
 * currentColor so diagrams adapt to light and dark surfaces. Symbols follow
 * common textbook conventions (ANSI zig-zag resistor, IEEE transistor symbols).
 */

export function resistorH(x1: number, x2: number, y: number): string {
  const lead = 10;
  const peaks = 6;
  const step = (x2 - x1 - 2 * lead) / peaks;
  let d = `M${x1},${y} H${x1 + lead}`;
  for (let i = 0; i < peaks; i++) {
    const x = x1 + lead + step * i;
    d += ` L${x + step / 4},${y - 8} L${x + (3 * step) / 4},${y + 8} L${x + step},${y}`;
  }
  return `${d} H${x2}`;
}

export function resistorV(x: number, y1: number, y2: number): string {
  const lead = 10;
  const peaks = 6;
  const step = (y2 - y1 - 2 * lead) / peaks;
  let d = `M${x},${y1} V${y1 + lead}`;
  for (let i = 0; i < peaks; i++) {
    const y = y1 + lead + step * i;
    d += ` L${x + 8},${y + step / 4} L${x - 8},${y + (3 * step) / 4} L${x},${y + step}`;
  }
  return `${d} V${y2}`;
}

export function Text({ x, y, children, anchor = "start", small = false }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; small?: boolean }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={`fill-current stroke-none ${small ? "text-[10px]" : "text-[12px]"}`}>
      {children}
    </text>
  );
}

/** Filled arrowhead at fraction t along the segment, pointing towards (x2, y2). */
export function ArrowAlong({ x1, y1, x2, y2, t = 0.75, size = 6 }: { x1: number; y1: number; x2: number; y2: number; t?: number; size?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const tipX = x1 + (x2 - x1) * t;
  const tipY = y1 + (y2 - y1) * t;
  const baseX = tipX - ux * size * 1.6;
  const baseY = tipY - uy * size * 1.6;
  const pts = [
    [tipX, tipY],
    [baseX - uy * size, baseY + ux * size],
    [baseX + uy * size, baseY - ux * size],
  ];
  return <polygon points={pts.map((p) => p.join(",")).join(" ")} className="fill-current stroke-none" />;
}

export function Dot({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={3} className="fill-current stroke-none" />;
}

/** Open circle marking a connection point to the outside world. */
export function Terminal({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={4} className="fill-background" />;
}

export function Ground({ x, y }: { x: number; y: number }) {
  return <path d={`M${x},${y} V${y + 8} M${x - 12},${y + 8} H${x + 12} M${x - 8},${y + 13} H${x + 8} M${x - 4},${y + 18} H${x + 4}`} />;
}

/** Supply rail: a short bar with its voltage label above. */
export function Rail({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g>
      <path d={`M${x1},${y} H${x2}`} strokeWidth={2.5} />
      <Text x={(x1 + x2) / 2} y={y - 8} anchor="middle">{label}</Text>
    </g>
  );
}

/**
 * Diode between (x1, y) and (x2, y), anode on the left, cathode (bar) on the
 * right, unless `reverse` is set. Triangle points in the direction current flows.
 */
export function DiodeH({ x1, x2, y, reverse = false }: { x1: number; x2: number; y: number; reverse?: boolean }) {
  const mid = (x1 + x2) / 2;
  const a = reverse ? mid + 12 : mid - 12;
  const k = reverse ? mid - 12 : mid + 12;
  return (
    <g>
      <path d={`M${x1},${y} H${Math.min(a, k)} M${Math.max(a, k)},${y} H${x2}`} />
      <polygon points={`${a},${y - 12} ${a},${y + 12} ${k},${y}`} className="fill-current" />
      <path d={`M${k},${y - 12} V${y + 12}`} strokeWidth={2.5} />
    </g>
  );
}

/** Vertical diode from y1 (anode, bottom) up to y2 (cathode, top) at x. */
export function DiodeUp({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      <path d={`M${x},${y1} V${mid + 9} M${x},${mid - 9} V${y2}`} />
      <polygon points={`${x - 9},${mid + 9} ${x + 9},${mid + 9} ${x},${mid - 9}`} className="fill-current" />
      <path d={`M${x - 9},${mid - 9} H${x + 9}`} strokeWidth={2.5} />
    </g>
  );
}

/**
 * NPN transistor with its base bar at (bx, cy). Collector leaves up-right to
 * (bx + 22, cy − 24), emitter down-right to (bx + 22, cy + 24). The emitter
 * arrow points away from the base, the NPN convention.
 */
export function Npn({ bx, cy }: { bx: number; cy: number }) {
  const cx = bx + 22;
  return (
    <g>
      <path d={`M${bx},${cy - 16} V${cy + 16}`} strokeWidth={3} />
      <path d={`M${bx},${cy - 7} L${cx},${cy - 24}`} />
      <path d={`M${bx},${cy + 7} L${cx},${cy + 24}`} />
      <ArrowAlong x1={bx} y1={cy + 7} x2={cx} y2={cy + 24} t={0.95} size={5} />
    </g>
  );
}

/**
 * Enhancement MOSFET, vertical, channel at (x, cy). The gate enters from the
 * left at y = cy. Terminals end at (x + 18, cy ∓ 34). For "n" the drain is on
 * top and the body arrow points into the channel; for "p" the source is on top
 * and the arrow points out. The body is tied to the source.
 */
export function Mosfet({ x, cy, kind, gateFrom }: { x: number; cy: number; kind: "n" | "p"; gateFrom: number }) {
  const t = x + 18;
  const sourceY = kind === "n" ? cy + 12 : cy - 12;
  const sourceEnd = kind === "n" ? cy + 34 : cy - 34;
  const otherY = kind === "n" ? cy - 12 : cy + 12;
  const otherEnd = kind === "n" ? cy - 34 : cy + 34;
  return (
    <g>
      <path d={`M${gateFrom},${cy} H${x - 8} M${x - 8},${cy - 18} V${cy + 18}`} />
      <path d={`M${x},${cy - 18} V${cy - 8} M${x},${cy - 4} V${cy + 4} M${x},${cy + 8} V${cy + 18}`} strokeWidth={3} />
      <path d={`M${x},${otherY} H${t} V${otherEnd}`} />
      <path d={`M${x},${sourceY} H${t} V${sourceEnd}`} />
      <path d={`M${x},${cy} H${t} V${sourceY}`} />
      {kind === "n" ? (
        <ArrowAlong x1={t} y1={cy} x2={x} y2={cy} t={0.8} size={4} />
      ) : (
        <ArrowAlong x1={x} y1={cy} x2={t} y2={cy} t={0.8} size={4} />
      )}
    </g>
  );
}

/** Inductor drawn as four humps between (x1, y) and (x2, y). */
export function InductorH({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const lead = 8;
  const w = (x2 - x1 - 2 * lead) / 4;
  let d = `M${x1},${y} H${x1 + lead}`;
  for (let i = 0; i < 4; i++) d += ` a${w / 2},${w / 2} 0 0 1 ${w},0`;
  return <path d={`${d} H${x2}`} />;
}

/** Capacitor: two plates across a vertical wire from y1 to y2 at x. */
export function CapacitorV({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      <path d={`M${x},${y1} V${mid - 5} M${x},${mid + 5} V${y2}`} />
      <path d={`M${x - 14},${mid - 5} H${x + 14} M${x - 14},${mid + 5} H${x + 14}`} strokeWidth={2.5} />
    </g>
  );
}

/** Open single-pole switch between (x1, y) and (x2, y). */
export function SwitchH({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g>
      <path d={`M${x1},${y} H${x1 + 10} M${x2 - 10},${y} H${x2}`} />
      <path d={`M${x1 + 10},${y} L${x2 - 12},${y - 14}`} />
      <circle cx={x1 + 10} cy={y} r={2.5} className="fill-current stroke-none" />
      <circle cx={x2 - 10} cy={y} r={2.5} className="fill-background" />
    </g>
  );
}

/** Vertical single-pole switch, drawn open, from y1 (top) to y2 (bottom) at x. */
export function SwitchV({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g>
      <path d={`M${x},${y1} V${y1 + 10} M${x},${y2 - 10} V${y2}`} />
      <path d={`M${x},${y1 + 10} L${x + 14},${y2 - 12}`} />
      <circle cx={x} cy={y1 + 10} r={2.5} className="fill-current stroke-none" />
      <circle cx={x} cy={y2 - 10} r={2.5} className="fill-background" />
    </g>
  );
}

/** Op-amp triangle with its inverting (−) input on top. Returns key points. */
export function OpAmp({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x},${y - 34} L${x + 60},${y} L${x},${y + 34} Z`} className="fill-card" />
      <Text x={x + 7} y={y - 12} small>−</Text>
      <Text x={x + 7} y={y + 20} small>+</Text>
    </g>
  );
}

/** A meter: a circle with a letter such as V or A. */
export function Meter({ x, y, letter }: { x: number; y: number; letter: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={14} className="fill-card" />
      <Text x={x} y={y + 4} anchor="middle">{letter}</Text>
    </g>
  );
}
