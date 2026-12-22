import type { ReactNode } from "react";
import { dFlipFlop, pulseTrain, risingEdges, type Level } from "@/domain/electronics/digital-timing";
import type { diagramIds } from "@/domain/learning/content-schema";
import {
  ArrowAlong,
  DiodeH,
  DiodeUp,
  Dot,
  Ground,
  Mosfet,
  Npn,
  Rail,
  resistorH,
  resistorV,
  Terminal,
  Text,
} from "./diagram-parts";
import { conceptDiagrams } from "./concept-diagrams";
import { practicalDiagrams } from "./practical-diagrams";
import { timingGeometry, TimingRows } from "./timing-diagram";

/**
 * Lesson diagrams drawn as SVG with standard schematic symbols. Arrows show
 * conventional current. Timing diagrams are computed from the tested models
 * in domain/electronics/digital-timing, so the waveforms are correct by
 * construction. Every diagram has a text alternative supplied by the lesson.
 */
type DiagramId = (typeof diagramIds)[number];
type DiagramEntry = { viewBox: string; render: () => ReactNode };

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


const legacy = {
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

const bits = (s: string) => s.split("").map((c) => Number(c) as Level);

/** A horizontal dimension line with end ticks and a centred label below it. */
function Dimension({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g>
      <path d={`M${x1},${y - 5} V${y + 5} M${x2},${y - 5} V${y + 5} M${x1},${y} H${x2}`} strokeWidth={1.25} />
      <Text x={(x1 + x2) / 2} y={y + 16} anchor="middle" small>{label}</Text>
    </g>
  );
}

const flipFlop = (() => {
  const clk = pulseTrain(4, 4, 2, 2);
  const d = bits("1111000100001111");
  return { clk, d, q: dFlipFlop(clk, d, 0), edges: risingEdges(clk) };
})();

const pwm = pulseTrain(3, 8, 2, 2);

const diagrams: Record<DiagramId, DiagramEntry> = {
  ...conceptDiagrams,
  ...practicalDiagrams,
  "simple-circuit": { viewBox: "0 0 330 180", render: legacy["simple-circuit"] },
  "series-resistors": { viewBox: "0 0 330 180", render: legacy["series-resistors"] },
  "parallel-resistors": { viewBox: "0 0 330 180", render: legacy["parallel-resistors"] },
  "conductor-geometry": { viewBox: "0 0 330 180", render: legacy["conductor-geometry"] },
  "kcl-junction": { viewBox: "0 0 330 180", render: legacy["kcl-junction"] },
  "voltage-divider": { viewBox: "0 0 330 180", render: legacy["voltage-divider"] },

  "diode-symbol": {
    viewBox: "0 0 370 130",
    render: () => (
      <>
        <Text x={110} y={18} anchor="middle" small>schematic symbol</Text>
        <DiodeH x1={40} x2={180} y={60} />
        <Text x={62} y={40} anchor="middle">anode</Text>
        <Text x={160} y={40} anchor="middle">cathode</Text>
        <path d="M70,96 H150" strokeWidth={1.5} />
        <ArrowAlong x1={70} y1={96} x2={150} y2={96} t={1} size={5} />
        <Text x={110} y={116} anchor="middle" small>conventional current</Text>
        <Text x={288} y={18} anchor="middle" small>real part</Text>
        <path d="M206,60 H232 M318,60 H346" />
        <rect x={232} y={46} width={86} height={28} rx={6} />
        <rect x={296} y={46} width={10} height={28} className="fill-current stroke-none" />
        <Text x={301} y={98} anchor="middle" small>band marks the cathode</Text>
      </>
    ),
  },

  "npn-switch": {
    viewBox: "-40 0 340 240",
    render: () => (
      <>
        <Rail x1={180} x2={224} y={26} label="V_CC" />
        <path d={resistorV(202, 26, 106)} />
        <Text x={216} y={70}>load</Text>
        <path d="M202,106 V126" />
        <ArrowAlong x1={202} y1={106} x2={202} y2={126} t={0.9} size={4} />
        <Text x={190} y={120} anchor="end" small>I_C</Text>
        <Npn bx={180} cy={150} />
        <Text x={210} y={138} small>C</Text>
        <Text x={210} y={172} small>E</Text>
        <Text x={172} y={140} anchor="end" small>B</Text>
        <path d="M202,174 V204" />
        <Ground x={202} y={204} />
        <path d={resistorH(96, 166, 150)} />
        <path d="M166,150 H180" />
        <Text x={131} y={136} anchor="middle">R_B</Text>
        <Terminal x={52} y={150} />
        <path d="M56,150 H96" />
        <ArrowAlong x1={56} y1={150} x2={96} y2={150} t={0.75} size={4} />
        <Text x={78} y={142} anchor="middle" small>I_B</Text>
        <Text x={42} y={146} anchor="end">GPIO</Text>
        <Text x={42} y={162} anchor="end" small>3.3 V logic</Text>
      </>
    ),
  },

  "mosfet-level-shifter": {
    viewBox: "0 0 400 240",
    render: () => (
      <>
        <Rail x1={50} x2={176} y={40} label="3.3 V" />
        <Rail x1={296} x2={364} y={40} label="5 V" />
        <path d={resistorV(80, 40, 120)} />
        <Text x={94} y={84} small>pull-up</Text>
        <path d={resistorV(330, 40, 100)} />
        <Text x={344} y={74} small>pull-up</Text>
        <Mosfet x={200} cy={150} kind="n" gateFrom={160} />
        <path d="M160,150 V40" />
        <Dot x={160} y={40} />
        <Text x={154} y={164} anchor="end" small>gate</Text>
        <path d="M218,116 V100 H330" />
        <Dot x={330} y={100} />
        <path d="M330,100 H372" />
        <Terminal x={376} y={100} />
        <Text x={376} y={124} anchor="middle">HV</Text>
        <path d="M80,120 V200 H218 V184" />
        <Dot x={80} y={200} />
        <path d="M80,200 H40" />
        <Terminal x={36} y={200} />
        <Text x={36} y={224} anchor="middle">LV</Text>
        <Text x={224} y={112} small>drain</Text>
        <Text x={224} y={198} small>source</Text>
        <g className="opacity-70">
          <path d="M218,176 H248 M248,124 H218" />
          <DiodeUp x={248} y1={176} y2={124} />
          <Text x={262} y={154} small>body diode</Text>
        </g>
        <Dot x={218} y={176} />
        <Dot x={218} y={124} />
      </>
    ),
  },

  "cmos-inverter": {
    viewBox: "0 0 340 280",
    render: () => (
      <>
        <Rail x1={180} x2={236} y={26} label="V_DD" />
        <Mosfet x={190} cy={90} kind="p" gateFrom={150} />
        <path d="M208,56 V26" />
        <path d="M208,124 V176" />
        <Mosfet x={190} cy={210} kind="n" gateFrom={150} />
        <path d="M208,244 V250" />
        <Ground x={208} y={250} />
        <Text x={232} y={94}>pMOS</Text>
        <Text x={232} y={214}>nMOS</Text>
        <path d="M150,90 V210" />
        <path d="M80,150 H150" />
        <Dot x={150} y={150} />
        <Terminal x={76} y={150} />
        <Text x={76} y={136} anchor="middle">in</Text>
        <path d="M208,150 H290" />
        <Dot x={208} y={150} />
        <Terminal x={294} y={150} />
        <Text x={294} y={136} anchor="middle">out</Text>
      </>
    ),
  },

  "pwm-duty-cycle": {
    viewBox: "0 0 400 112",
    render: () => {
      const { xAt } = timingGeometry(pwm.length);
      return (
        <TimingRows signals={[{ name: "PWM", levels: pwm }]}>
          <Dimension x1={xAt(2)} x2={xAt(4)} y={56} label="high time" />
          <Dimension x1={xAt(2)} x2={xAt(10)} y={84} label="period T" />
        </TimingRows>
      );
    },
  },

  "d-flip-flop-timing": {
    viewBox: "0 0 400 168",
    render: () => {
      const { xAt } = timingGeometry(flipFlop.clk.length);
      return (
        <TimingRows
          top={18}
          signals={[
            { name: "CLK", levels: flipFlop.clk },
            { name: "D", levels: flipFlop.d },
            { name: "Q", levels: flipFlop.q },
          ]}
          markers={flipFlop.edges}
        >
          <Text x={xAt(2)} y={10} anchor="middle" small>rising edges</Text>
          <Text x={xAt(7.5)} y={66} anchor="middle" small>ignored</Text>
        </TimingRows>
      );
    },
  },
};

export function LessonDiagram({ diagram, alt, caption }: { diagram: DiagramId; alt: string; caption: string }) {
  const { viewBox, render: Content } = diagrams[diagram];
  return (
    <figure className="surface-card bg-dot-grid my-2 flex flex-col items-center gap-3 p-5 sm:p-6">
      <svg
        viewBox={viewBox}
        role="img"
        aria-label={alt}
        className="w-full max-w-lg fill-none stroke-current text-foreground"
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
