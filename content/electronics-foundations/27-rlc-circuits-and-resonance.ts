import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const rlcCircuitsAndResonance: LessonContent = {
  slug: "rlc-circuits-and-resonance",
  title: "RLC circuits and resonance",
  summary: "Reactance, impedance and resonance: why a resistor, inductor and capacitor together pick out one frequency.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Calculate the reactance of an inductor and a capacitor at a given frequency.",
    "Find the impedance of a series RLC circuit.",
    "Derive the resonant frequency f₀ = 1/(2π√(LC)) and explain why it matters.",
  ],
  prerequisites: ["rl-circuits"],
  blocks: [
    {
      type: "paragraph",
      text: "Feed an alternating current into a capacitor or an inductor and they behave like resistors whose value depends on frequency. Put a resistor, an inductor and a capacitor together and something special happens at one particular frequency: the circuit resonates. Resonance is how radios tune to a station, how crystals keep clocks accurate, and why some signals on circuit boards ring.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Alternating current (AC)", meaning: "Current that keeps reversing direction, usually as a smooth sine wave." },
        { term: "Reactance (X)", meaning: "How much a capacitor or inductor opposes an alternating current at a given frequency. Measured in ohms." },
        { term: "Impedance (Z)", meaning: "The total opposition to an alternating current, combining resistance and reactance. Measured in ohms." },
        { term: "Resonance", meaning: "The frequency at which the inductor's and capacitor's effects cancel out, so the circuit responds most strongly." },
      ],
    },
    { type: "heading", text: "Reactance" },
    {
      type: "paragraph",
      text: "An inductor resists changes in current, and at higher frequencies the current changes faster, so the inductor opposes it more. A capacitor is the opposite: at higher frequencies it charges and discharges so quickly that it hardly gets in the way. So an inductor's reactance rises with frequency, and a capacitor's falls.",
    },
    {
      type: "equation",
      expression: "X_L = 2πfL      X_C = 1 / (2πfC)",
      description: "Reactance of an inductor and of a capacitor.",
      variables: [
        { symbol: "X_L, X_C", meaning: "reactance of the inductor and of the capacitor", unit: "ohm (Ω)" },
        { symbol: "f", meaning: "frequency of the alternating current", unit: "hertz (Hz)" },
        { symbol: "L", meaning: "inductance", unit: "henry (H)" },
        { symbol: "C", meaning: "capacitance", unit: "farad (F)" },
      ],
      inWords: "An inductor's opposition grows in proportion to frequency: double the frequency, double the reactance. A capacitor's opposition shrinks as frequency rises: double the frequency, half the reactance. The 2π appears because one full cycle of a sine wave is 2π radians.",
    },
    {
      type: "paragraph",
      text: "In a series RLC circuit, the inductor's and capacitor's reactances work against each other, because one pushes the current to lag the voltage and the other pushes it to lead. Their effects subtract, and the result combines with the resistance like the sides of a right-angled triangle: Z = √(R² + (X_L − X_C)²).",
    },
    {
      type: "derivation",
      title: "The resonant frequency",
      steps: [
        { expression: "X_L = X_C", reason: "At resonance the two reactances cancel, leaving only the resistance, so Z = R." },
        { expression: "2πf₀L = 1 / (2πf₀C)", reason: "Substitute the reactance formulas." },
        { expression: "(2πf₀)² = 1 / (LC)", reason: "Multiply both sides by 2πf₀C, then divide both sides by LC." },
        { expression: "f₀ = 1 / (2π√(LC))", reason: "Take the square root and divide by 2π." },
      ],
      result: "f₀ = 1 / (2π√(LC))",
    },
    {
      type: "reasoning",
      title: "Why the current peaks at resonance",
      points: [
        { claim: "Below resonance the capacitor dominates.", explanation: "At low frequencies X_C is large, so it blocks most of the current." },
        { claim: "Above resonance the inductor dominates.", explanation: "At high frequencies X_L is large, so it blocks most of the current." },
        { claim: "At resonance they cancel.", explanation: "Only the resistance is left, so the impedance is at its smallest and the current at its largest." },
      ],
    },
    {
      type: "worked-example",
      title: "Finding a resonant frequency",
      problem: "A series circuit has L = 10 mH, C = 100 nF and R = 100 Ω. Find its resonant frequency and check that the reactances match there.",
      steps: [
        "LC = 0.01 × 100 × 10⁻⁹ = 1 × 10⁻⁹",
        "f₀ = 1 / (2π × √(1 × 10⁻⁹)) ≈ 5033 Hz",
        "X_L = 2π × 5033 × 0.01 ≈ 316 Ω and X_C = 1 / (2π × 5033 × 100 × 10⁻⁹) ≈ 316 Ω",
      ],
      answer: "About 5 kHz, where both reactances are 316 Ω and cancel, leaving just the 100 Ω resistor.",
    },
    {
      type: "diagram",
      diagram: "rlc-resonance",
      alt: "A graph of current, as a percentage of its peak, against frequency from 1 to 10 kilohertz. The curve is low at both ends and rises to a single peak at about 5 kilohertz, marked f zero.",
      caption: "Current in the example circuit as the frequency changes, plotted from Z = √(R² + (X_L − X_C)²). It peaks at the resonant frequency; a smaller resistance would make the peak narrower and taller.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Resonance at work",
      text: "An old radio tunes by changing a capacitor so that its RLC circuit resonates at the station's frequency. A quartz crystal behaves like a very precise RLC circuit, which is why it sets the clock of most microcontrollers that need accurate timing, such as for USB or a real-time clock. Many microcontrollers can also run from a less accurate internal oscillator. Resonance can also be a nuisance: the inductance and capacitance of circuit board traces form small RLC circuits that make fast edges overshoot and ring.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Ringing and glitches",
      text: "When you probe fast signals you will often see an edge overshoot and wobble before it settles. That is resonance in the wiring, including your probe's own ground lead. Knowing where it comes from stops you mistaking it for a real signal, and it is part of why voltage glitches injected into a chip do not look like clean square pulses by the time they arrive.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.rlcAc, refs.resonance, refs.rlcSeries, topicVideos.yt_jacrT6mISm0],
  assessment: {
    title: "Checkpoint: RLC and resonance",
    passingPercent: 75,
    questions: [
      {
        id: "xl",
        type: "numeric",
        prompt: "What is the reactance of a 10 mH inductor at 1 kHz, in ohms?",
        unit: "Ω",
        answer: 62.8,
        relativeTolerance: 0.01,
        explanation: "X_L = 2π × 1000 × 0.01 ≈ 62.8 Ω.",
      },
      {
        id: "f0",
        type: "numeric",
        prompt: "What is the resonant frequency of a 1 µH inductor with a 1 nF capacitor, in megahertz?",
        unit: "MHz",
        answer: 5.03,
        relativeTolerance: 0.01,
        explanation: "f₀ = 1 / (2π√(10⁻⁶ × 10⁻⁹)) ≈ 5.03 MHz.",
      },
      {
        id: "trend",
        type: "single-choice",
        prompt: "As frequency increases, a capacitor's reactance…",
        options: [
          { id: "falls", text: "Falls" },
          { id: "rises", text: "Rises" },
          { id: "same", text: "Stays the same" },
        ],
        correctOptionId: "falls",
        explanation: "X_C = 1/(2πfC), so a higher frequency gives a smaller reactance.",
      },
      {
        id: "impedance-at-f0",
        type: "single-choice",
        prompt: "At resonance, the impedance of a series RLC circuit equals…",
        options: [
          { id: "r", text: "The resistance R" },
          { id: "zero", text: "Zero" },
          { id: "xl", text: "X_L" },
        ],
        correctOptionId: "r",
        explanation: "The reactances cancel, so only R is left.",
      },
    ],
  },
};
