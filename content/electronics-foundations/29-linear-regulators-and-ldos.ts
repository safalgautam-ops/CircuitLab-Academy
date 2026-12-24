import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const linearRegulatorsAndLdos: LessonContent = {
  slug: "linear-regulators-and-ldos",
  title: "Linear regulators and LDOs",
  summary: "How a regulator holds a voltage steady, why it gets hot, and what dropout means.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Explain how a linear regulator keeps its output constant.",
    "Calculate a linear regulator's power loss and efficiency.",
    "Explain dropout voltage and what makes a regulator low-dropout.",
  ],
  prerequisites: ["batteries-and-power-sources"],
  blocks: [
    {
      type: "paragraph",
      text: "Chips need a steady supply voltage, but batteries sag and adapters vary. A voltage regulator takes an input that wobbles and produces an output that does not. The simplest kind, the linear regulator, is found on almost every board, usually as a small three-pin part near the power input.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Voltage regulator", meaning: "A circuit that keeps its output voltage constant even when the input voltage or the load changes." },
        { term: "Pass transistor", meaning: "The transistor inside a linear regulator that the current flows through. It acts like an automatically adjusted resistor." },
        { term: "Feedback", meaning: "Measuring the output and using it to correct the circuit, like adjusting a tap while watching the water level." },
        { term: "Dropout voltage", meaning: "The smallest difference between input and output at which the regulator can still hold its output steady." },
        { term: "LDO", meaning: "Low-dropout regulator: a linear regulator designed to work with only a small difference between input and output." },
      ],
    },
    {
      type: "paragraph",
      text: "Inside, a linear regulator compares its output with a precise internal reference voltage. If the output is too low, it lets more current through its pass transistor; if too high, it lets less. It is constantly adjusting, like a valve, so the output stays put. The catch is where the extra voltage goes: whatever the input has above the output is dropped across the pass transistor, and with current flowing through it, that becomes heat.",
    },
    {
      type: "equation",
      expression: "P_loss = (V_in − V_out) × I_load",
      description: "Power wasted as heat in a linear regulator (ignoring its small quiescent current).",
      variables: [
        { symbol: "P_loss", meaning: "heat produced in the regulator", unit: "watt (W)" },
        { symbol: "V_in, V_out", meaning: "input and output voltages", unit: "volt (V)" },
        { symbol: "I_load", meaning: "current drawn by the circuit", unit: "ampere (A)" },
      ],
      inWords: "The heat equals the voltage the regulator throws away times the current flowing through it. The bigger the gap between input and output, and the more current the circuit draws, the hotter the regulator gets.",
    },
    {
      type: "derivation",
      title: "Efficiency of a linear regulator",
      steps: [
        { expression: "P_out = V_out × I_load", reason: "Power delivered to the circuit." },
        { expression: "P_in ≈ V_in × I_load", reason: "The same current flows in at the higher input voltage (the regulator's own small current is ignored)." },
        { expression: "η = P_out / P_in ≈ V_out / V_in", reason: "Efficiency is useful power out divided by power in; the current cancels." },
      ],
      result: "η ≈ V_out / V_in",
    },
    {
      type: "reasoning",
      title: "Why linear regulators waste power",
      points: [
        { claim: "The current in equals the current out.", explanation: "A linear regulator cannot convert voltage into extra current; it can only drop voltage." },
        { claim: "So the dropped voltage is pure loss.", explanation: "Every volt between input and output times the load current turns into heat." },
      ],
    },
    {
      type: "worked-example",
      title: "12 V down to 5 V",
      problem: "A linear regulator supplies 5 V at 0.5 A from a 12 V input. How much power does it waste, and what is its efficiency?",
      steps: ["P_loss = (12 − 5) × 0.5 = 3.5 W", "η ≈ 5 / 12 ≈ 42 %"],
      answer: "3.5 W of heat, enough to need a heatsink, at only about 42 % efficiency. Going from 5 V to 3.3 V at 0.2 A would waste just 0.34 W at about 66 %.",
    },
    {
      type: "paragraph",
      text: "A regulator also needs some headroom: if the input falls too close to the output, it cannot regulate any more and the output starts to fall with the input. That minimum gap is the dropout voltage. Older regulators may need a couple of volts of headroom, while LDOs are designed to work with only a few hundred millivolts, which matters when running from a battery that is nearly as low as the output. Datasheets also specify the input and output capacitors a regulator needs to stay stable, and leaving them out can make the output oscillate.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Finding a board's power rails",
      text: "Regulators are the easiest way to map a device's power. Read the marking on each small regulator, look up its datasheet, and measure its output pin: now you know the rails, perhaps 3.3 V for the processor and 1.8 V for its core. Voltage glitching attacks target exactly these rails, often after removing the decoupling capacitors that sit around the regulator's output.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.malvino, refs.power, tutorials.sf_how_to_power_a_project, topicVideos.yt_cM7t1Mpu7s4],
  assessment: {
    title: "Checkpoint: linear regulators",
    passingPercent: 75,
    questions: [
      {
        id: "loss",
        type: "numeric",
        prompt: "A linear regulator outputs 5 V at 0.1 A from a 9 V input. How much power does it waste, in watts?",
        unit: "W",
        answer: 0.4,
        relativeTolerance: 0.01,
        explanation: "P = (9 − 5) × 0.1 = 0.4 W.",
      },
      {
        id: "efficiency",
        type: "numeric",
        prompt: "What is the approximate efficiency of a linear regulator going from 5 V to 3.3 V, in percent?",
        unit: "%",
        answer: 66,
        relativeTolerance: 0.01,
        explanation: "η ≈ V_out / V_in = 3.3 / 5 = 66 %.",
      },
      {
        id: "dropout",
        type: "single-choice",
        prompt: "What is a regulator's dropout voltage?",
        options: [
          { id: "headroom", text: "The smallest input-to-output difference at which it still regulates" },
          { id: "output", text: "Its output voltage" },
          { id: "max", text: "The maximum input voltage" },
        ],
        correctOptionId: "headroom",
        explanation: "Below the dropout voltage, the output can no longer be held steady and falls with the input.",
      },
    ],
  },
};
