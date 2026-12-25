import type { ReactNode } from "react";
import { ArrowAlong, CapacitorV, DiodeH, Dot, Ground, InductorH, Meter, OpAmp, resistorH, resistorV, SwitchH, SwitchV, Terminal, Text } from "./diagram-parts";
import { Plot } from "./plot";

/**
 * Diagrams for the inductors, power, analog and practical courses. Graphs are
 * plotted from their equations; schematics use the shared symbols.
 */
type Entry = { viewBox: string; render: () => ReactNode };

/** Battery symbol on a vertical wire, long plate (+) on top. */
function Cell({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      <path d={`M${x},${y1} V${mid - 5} M${x},${mid + 5} V${y2}`} />
      <path d={`M${x - 14},${mid - 5} H${x + 14}`} strokeWidth={2.5} />
      <path d={`M${x - 7},${mid + 5} H${x + 7}`} strokeWidth={4} />
    </g>
  );
}

const R = 100;
const L = 10e-3;
const C = 100e-9;
const rlcRelativeCurrent = (fkHz: number) => {
  const w = 2 * Math.PI * fkHz * 1000;
  const x = w * L - 1 / (w * C);
  return (R / Math.hypot(R, x)) * 100;
};

export const practicalDiagrams = {
  "multimeter-connections": {
    viewBox: "0 0 420 200",
    render: () => (
      <>
        <Text x={105} y={20} anchor="middle">Voltage: across the part</Text>
        <Cell x={30} y1={50} y2={160} />
        <path d="M30,50 H180" />
        <path d={resistorV(130, 50, 160)} />
        <path d="M30,160 H180" />
        <path d="M180,50 V91 M180,119 V160" />
        <Meter x={180} y={105} letter="V" />
        <Dot x={130} y={50} />
        <Dot x={130} y={160} />
        <Text x={310} y={20} anchor="middle">Current: in the path</Text>
        <Cell x={240} y1={50} y2={160} />
        <path d="M240,50 H300 M328,50 H380" />
        <Meter x={314} y={50} letter="A" />
        <path d={resistorV(380, 50, 160)} />
        <path d="M240,160 H380" />
        <Text x={210} y={190} anchor="middle" small>Never connect a meter set to amps across a supply: it is almost a short circuit.</Text>
      </>
    ),
  },

  "breadboard-layout": {
    viewBox: "0 0 440 276",
    render: () => {
      const cols = Array.from({ length: 20 }, (_, i) => 50 + i * 18);
      const rows = [62, 76, 90, 104, 118, 158, 172, 186, 200, 214];
      const rails = [24, 36, 244, 256];
      return (
        <>
          <rect x={30} y={12} width={380} height={256} rx={8} className="fill-card" />
          <rect x={30} y={128} width={380} height={18} strokeWidth={0} className="fill-secondary" />
          <rect x={cols[5]! - 8} y={54} width={16} height={72} rx={6} strokeWidth={2} className="fill-brand-100 text-brand-600" />
          <rect x={42} y={17} width={356} height={14} rx={6} strokeWidth={2} className="fill-brand-100 text-brand-600" />
          {rails.map((y) => cols.map((x) => <rect key={`r${x}-${y}`} x={x - 2.5} y={y - 2.5} width={5} height={5} strokeWidth={0} className="fill-current" />))}
          {rows.map((y) => cols.map((x) => <rect key={`h${x}-${y}`} x={x - 2.5} y={y - 2.5} width={5} height={5} strokeWidth={0} className="fill-current" />))}
          <Text x={18} y={28} anchor="middle" small>+</Text>
          <Text x={18} y={40} anchor="middle" small>−</Text>
          <Text x={18} y={92} anchor="middle" small>a–e</Text>
          <Text x={18} y={188} anchor="middle" small>f–j</Text>
          <Text x={18} y={248} anchor="middle" small>+</Text>
          <Text x={18} y={260} anchor="middle" small>−</Text>
          <Text x={220} y={141} anchor="middle" small>gap down the middle: chips straddle it</Text>
        </>
      );
    },
  },

  "inductor-field": {
    viewBox: "0 0 420 220",
    render: () => (
      <>
        <path d="M40,110 H110" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={i} cx={130 + i * 32} cy={110} rx={14} ry={40} className="fill-none" />
        ))}
        <path d="M290,110 H370" />
        <ArrowAlong x1={40} y1={110} x2={100} y2={110} t={0.7} size={4} />
        <Text x={44} y={98} small>current I</Text>
        <g className="opacity-60">
          <path d="M100,110 H320" strokeDasharray="5 4" strokeWidth={1.5} />
          <ArrowAlong x1={100} y1={110} x2={320} y2={110} t={0.95} size={4} />
          <path d="M320,104 C380,40 50,40 100,104" strokeWidth={1.5} />
          <path d="M320,116 C380,180 50,180 100,116" strokeWidth={1.5} />
          <ArrowAlong x1={240} y1={58} x2={180} y2={58} t={0.5} size={4} />
          <ArrowAlong x1={240} y1={162} x2={180} y2={162} t={0.5} size={4} />
        </g>
        <Text x={336} y={98} small>N</Text>
        <Text x={78} y={130} small>S</Text>
        <Text x={210} y={34} anchor="middle" small>magnetic field lines</Text>
      </>
    ),
  },

  "rl-current-curve": {
    viewBox: "0 0 400 230",
    render: () => (
      <Plot
        curves={[{ fn: (x) => (1 - Math.exp(-x)) * 100, label: "inductor current", labelAt: 1.7 }]}
        xMin={0}
        xMax={5}
        yMin={0}
        yMax={100}
        xTicks={[0, 1, 2, 3, 4, 5]}
        yTicks={[0, 25, 50, 75, 100]}
        xLabel="time, in time constants (τ = L/R)"
        yLabel="% of final current V/R"
        guides={[{ x: 1, y: (1 - Math.exp(-1)) * 100, label: "63 % after 1τ" }]}
      />
    ),
  },

  "rlc-resonance": {
    viewBox: "0 0 400 230",
    render: () => (
      <Plot
        curves={[{ fn: rlcRelativeCurrent, label: "current", labelAt: 6.3 }]}
        xMin={1}
        xMax={10}
        yMin={0}
        yMax={100}
        xTicks={[1, 2, 4, 6, 8, 10]}
        yTicks={[0, 25, 50, 75, 100]}
        xLabel="frequency (kHz)"
        yLabel="% of peak current"
        guides={[{ x: 1 / (2 * Math.PI * Math.sqrt(L * C)) / 1000, label: "f₀ ≈ 5 kHz" }]}
      />
    ),
  },

  "buck-converter": {
    viewBox: "0 0 440 220",
    render: () => (
      <>
        <Cell x={40} y1={60} y2={170} />
        <Text x={58} y={120} small>V_in</Text>
        <path d="M40,60 H90" />
        <SwitchH x1={90} x2={150} y={60} />
        <Text x={120} y={36} anchor="middle" small>switch (PWM)</Text>
        <path d="M150,60 H190" />
        <Dot x={190} y={60} />
        <path d="M190,60 V96" />
        <g>
          <polygon points="181,132 199,132 190,114" className="fill-current" />
          <path d="M181,114 H199" strokeWidth={2.5} />
          <path d="M190,96 V114 M190,132 V170" />
        </g>
        <Text x={204} y={128} small>diode</Text>
        <InductorH x1={190} x2={290} y={60} />
        <Text x={240} y={44} anchor="middle" small>inductor</Text>
        <Dot x={290} y={60} />
        <path d="M290,60 H380" />
        <CapacitorV x={310} y1={60} y2={170} />
        <path d={resistorV(370, 60, 170)} />
        <Text x={384} y={120} small>load</Text>
        <path d="M40,170 H370" />
        <Ground x={200} y={170} />
        <Terminal x={400} y={60} />
        <path d="M380,60 H396" />
        <Text x={400} y={46} anchor="middle" small>V_out</Text>
      </>
    ),
  },

  "boost-converter": {
    viewBox: "0 0 460 220",
    render: () => (
      <>
        <Cell x={40} y1={60} y2={170} />
        <Text x={58} y={120} small>V_in</Text>
        <path d="M40,60 H80" />
        <InductorH x1={80} x2={180} y={60} />
        <Text x={130} y={44} anchor="middle" small>inductor</Text>
        <path d="M180,60 H200" />
        <Dot x={200} y={60} />
        <SwitchV x={200} y1={60} y2={170} />
        <Text x={222} y={120} small>switch (PWM)</Text>
        <DiodeH x1={200} x2={300} y={60} />
        <Text x={250} y={36} anchor="middle" small>diode</Text>
        <Dot x={330} y={60} />
        <path d="M300,60 H420" />
        <CapacitorV x={330} y1={60} y2={170} />
        <path d={resistorV(400, 60, 170)} />
        <Text x={412} y={120} small>load</Text>
        <path d="M40,170 H400" />
        <Dot x={200} y={170} />
        <Dot x={330} y={170} />
        <Ground x={120} y={170} />
        <Terminal x={440} y={60} />
        <path d="M420,60 H436" />
        <Text x={440} y={46} anchor="middle" small>V_out</Text>
      </>
    ),
  },

  "op-amp-inverting": {
    viewBox: "0 0 420 200",
    render: () => (
      <>
        <OpAmp x={200} y={110} />
        <Terminal x={50} y={88} />
        <Text x={50} y={74} anchor="middle" small>V_in</Text>
        <path d={resistorH(54, 140, 88)} />
        <Text x={97} y={74} anchor="middle" small>R_in</Text>
        <path d="M140,88 H200 M170,88 V40" />
        <Dot x={170} y={88} />
        <path d={resistorH(170, 290, 40)} />
        <Text x={230} y={26} anchor="middle" small>R_f</Text>
        <path d="M290,40 V110" />
        <path d="M260,110 H340" />
        <Dot x={290} y={110} />
        <Terminal x={344} y={110} />
        <Text x={344} y={96} anchor="middle" small>V_out</Text>
        <path d="M200,132 H180 V156" />
        <Ground x={180} y={156} />
      </>
    ),
  },

  "rc-lowpass-response": {
    viewBox: "0 0 400 230",
    render: () => (
      <Plot
        curves={[{ fn: (x) => (1 / Math.sqrt(1 + 10 ** (2 * x))) * 100, label: "output / input", labelAt: -1.6 }]}
        xMin={-2}
        xMax={2}
        yMin={0}
        yMax={100}
        xTicks={[-2, -1, 0, 1, 2]}
        xTickLabel={(t) => ({ "-2": "f_c/100", "-1": "f_c/10", "0": "f_c", "1": "10 f_c", "2": "100 f_c" })[String(t)] ?? ""}
        axisAtLeft
        yTicks={[0, 25, 50, 75, 100]}
        xLabel="frequency (each step is ten times higher)"
        yLabel="% of input reaching output"
        guides={[{ x: 0, y: (1 / Math.SQRT2) * 100, label: "70.7 % at f_c" }]}
      />
    ),
  },

  "adc-quantization": {
    viewBox: "0 0 400 230",
    render: () => (
      <Plot
        curves={[
          { fn: (v) => Math.min(7, Math.floor(v * 8)), label: "ADC output code (steps)", labelAt: 0.56 },
          { fn: (v) => v * 8, label: "ideal straight line", labelAt: 0.3, dashed: true },
        ]}
        xMin={0}
        xMax={1}
        yMin={0}
        yMax={8}
        xTicks={[0, 0.25, 0.5, 0.75, 1]}
        yTicks={[0, 2, 4, 6, 8]}
        xLabel="input voltage, as a fraction of V_ref"
        yLabel="output code (3-bit ADC)"
      />
    ),
  },
} satisfies Record<string, Entry>;
