import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, videos } from "./shared";

export const multimetersAndMeasurement: LessonContent = {
  slug: "multimeters-and-measurement",
  title: "Multimeters and electrical measurement",
  summary: "Measure voltage, current and resistance safely, and understand how the meter itself can change what you measure.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Use a multimeter to measure voltage, current, resistance and continuity.",
    "Connect a meter in parallel for voltage and in series for current.",
    "Explain how a meter's input resistance can load a circuit.",
  ],
  prerequisites: ["electrical-power-and-energy"],
  blocks: [
    {
      type: "paragraph",
      text: "So far you have calculated voltages and currents on paper. A multimeter lets you check them on a real circuit, and it is the first tool every electronics and hardware-security bench needs. This lesson shows what each setting does, how to connect the probes, and the two mistakes that blow fuses or give wrong readings.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Multimeter", meaning: "A handheld instrument that can measure several things: voltage, current, resistance and usually continuity and diode drops." },
        { term: "Probe", meaning: "The pointed test lead you touch to the circuit. Black goes in the COM (common) socket, red in the socket for what you are measuring." },
        { term: "Continuity", meaning: "Whether two points are connected by a very low resistance. The meter beeps when they are." },
        { term: "Input resistance", meaning: "The resistance the meter itself adds between its probes when measuring voltage. Ideally very high." },
      ],
    },
    { type: "heading", text: "Voltage goes across, current goes through" },
    {
      type: "paragraph",
      text: "A voltage is a difference between two points, so to measure it you touch the two probes to those two points while the circuit is running. The meter sits in parallel with the part. To measure current, the current has to flow through the meter, so you break the circuit and let the meter complete it. The meter sits in series. Mixing these up is the classic beginner mistake.",
    },
    {
      type: "diagram",
      diagram: "multimeter-connections",
      alt: "Two circuits side by side, each a battery and a resistor. On the left a voltmeter V is connected across the resistor, in parallel. On the right an ammeter A is placed in the wire, in series, so the current flows through it.",
      caption: "Voltage: the meter goes across the part. Current: the circuit is broken and the meter goes in the gap.",
    },
    {
      type: "paragraph",
      text: "A meter set to measure current has a very small internal resistance, so that it barely disturbs the circuit. That is exactly why you must never touch its probes straight across a battery or supply: with almost no resistance in the way, a huge current flows and either the meter's fuse blows or something worse happens. The commonest way to do this by accident is to leave the red lead in the A or mA socket after measuring current and then try to measure a voltage, so always move it back to the V socket. To measure resistance, the part must be unpowered, because the meter works by sending its own small current and measuring the voltage it produces. On a board, other parts in parallel can lower the reading, so lift one leg of the part if the value looks wrong.",
    },
    { type: "heading", text: "The meter is part of the circuit" },
    {
      type: "paragraph",
      text: "An ideal voltmeter would draw no current at all. A real one has a high input resistance, often around 10 MΩ for a digital multimeter (check yours in its manual). Connected across a part, that resistance sits in parallel with it. For most circuits this makes no difference, but across very high resistances it pulls the reading down. This is the same loading effect you met with voltage dividers.",
    },
    {
      type: "reasoning",
      title: "Why a meter can change the reading",
      points: [
        { claim: "The meter adds a resistor across what it measures.", explanation: "Its input resistance is in parallel with the part, and parallel resistance is always smaller than either one." },
        { claim: "In a divider, a smaller bottom resistor gets less voltage.", explanation: "So the voltage you read is lower than it was before you connected the meter." },
        { claim: "It only matters when the part is a large resistance.", explanation: "If the part is much smaller than the meter's 10 MΩ, the parallel combination barely changes." },
      ],
    },
    {
      type: "worked-example",
      title: "Measuring a high-resistance divider",
      problem: "A divider of two 1 MΩ resistors sits across 10 V, so the middle should be at 5 V. You measure it with a meter whose input resistance is 10 MΩ. What does the meter show?",
      steps: [
        "Bottom resistor in parallel with the meter: 1 MΩ ‖ 10 MΩ = 0.909 MΩ",
        "V = 10 × 0.909 / (1 + 0.909)",
        "V ≈ 4.76 V",
      ],
      answer: "About 4.76 V instead of 5 V. With 1 kΩ resistors the meter would read almost exactly 5 V.",
    },
    {
      type: "paragraph",
      text: "Most meters also have a diode test, which you met in the diodes lesson, and a continuity beeper, which is the fastest way to check whether two pins are really connected. On an unpowered board, continuity mode lets you trace which pads connect to ground or to a chip's pins without reading a single schematic.",
    },
    {
      type: "callout",
      tone: "security",
      title: "The first thing you do on a target",
      text: "Do this only on boards powered from a low-voltage battery, USB or a bench supply, never on anything with mains circuitry. First, with the board unpowered, use continuity to find which header pins are ground, checking against a known ground such as the USB connector's shield or the battery's negative terminal. Then power it and measure its supply rails and the other header pins against ground. A pin sitting at 3.3 V that drops briefly when the device boots or prints something is a good UART transmit candidate. These two steps tell you the logic voltage to set on your adapter and stop you from connecting the wrong pins.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.measuringInstruments, refs.ohm, videos.multimeterSparkfun, videos.multimeterEevblog],
  assessment: {
    title: "Checkpoint: measurement",
    passingPercent: 75,
    questions: [
      {
        id: "voltage-connection",
        type: "single-choice",
        prompt: "How do you connect a multimeter to measure the voltage across a resistor?",
        options: [
          { id: "parallel", text: "Across the resistor, in parallel, with the circuit powered" },
          { id: "series", text: "Break the circuit and put the meter in series" },
          { id: "unpowered", text: "Across the resistor with the power off" },
        ],
        correctOptionId: "parallel",
        explanation: "Voltage is measured between two points, so the meter goes across the part while the circuit runs.",
      },
      {
        id: "current-mistake",
        type: "single-choice",
        prompt: "Why must you never put a meter set to measure current directly across a battery?",
        options: [
          { id: "short", text: "Its resistance is very low, so it acts almost like a short circuit" },
          { id: "reverse", text: "It reverses the battery" },
          { id: "nothing", text: "It is fine, the reading is just wrong" },
        ],
        correctOptionId: "short",
        explanation: "A current range has a tiny internal resistance, so connecting it across a supply draws a very large current.",
      },
      {
        id: "loading",
        type: "numeric",
        prompt: "Two 1 MΩ resistors divide 10 V. A meter with 10 MΩ input resistance measures the middle. What does it read, in volts?",
        unit: "V",
        answer: 4.76,
        relativeTolerance: 0.01,
        explanation: "1 MΩ ‖ 10 MΩ = 0.909 MΩ, so V = 10 × 0.909 / 1.909 ≈ 4.76 V.",
      },
      {
        id: "resistance",
        type: "single-choice",
        prompt: "When measuring resistance, the circuit should be…",
        options: [
          { id: "off", text: "Unpowered" },
          { id: "on", text: "Powered" },
          { id: "either", text: "Either, it makes no difference" },
        ],
        correctOptionId: "off",
        explanation: "The meter measures resistance with its own small current; outside voltages give wrong readings and can damage the meter.",
      },
    ],
  },
};
