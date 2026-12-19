import type { ReactNode } from "react";
import type { diagramIds } from "@/domain/learning/content-schema";

/**
 * Schematic diagrams drawn with standard symbols: resistor (zig-zag, ANSI
 * style) and battery (long plate = positive terminal, short plate = negative).
 * Arrows show conventional current. Each diagram has a text alternative.
 */
type DiagramId = (typeof diagramIds)[number];

function resistorH(x1: number, x2: number, y: number): string {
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

function resistorV(x: number, y1: number, y2: number): string {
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

/** Vertical battery at x between wire ends y1 (top, +) and y2 (bottom, −). */
function Battery({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      <path d={`M${x},${y1} V${mid - 6} M${x},${mid + 6} V${y2}`} />
      <line x1={x - 18} y1={mid - 6} x2={x + 18} y2={mid - 6} strokeWidth={2.5} />
      <line x1={x - 9} y1={mid + 6} x2={x + 9} y2={mid + 6} strokeWidth={4} />
      <text x={x - 28} y={mid - 10} className="fill-current stroke-none text-[12px]">+</text>
      <text x={x - 28} y={mid + 20} className="fill-current stroke-none text-[12px]">−</text>
      <text x={x + 24} y={mid + 4} className="fill-current stroke-none text-[12px]">{label}</text>
    </g>
  );
}

function Arrow({ x, y, direction }: { x: number; y: number; direction: "right" | "down" | "left" }) {
  const points = {
    right: `${x - 6},${y - 5} ${x + 4},${y} ${x - 6},${y + 5}`,
    left: `${x + 6},${y - 5} ${x - 4},${y} ${x + 6},${y + 5}`,
    down: `${x - 5},${y - 6} ${x},${y + 4} ${x + 5},${y - 6}`,
  }[direction];
  return <polygon points={points} className="fill-current stroke-none" />;
}

function Label({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="fill-current stroke-none text-[12px]">
      {children}
    </text>
  );
}

/** Downward ground symbol at (x, y). */
function Ground({ x, y }: { x: number; y: number }) {
  return (
    <path d={`M${x},${y} V${y + 8} M${x - 12},${y + 8} H${x + 12} M${x - 8},${y + 13} H${x + 8} M${x - 4},${y + 18} H${x + 4}`} />
  );
}

const diagrams: Record<DiagramId, () => ReactNode> = {
  "simple-circuit": () => (
    <>
      <Battery x={40} y1={30} y2={150} label="V" />
      <path d="M40,30 H110" />
      <path d={resistorH(110, 210, 30)} />
      <path d="M210,30 H280 V150 H40" />
      <Label x={160} y={56}>R</Label>
      <Arrow x={78} y={30} direction="right" />
      <Label x={78} y={20}>I</Label>
    </>
  ),
  "series-resistors": () => (
    <>
      <Battery x={40} y1={30} y2={150} label="V" />
      <path d="M40,30 H70" />
      <path d={resistorH(70, 150, 30)} />
      <path d="M150,30 H180" />
      <path d={resistorH(180, 260, 30)} />
      <path d="M260,30 H290 V150 H40" />
      <Label x={110} y={56}>R1</Label>
      <Label x={220} y={56}>R2</Label>
      <Arrow x={290} y={92} direction="down" />
      <text x={298} y={96} className="fill-current stroke-none text-[12px]">I</text>
    </>
  ),
  "conductor-geometry": () => (
    <>
      {/* A cylindrical conductor of length L and cross-sectional area A. */}
      <path d="M70,60 H250" />
      <path d="M70,120 H250" />
      <ellipse cx={70} cy={90} rx={14} ry={30} />
      <path d="M250,60 A14,30 0 0 1 250,120" />
      <path d="M250,60 A14,30 0 0 0 250,120" strokeDasharray="4 4" />
      <path d="M30,90 H56 M264,90 H300" />
      <Arrow x={46} y={90} direction="right" />
      <Label x={40} y={80}>I</Label>
      <Label x={70} y={150}>A</Label>
      <path d="M70,138 V144" />
      <path d="M70,165 H250 M70,160 V170 M250,160 V170" />
      <Label x={160} y={160}>L</Label>
      <Label x={160} y={52}>resistivity ρ</Label>
    </>
  ),
  "kcl-junction": () => (
    <>
      {/* Two currents enter a node and one leaves: I1 + I2 = I3. */}
      <path d="M40,40 L160,90 M40,140 L160,90 M160,90 H290" />
      <circle cx={160} cy={90} r={5} className="fill-current" />
      <Arrow x={100} y={65} direction="right" />
      <Arrow x={100} y={115} direction="right" />
      <Arrow x={230} y={90} direction="right" />
      <Label x={86} y={50}>I1</Label>
      <Label x={86} y={140}>I2</Label>
      <Label x={230} y={80}>I3</Label>
      <Label x={160} y={120}>node</Label>
    </>
  ),
  "voltage-divider": () => (
    <>
      {/* Source across R1 and R2 in series; output taken across R2. */}
      <Battery x={40} y1={30} y2={150} label="Vin" />
      <path d="M40,30 H180" />
      <path d={resistorV(180, 30, 85)} />
      <path d={resistorV(180, 95, 150)} />
      <path d="M180,85 V95" />
      <path d="M40,150 H180" />
      <path d="M180,90 H270 M180,150 H270" />
      <circle cx={180} cy={90} r={3} className="fill-current" />
      <circle cx={270} cy={90} r={4} />
      <circle cx={270} cy={150} r={4} />
      <text x={194} y={62} className="fill-current stroke-none text-[12px]">R1</text>
      <text x={194} y={128} className="fill-current stroke-none text-[12px]">R2</text>
      <text x={282} y={124} className="fill-current stroke-none text-[12px]">Vout</text>
      <Ground x={110} y={150} />
    </>
  ),
  "parallel-resistors": () => (
    <>
      <Battery x={40} y1={30} y2={150} label="V" />
      <path d="M40,30 H270 M40,150 H270" />
      <path d={resistorV(170, 30, 150)} />
      <path d={resistorV(270, 30, 150)} />
      <circle cx={170} cy={30} r={3} className="fill-current" />
      <circle cx={170} cy={150} r={3} className="fill-current" />
      <text x={184} y={94} className="fill-current stroke-none text-[12px]">R1</text>
      <text x={284} y={94} className="fill-current stroke-none text-[12px]">R2</text>
      <Arrow x={110} y={30} direction="right" />
      <Label x={110} y={20}>I</Label>
    </>
  ),
};

export function LessonDiagram({ diagram, alt, caption }: { diagram: DiagramId; alt: string; caption: string }) {
  const Content = diagrams[diagram];
  return (
    <figure className="surface-card bg-dot-grid my-2 flex flex-col items-center gap-3 p-5 sm:p-6">
      <svg
        viewBox="0 0 330 180"
        role="img"
        aria-label={alt}
        className="w-full max-w-md fill-none stroke-current text-foreground"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <Content />
      </svg>
      <figcaption className="max-w-md text-center text-sm leading-6 text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
