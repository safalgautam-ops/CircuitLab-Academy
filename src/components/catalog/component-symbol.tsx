import type { ReactNode } from "react";
import type { SymbolId } from "@/domain/components/component-schema";
import { ArrowAlong, DiodeH, InductorH, Mosfet, Npn, resistorH, Text } from "@/components/lesson/diagram-parts";

/**
 * Schematic symbols for catalog entries, drawn with the same parts as the
 * lesson diagrams. Each symbol labels its terminals.
 */
type SymbolEntry = { viewBox: string; label: string; render: () => ReactNode };

function IcBox({ left, right, title }: { left: string[]; right: string[]; title: string }) {
  const h = Math.max(left.length, right.length) * 20 + 10;
  return (
    <g>
      <rect x={60} y={10} width={80} height={h} rx={3} className="fill-card" />
      <Text x={100} y={h + 26} anchor="middle" small>{title}</Text>
      {left.map((l, i) => (
        <g key={l}>
          <path d={`M30,${25 + i * 20} H60`} />
          <Text x={64} y={29 + i * 20} small>{l}</Text>
        </g>
      ))}
      {right.map((l, i) => (
        <g key={l}>
          <path d={`M140,${25 + i * 20} H170`} />
          <Text x={136} y={29 + i * 20} anchor="end" small>{l}</Text>
        </g>
      ))}
    </g>
  );
}

