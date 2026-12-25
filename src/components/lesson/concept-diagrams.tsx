import type { ReactNode } from "react";
import { Text } from "./diagram-parts";
import { Plot } from "./plot";

/**
 * Concept diagrams for beginners: pictures of things you cannot see, such as
 * atoms sharing electrons or a depletion region, plus graphs plotted from the
 * real equations. Simplified on purpose; captions say what is simplified.
 */
type Entry = { viewBox: string; render: () => ReactNode };

/* ---------- silicon lattice ---------- */

const SPACING = 90;
const atomsAt = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ r, c, x: 70 + c * SPACING, y: 50 + r * SPACING })));

function Electron({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={3.5} className="fill-current stroke-none" />;
}

function Hole({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={5} strokeWidth={1.75} className="fill-background" />;
}

/** A 3×3 crystal. Each bond between neighbours is two shared electrons. */
function Lattice({ centre, holeOnBond = false, extraElectron = false }: { centre: string; holeOnBond?: boolean; extraElectron?: boolean }) {
  const bonds: ReactNode[] = [];
  atomsAt.forEach((a) => {
    if (a.c < 2) {
      const isHole = holeOnBond && a.r === 1 && a.c === 1;
      bonds.push(
        <g key={`h${a.r}${a.c}`}>
          <path d={`M${a.x + 18},${a.y - 4} H${a.x + SPACING - 18} M${a.x + 18},${a.y + 4} H${a.x + SPACING - 18}`} strokeWidth={1.25} className="opacity-60" />
          <Electron x={a.x + SPACING / 2 - 7} y={a.y} />
          {isHole ? (
            <circle cx={a.x + SPACING / 2 + 8} cy={a.y} r={7} strokeWidth={2.5} className="fill-background text-brand-600" />
          ) : (
            <Electron x={a.x + SPACING / 2 + 7} y={a.y} />
          )}
        </g>,
      );
    }
    if (a.r < 2) {
      bonds.push(
        <g key={`v${a.r}${a.c}`}>
          <path d={`M${a.x - 4},${a.y + 18} V${a.y + SPACING - 18} M${a.x + 4},${a.y + 18} V${a.y + SPACING - 18}`} strokeWidth={1.25} className="opacity-60" />
          <Electron x={a.x} y={a.y + SPACING / 2 - 7} />
          <Electron x={a.x} y={a.y + SPACING / 2 + 7} />
        </g>,
      );
    }
  });
  return (
    <g>
      {bonds}
      {atomsAt.map((a) => {
        const label = a.r === 1 && a.c === 1 ? centre : "Si";
        return (
          <g key={`a${a.r}${a.c}`}>
            <circle cx={a.x} cy={a.y} r={17} className={label === "Si" ? "fill-card" : "fill-brand-100"} />
            <Text x={a.x} y={a.y + 4} anchor="middle">{label}</Text>
          </g>
        );
      })}
      {extraElectron && (
        <g className="text-brand-600">
          <circle cx={196} cy={112} r={6} className="fill-current stroke-none" />
          <path d="M206,104 q8,-8 16,-4 M206,120 q8,8 16,4" strokeWidth={1.5} />
        </g>
      )}
    </g>
  );
}

/* ---------- PN junction ---------- */

const carrierGrid = (x1: number, x2: number) => {
  const pts: { x: number; y: number }[] = [];
  for (let x = x1; x <= x2; x += 22) for (const y of [52, 80, 108, 136]) pts.push({ x: x + ((y / 4) % 2) * 6, y });
  return pts;
};

function Junction({ depletion, y0 = 0 }: { depletion: number; y0?: number }) {
  const mid = 210;
  const dl = mid - depletion / 2;
  const dr = mid + depletion / 2;
  return (
    <g transform={`translate(0 ${y0})`}>
      <rect x={30} y={36} width={360} height={116} rx={6} />
      <rect x={dl} y={36} width={depletion} height={116} strokeWidth={0} className="fill-secondary" />
      <path d={`M${dl},36 V152 M${dr},36 V152`} strokeDasharray="4 3" strokeWidth={1.25} />
      {carrierGrid(42, dl - 14).map((p, i) => <Hole key={`h${i}`} x={p.x} y={p.y} />)}
      {carrierGrid(dr + 8, 380).map((p, i) => <Electron key={`e${i}`} x={p.x} y={p.y} />)}
      {depletion >= 40 &&
        [56, 88, 120].map((y) => (
          <g key={y}>
            <Text x={dl + depletion * 0.25} y={y + 4} anchor="middle">−</Text>
            <Text x={dl + depletion * 0.75} y={y + 4} anchor="middle">+</Text>
          </g>
        ))}
    </g>
  );
}

/* ---------- logic gate shapes (ANSI) ---------- */

function GateShape({ kind, x, y }: { kind: "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR"; x: number; y: number }) {
  const inputs = kind === "NOT" ? [y + 15] : [y + 12, y + 28];
  const isOr = kind === "OR" || kind === "NOR" || kind === "XOR";
  const bubble = kind === "NAND" || kind === "NOR" || kind === "NOT";
  const outX = kind === "NOT" ? x + 30 : isOr ? x + 45 : x + 40;
  const outY = kind === "NOT" ? y + 15 : y + 20;
  const body =
    kind === "NOT"
      ? `M${x},${y} L${x + 30},${y + 15} L${x},${y + 30} Z`
      : isOr
        ? `M${x},${y} Q${x + 15},${y + 20} ${x},${y + 40} Q${x + 30},${y + 40} ${x + 45},${y + 20} Q${x + 30},${y} ${x},${y} Z`
        : `M${x},${y} H${x + 20} A20,20 0 0 1 ${x + 20},${y + 40} H${x} Z`;
  return (
    <g>
      {inputs.map((iy) => <path key={iy} d={`M${x - 22},${iy} H${kind === "XOR" ? x - 1 : isOr ? x + 6 : x}`} />)}
      {kind === "XOR" && <path d={`M${x - 7},${y} Q${x + 8},${y + 20} ${x - 7},${y + 40}`} />}
      <path d={body} className="fill-card" />
      {bubble && <circle cx={outX + 4} cy={outY} r={4} className="fill-card" />}
      <path d={`M${outX + (bubble ? 8 : 0)},${outY} H${outX + 26}`} />
      <Text x={x + 18} y={y + 62} anchor="middle">{kind}</Text>
    </g>
  );
}

/* ---------- diode physics for the I-V graphs ---------- */

const VT = 0.02585; // thermal voltage at 300 K
const IS = 1e-3 / Math.exp(0.6 / VT); // chosen so I ≈ 1 mA at 0.6 V, typical of a small silicon diode
const diodeMilliamps = (v: number) => IS * (Math.exp(v / VT) - 1) * 1000;

export const conceptDiagrams = {
  "silicon-lattice": { viewBox: "20 0 320 280", render: () => <Lattice centre="Si" /> },
  "n-type-doping": { viewBox: "20 0 320 280", render: () => <Lattice centre="P" extraElectron /> },
  "p-type-doping": { viewBox: "20 0 320 280", render: () => <Lattice centre="B" holeOnBond /> },

  "pn-junction": {
    viewBox: "0 0 420 200",
    render: () => (
      <>
        <Junction depletion={70} />
        <Text x={110} y={24} anchor="middle">p-type: holes (○)</Text>
        <Text x={310} y={24} anchor="middle">n-type: free electrons (●)</Text>
        <Text x={210} y={172} anchor="middle">depletion region</Text>
        <Text x={210} y={188} anchor="middle" small>no free carriers, only fixed charges (− and +)</Text>
      </>
    ),
  },

  "diode-bias": {
    viewBox: "0 0 420 360",
    render: () => (
      <>
        <Text x={210} y={22} anchor="middle">Forward bias: + on the p side</Text>
        <Junction depletion={16} y0={6} />
        <Text x={40} y={176} small>+ terminal</Text>
        <Text x={380} y={176} anchor="end" small>− terminal</Text>
        <Text x={210} y={176} anchor="middle" small>thin region, current flows</Text>
        <Text x={210} y={204} anchor="middle">Reverse bias: + on the n side</Text>
        <Junction depletion={150} y0={188} />
        <Text x={40} y={358} small>− terminal</Text>
        <Text x={380} y={358} anchor="end" small>+ terminal</Text>
        <Text x={210} y={358} anchor="middle" small>wide region, almost no current</Text>
      </>
    ),
  },

  "diode-iv-curve": {
    viewBox: "0 0 400 230",
    render: () => (
      <Plot
        curves={[{ fn: diodeMilliamps, label: "almost no current until about 0.6 V", labelAt: 0.05 }]}
        xMin={-0.2}
        xMax={0.8}
        yMin={0}
        yMax={50}
        xTicks={[-0.2, 0, 0.2, 0.4, 0.6, 0.8]}
        yTicks={[0, 10, 20, 30, 40, 50]}
        xLabel="voltage across the diode (V)"
        yLabel="current (mA)"
        guides={[{ x: 0.7, label: "≈ 0.7 V" }]}
      />
    ),
  },

  "ohmic-vs-diode-curve": {
    viewBox: "0 0 400 230",
    render: () => (
      <Plot
        curves={[
          { fn: (v) => (v / 50) * 1000, label: "50 Ω resistor: straight line", labelAt: 0.95 },
          { fn: diodeMilliamps, label: "diode: bends sharply", labelAt: 0.55, dashed: true },
        ]}
        xMin={0}
        xMax={2}
        yMin={0}
        yMax={40}
        xTicks={[0, 0.5, 1, 1.5, 2]}
        yTicks={[0, 10, 20, 30, 40]}
        xLabel="voltage (V)"
        yLabel="current (mA)"
      />
    ),
  },

  "rc-charging-curve": {
    viewBox: "0 0 400 230",
    render: () => (
      <Plot
        curves={[{ fn: (x) => (1 - Math.exp(-x)) * 100, label: "capacitor voltage", labelAt: 1.7 }]}
        xMin={0}
        xMax={5}
        yMin={0}
        yMax={100}
        xTicks={[0, 1, 2, 3, 4, 5]}
        yTicks={[0, 25, 50, 75, 100]}
        xLabel="time, in time constants (τ = RC)"
        yLabel="% of supply voltage"
        guides={[
          { x: 1, y: (1 - Math.exp(-1)) * 100, label: "63 % after 1τ" },
          { x: 5, y: (1 - Math.exp(-5)) * 100, label: "99 % after 5τ", anchor: "end" },
        ]}
      />
    ),
  },

  "capacitor-structure": {
    viewBox: "0 0 380 200",
    render: () => (
      <>
        <rect x={156} y={40} width={48} height={120} strokeWidth={0} className="fill-secondary" />
        <path d="M150,36 V164 M210,36 V164" strokeWidth={5} />
        <path d="M40,100 H150 M210,100 H340" />
        <circle cx={36} cy={100} r={4} className="fill-background" />
        <circle cx={344} cy={100} r={4} className="fill-background" />
        {[54, 82, 110, 138].map((y) => (
          <g key={y}>
            <Text x={166} y={y + 4} anchor="middle">+</Text>
            <Text x={194} y={y + 4} anchor="middle">−</Text>
          </g>
        ))}
        <Text x={180} y={24} anchor="middle" small>two metal plates</Text>
        <Text x={180} y={182} anchor="middle" small>insulator between them</Text>
        <Text x={80} y={88} anchor="middle" small>+Q</Text>
        <Text x={290} y={88} anchor="middle" small>−Q</Text>
      </>
    ),
  },

  "npn-layers": {
    viewBox: "0 0 420 210",
    render: () => (
      <>
        <rect x={40} y={50} width={140} height={90} className="fill-brand-100" />
        <rect x={180} y={50} width={36} height={90} className="fill-secondary" />
        <rect x={216} y={50} width={164} height={90} className="fill-card" />
        <Text x={110} y={42} anchor="middle">emitter (n, heavily doped)</Text>
        <Text x={190} y={164} anchor="end">base (p, very thin)</Text>
        <Text x={298} y={42} anchor="middle">collector (n)</Text>
        <path d="M70,95 H350" strokeWidth={3} />
        <polygon points="350,87 366,95 350,103" className="fill-current stroke-none" />
        <Text x={298} y={86} anchor="middle" small>most electrons cross the base</Text>
        <path d="M198,108 V176" strokeWidth={1.5} />
        <polygon points="192,172 198,184 204,172" className="fill-current stroke-none" />
        <Text x={206} y={196} small>a few leave through the base</Text>
      </>
    ),
  },

  "mosfet-channel": {
    viewBox: "0 0 420 330",
    render: () => {
      const section = (y: number, on: boolean, title: string) => (
        <g>
          <Text x={210} y={y} anchor="middle">{title}</Text>
          <rect x={40} y={y + 50} width={340} height={90} className="fill-card" />
          <Text x={210} y={y + 128} anchor="middle" small>p-type body</Text>
          <rect x={56} y={y + 50} width={80} height={38} rx={6} className="fill-brand-100" />
          <rect x={284} y={y + 50} width={80} height={38} rx={6} className="fill-brand-100" />
          <Text x={96} y={y + 74} anchor="middle" small>n source</Text>
          <Text x={324} y={y + 74} anchor="middle" small>n drain</Text>
          <rect x={140} y={y + 40} width={140} height={10} strokeWidth={1} className="fill-secondary" />
          <rect x={140} y={y + 20} width={140} height={20} className="fill-current" />
          <Text x={292} y={y + 34} small>gate (oxide below)</Text>
          {on && (
            <>
              <rect x={136} y={y + 51} width={148} height={10} strokeWidth={0} className="fill-brand-500" />
              <Text x={210} y={y + 78} anchor="middle" small>channel of electrons</Text>
            </>
          )}
        </g>
      );
      return (
        <>
          {section(20, false, "Gate voltage below threshold: no channel, no current")}
          {section(180, true, "Gate voltage above threshold: a channel connects source and drain")}
        </>
      );
    },
  },

  "logic-levels": {
    viewBox: "0 0 380 250",
    render: () => {
      const bar = (x: number, title: string, hi: number, lo: number, hiLabel: string, loLabel: string, hiText: string, loText: string) => (
        <g>
          <Text x={x + 30} y={18} anchor="middle">{title}</Text>
          <rect x={x} y={30} width={60} height={190} className="fill-card" />
          <rect x={x} y={30} width={60} height={hi - 30} strokeWidth={0} className="fill-brand-100" />
          <rect x={x} y={lo} width={60} height={220 - lo} strokeWidth={0} className="fill-secondary" />
          <path d={`M${x},${hi} H${x + 60} M${x},${lo} H${x + 60}`} strokeWidth={1.5} />
          <Text x={x + 66} y={hi + 4} small>{hiLabel}</Text>
          <Text x={x + 66} y={lo + 4} small>{loLabel}</Text>
          <Text x={x + 30} y={(30 + hi) / 2 + 4} anchor="middle" small>{hiText}</Text>
          <Text x={x + 30} y={(lo + 220) / 2 + 4} anchor="middle" small>{loText}</Text>
        </g>
      );
      return (
        <>
          {bar(40, "Output gives", 70, 190, "V_OH", "V_OL", "high", "low")}
          {bar(220, "Input reads", 100, 160, "V_IH", "V_IL", "as 1", "as 0")}
          <Text x={250} y={134} anchor="middle" small>undefined</Text>
          <path d="M160,70 H214 M160,190 H214" strokeWidth={1} strokeDasharray="3 3" />
          <path d="M200,70 V100 M200,160 V190" strokeWidth={1.5} />
          <Text x={196} y={90} anchor="end" small>NM_H</Text>
          <Text x={196} y={180} anchor="end" small>NM_L</Text>
          <Text x={10} y={224} small>0 V</Text>
          <Text x={10} y={34} small>V_DD</Text>
        </>
      );
    },
  },

  "logic-gate-symbols": {
    viewBox: "0 0 420 200",
    render: () => (
      <>
        <GateShape kind="NOT" x={50} y={20} />
        <GateShape kind="AND" x={180} y={15} />
        <GateShape kind="OR" x={310} y={15} />
        <GateShape kind="NAND" x={50} y={115} />
        <GateShape kind="NOR" x={180} y={115} />
        <GateShape kind="XOR" x={310} y={115} />
      </>
    ),
  },
} satisfies Record<string, Entry>;
