import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const diodesInPractice: LessonContent = {
  slug: "diodes-in-practice",
  title: "Diodes in practice",
  summary: "Reverse-polarity protection, flyback diodes, Zener clamps, LEDs and rectifiers: the diode circuits you find on real boards.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain reverse-polarity, flyback and clamp protection circuits.",
    "Size a series resistor for a Zener clamp or an LED.",
    "Recognise a bridge rectifier and know what it does.",
  ],
  prerequisites: ["pn-junction-and-diodes"],
  blocks: [
    {
      type: "paragraph",
      text: "Most diodes on a circuit board are there to protect something or to steer current. Once you know the handful of standard patterns, you can look at an unfamiliar board and tell what most of them are for.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Schottky diode", meaning: "A diode built differently from a PN diode, with a lower forward voltage drop and faster switching." },
        { term: "Inductor", meaning: "A coil of wire that resists changes in the current through it. Relay coils and motors behave like inductors." },
        { term: "Zener diode", meaning: "A diode designed to conduct backwards at a precise voltage, used to clamp or set voltages." },
        { term: "LED", meaning: "Light-emitting diode: a diode that gives off light when current flows forward through it." },
        { term: "Rectifier", meaning: "A circuit that turns alternating current (AC), which reverses direction, into direct current (DC), which flows one way." },
      ],
    },
    { type: "heading", text: "Reverse-polarity protection" },
    {
      type: "paragraph",
      text: "Connect a battery backwards and many circuits are destroyed instantly. The simplest fix is a diode in series with the supply: it conducts when the polarity is right and blocks when it is wrong. The cost is the forward drop, which wastes power and lowers the supply. Schottky diodes are often used here because their forward drop is lower than a silicon PN diode's, and many designs use a MOSFET instead for even less loss.",
    },
    { type: "heading", text: "Flyback diodes" },
    {
      type: "paragraph",
      text: "An inductor, such as a relay coil or motor winding, resists changes in its current: v = L·di/dt. When a transistor switches the coil off, the current tries to stop almost instantly, so di/dt is huge and so is the voltage. Even 10 mH with 1 A stopping in 1 µs would theoretically produce 10 000 V, more than enough to destroy the transistor. A diode across the coil, pointing back towards the supply, gives the current a path to keep circulating and die away safely. Pointing back towards the supply means the cathode (the end with the stripe) goes to the positive supply side of the coil and the anode goes to the side the transistor switches. Fitted the other way round, the diode conducts as soon as the transistor turns on and shorts the supply through the transistor. If you see a diode across a relay coil, that is what it is for.",
    },
    { type: "heading", text: "Zener diodes and clamps" },
    {
      type: "paragraph",
      text: "A Zener diode is built to break down in reverse at a precise voltage, its Zener voltage V_Z, and hold close to that voltage over a range of currents. With a series resistor it can clamp a signal or provide a simple reference. The resistor sets the current: whatever voltage is not across the Zener appears across the resistor.",
    },
    {
      type: "reasoning",
      title: "Why the resistor sets the Zener current",
      points: [
        { claim: "The Zener holds a nearly fixed voltage.", explanation: "In breakdown it stays close to V_Z, so the Zener, not the resistor, sets the output." },
        { claim: "The resistor takes the leftover voltage.", explanation: "Whatever the supply has above V_Z drops across it, and Ohm's law fixes its current." },
        { claim: "That current gets shared.", explanation: "The load takes what it needs and the Zener takes the rest, so you size R for the load plus a minimum Zener current." },
      ],
    },
    {
      type: "worked-example",
      title: "A Zener clamp",
      problem: "A 5.1 V Zener is fed from 12 V and must supply a 20 mA load while keeping at least 5 mA through the Zener. What series resistor do you need?",
      steps: [
        "Total current: 20 + 5 = 25 mA",
        "Voltage across the resistor: 12 − 5.1 = 6.9 V",
        "R = 6.9 / 0.025 = 276 Ω, so use the next value down, 270 Ω",
        "With no load, the Zener takes all 25.6 mA and dissipates 5.1 × 0.0256 ≈ 0.13 W",
        "The resistor dissipates 6.9² / 270 ≈ 0.18 W whatever the load",
      ],
      answer: "270 Ω rated 0.25 W or more, with a Zener rated for well above 0.13 W.",
    },
    {
      type: "paragraph",
      text: "The same idea, built to react very fast, is the transient voltage suppressor (TVS) diode. You find them right next to USB connectors and other external ports, clamping static discharges before they reach the chips.",
    },
    { type: "heading", text: "LEDs" },
    {
      type: "paragraph",
      text: "A light-emitting diode gives off light when forward current flows. Its forward voltage is higher than a silicon diode's and depends on the colour and material, so take it from the datasheet. Because current rises so steeply with voltage, an LED always needs something to limit its current, usually a series resistor sized with Ohm's law as in the Ohm's law lesson. Photodiodes work the other way round: reverse biased, they pass a small current proportional to the light hitting them. An optocoupler puts an LED and a photodetector in one package so that a signal can cross between two circuits with no electrical connection.",
    },
    { type: "heading", text: "Rectifiers" },
    {
      type: "paragraph",
      text: "Four diodes in a bridge turn AC into pulsating DC: on each half of the cycle, two diodes conduct and steer the current the same way through the load. The output peak is the input peak minus two diode drops, about 1.4 V. A large capacitor after the bridge smooths the pulses into nearly steady DC. You find this at the input of most mains-powered supplies, which is a reason to treat that part of a board as hazardous.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Protection circuits and you",
      text: "Clamp and TVS diodes on a debug header or port tell you the designer expected that line to be touched from outside. They also mean your probes see a little extra capacitance and leakage. Optocouplers mark an isolation boundary, often between a dangerous mains side and a safe low-voltage side. Never connect your tools across that boundary.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.semiconductorDevices, refs.rlCircuits, refs.malvino, refs.sedraSmith, tutorials.sf_diodes, topicVideos.yt_c6I7Ycbv8B8],
  assessment: {
    title: "Checkpoint: diodes in practice",
    passingPercent: 75,
    questions: [
      {
        id: "flyback",
        type: "single-choice",
        prompt: "Why is a diode placed across a relay coil?",
        options: [
          { id: "flyback", text: "To give the coil current a safe path when the coil is switched off" },
          { id: "brightness", text: "To make the relay switch faster" },
          { id: "polarity", text: "To show which way round the relay goes" },
        ],
        correctOptionId: "flyback",
        explanation: "Without the diode, the collapsing coil current creates a large voltage spike that can destroy the switching transistor.",
      },
      {
        id: "zener-resistor",
        type: "numeric",
        prompt: "A 3.3 V Zener fed from 9 V must pass a total of 19 mA through its series resistor. What resistance is needed, in ohms?",
        unit: "Ω",
        answer: 300,
        relativeTolerance: 0.01,
        explanation: "R = (9 − 3.3) / 0.019 = 5.7 / 0.019 = 300 Ω.",
      },
      {
        id: "bridge-drop",
        type: "single-choice",
        prompt: "How much lower is a bridge rectifier's output peak than its input peak, for silicon diodes?",
        options: [
          { id: "one", text: "About 0.7 V" },
          { id: "two", text: "About 1.4 V" },
          { id: "none", text: "No drop" },
        ],
        correctOptionId: "two",
        explanation: "Two diodes conduct on each half-cycle, so the output loses about two drops of 0.7 V.",
      },
      {
        id: "optocoupler",
        type: "single-choice",
        prompt: "What does an optocoupler provide?",
        options: [
          { id: "isolation", text: "Electrical isolation between two circuits that still lets a signal pass" },
          { id: "gain", text: "Voltage gain for audio signals" },
          { id: "storage", text: "Energy storage" },
        ],
        correctOptionId: "isolation",
        explanation: "The signal crosses as light between an LED and a photodetector, with no electrical connection.",
      },
    ],
  },
};