const symbols: Record<SymbolId, SymbolEntry> = {
  resistor: {
    viewBox: "0 0 200 70",
    label: "Resistor symbol: a zigzag line between two terminals.",
    render: () => (
      <>
        <path d={resistorH(30, 170, 35)} />
        <Text x={100} y={62} anchor="middle" small>R (US zigzag; IEC uses a rectangle)</Text>
      </>
    ),
  },
  capacitor: {
    viewBox: "0 0 200 70",
    label: "Capacitor symbol: two parallel plates.",
    render: () => (
      <>
        <path d="M30,35 H95 M105,35 H170" />
        <path d="M95,15 V55 M105,15 V55" strokeWidth={3} />
      </>
    ),
  },
  "capacitor-polarized": {
    viewBox: "0 0 200 70",
    label: "Polarised capacitor symbol: one straight plate marked plus and one curved plate.",
    render: () => (
      <>
        <path d="M30,35 H95 M108,35 H170" />
        <path d="M95,15 V55" strokeWidth={3} />
        <path d="M112,15 Q102,35 112,55" strokeWidth={3} />
        <Text x={80} y={20} small>+</Text>
      </>
    ),
  },
  inductor: {
    viewBox: "0 0 200 70",
    label: "Inductor symbol: a row of loops.",
    render: () => <InductorH x1={30} x2={170} y={40} />,
  },
  potentiometer: {
    viewBox: "0 0 200 90",
    label: "Potentiometer symbol: a resistor with an arrow, the wiper, pointing at it.",
    render: () => (
      <>
        <path d={resistorH(30, 170, 35)} />
        <path d="M100,80 V48" />
        <ArrowAlong x1={100} y1={80} x2={100} y2={45} t={1} size={6} />
        <Text x={24} y={30} anchor="end" small>1</Text>
        <Text x={176} y={30} small>3</Text>
        <Text x={108} y={82} small>wiper (2)</Text>
      </>
    ),
  },
  crystal: {
    viewBox: "0 0 200 70",
    label: "Crystal symbol: a rectangle between two plates.",
    render: () => (
      <>
        <path d="M30,35 H84 M116,35 H170" />
        <path d="M84,18 V52 M116,18 V52" strokeWidth={3} />
        <rect x={90} y={22} width={20} height={26} className="fill-card" />
      </>
    ),
  },
  diode: {
    viewBox: "0 0 200 70",
    label: "Diode symbol: a triangle pointing at a bar. The bar is the cathode.",
    render: () => (
      <>
        <DiodeH x1={30} x2={170} y={32} />
        <Text x={40} y={62} small>anode</Text>
        <Text x={160} y={62} anchor="end" small>cathode</Text>
      </>
    ),
  },
  led: {
    viewBox: "0 0 200 70",
    label: "LED symbol: a diode with two arrows pointing away, for emitted light.",
    render: () => (
      <>
        <DiodeH x1={30} x2={170} y={38} />
        <path d="M104,20 L118,6 M114,26 L128,12" />
        <ArrowAlong x1={104} y1={20} x2={118} y2={6} t={1} size={4} />
        <ArrowAlong x1={114} y1={26} x2={128} y2={12} t={1} size={4} />
        <Text x={40} y={66} small>anode</Text>
        <Text x={160} y={66} anchor="end" small>cathode</Text>
      </>
    ),
  },
  npn: {
    viewBox: "0 0 200 90",
    label: "NPN transistor symbol: base on the left, collector at the top, emitter at the bottom with an arrow pointing out.",
    render: () => (
      <>
        <path d="M50,45 H96" />
        <Npn bx={96} cy={45} />
        <path d="M118,21 V6 M118,69 V84" />
        <Text x={44} y={49} anchor="end" small>B</Text>
        <Text x={126} y={14} small>C</Text>
        <Text x={126} y={84} small>E</Text>
      </>
    ),
  },
  nmos: {
    viewBox: "0 0 200 90",
    label: "N-channel MOSFET symbol: gate on the left, drain at the top, source at the bottom.",
    render: () => (
      <>
        <Mosfet x={100} cy={45} kind="n" gateFrom={50} />
        <Text x={44} y={49} anchor="end" small>G</Text>
        <Text x={126} y={14} small>D</Text>
        <Text x={126} y={84} small>S</Text>
      </>
    ),
  },
  regulator: {
    viewBox: "0 0 200 90",
    label: "Voltage regulator block: input on the left, output on the right, ground at the bottom.",
    render: () => (
      <>
        <rect x={65} y={15} width={70} height={40} rx={3} className="fill-card" />
        <path d="M30,35 H65 M135,35 H170 M100,55 V80" />
        <Text x={70} y={39} small>IN</Text>
        <Text x={130} y={39} anchor="end" small>OUT</Text>
        <Text x={106} y={76} small>GND</Text>
      </>
    ),
  },
  "ic-555": {
    viewBox: "0 0 200 130",
    label: "555 timer block with its eight pins.",
    render: () => <IcBox title="555 timer" left={["TRIG 2", "THRES 6", "CONT 5", "RESET 4"]} right={["8 VCC", "3 OUT", "7 DISCH", "1 GND"]} />,
  },
  "spi-flash": {
    viewBox: "0 0 200 130",
    label: "SPI flash block with its eight pins.",
    render: () => <IcBox title="SPI flash" left={["/CS 1", "CLK 6", "DI 5", "DO 2"]} right={["8 VCC", "3 /WP", "7 /HOLD", "4 GND"]} />,
  },
  "push-button": {
    viewBox: "0 0 200 70",
    label: "Normally open push-button symbol: a bar above two contacts.",
    render: () => (
      <>
        <path d="M30,50 H80 M120,50 H170" />
        <circle cx={80} cy={50} r={3} className="fill-current stroke-none" />
        <circle cx={120} cy={50} r={3} className="fill-current stroke-none" />
        <path d="M74,36 H126 M100,36 V18 M92,18 H108" />
      </>
    ),
  },
  relay: {
    viewBox: "0 0 200 100",
    label: "Relay symbol: a coil on the left linked by a dashed line to a changeover contact. At rest COM touches NC; when the coil is powered it moves to NO.",
    render: () => (
      <>
        <rect x={30} y={30} width={30} height={40} className="fill-card" />
        <path d="M45,10 V30 M45,70 V90" />
        <path d="M45,50 H120" strokeDasharray="4 4" />
        {/* At rest the lever touches NC. */}
        <path d="M110,92 V60 L150,70" />
        <path d="M150,30 H175 M150,30 V40 M150,70 H175" />
        <Text x={104} y={94} anchor="end" small>COM</Text>
        <Text x={178} y={26} anchor="end" small>NO</Text>
        <Text x={178} y={86} anchor="end" small>NC</Text>
        <Text x={20} y={54} anchor="end" small>coil</Text>
      </>
    ),
  },
  battery: {
    viewBox: "0 0 200 70",
    label: "Cell symbol: a long plate, positive, and a short thick plate, negative.",
    render: () => (
      <>
        <path d="M30,35 H95 M105,35 H170" />
        <path d="M95,12 V58" strokeWidth={2.5} />
        <path d="M105,22 V48" strokeWidth={5} />
        <Text x={84} y={14} small>+</Text>
        <Text x={112} y={14} small>−</Text>
      </>
    ),
  },
  connector: {
    viewBox: "0 0 200 70",
    label: "Connector symbol: a row of numbered pins.",
    render: () => (
      <>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx={55 + i * 30} cy={30} r={6} className="fill-card" />
            <path d={`M${55 + i * 30},36 V56`} />
            <Text x={55 + i * 30} y={16} anchor="middle" small>{String(i + 1)}</Text>
          </g>
        ))}
      </>
    ),
  },
};

export function ComponentSymbol({ symbol, className }: { symbol: SymbolId; className?: string }) {
  const { viewBox, label, render: Render } = symbols[symbol];
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={className ?? "w-full fill-none stroke-current text-foreground"}
      strokeWidth={2}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Render />
    </svg>
  );
}
