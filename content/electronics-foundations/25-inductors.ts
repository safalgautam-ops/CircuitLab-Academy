import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const inductors: LessonContent = {
  slug: "inductors",
  title: "Inductors",
  summary: "Coils that resist changes in current: v = L·di/dt, stored energy, and why switching them off is dangerous for transistors.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain what inductance is and use v = L·di/dt.",
    "Derive the energy stored in an inductor, U = ½LI².",
    "Explain why inductive loads produce voltage spikes and how to tame them.",
  ],
  prerequisites: ["magnetic-fields-and-induction"],
  blocks: [
    {
      type: "paragraph",
      text: "An inductor is simply a coil of wire, often wound around a core. Because of Lenz's law, it resists any change in the current flowing through it. A capacitor resists changes in voltage; an inductor resists changes in current. The two are partners, and you will find both in every power supply.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Inductor", meaning: "A coil designed to have inductance. Its symbol is a row of loops or humps." },
        { term: "Inductance (L)", meaning: "How strongly a coil opposes changes in its current. Measured in henries (H), usually mH or µH." },
        { term: "Self-induction", meaning: "A coil's own changing current changes its own magnetic field, which induces a voltage in the same coil." },
        { term: "Core saturation", meaning: "When an iron core cannot take any more magnetic field, so the inductance suddenly drops." },
      ],
    },
    {
      type: "paragraph",
      text: "When the current through a coil changes, its magnetic field changes, and by Faraday's law that induces a voltage in the coil itself. By Lenz's law that voltage pushes against the change. So if you try to increase the current, the inductor pushes back; if you try to stop it, the inductor tries to keep it going. The faster you change the current, the harder it pushes.",
    },
    {
      type: "equation",
      expression: "v = L × di/dt",
      description: "Voltage across an inductor.",
      variables: [
        { symbol: "v", meaning: "voltage across the inductor", unit: "volt (V)" },
        { symbol: "L", meaning: "inductance", unit: "henry (H)" },
        { symbol: "di/dt", meaning: "how fast the current is changing", unit: "ampere per second (A/s)" },
      ],
      inWords: "The voltage across an inductor equals its inductance times how fast its current is changing. A steady current, however large, gives no voltage at all. A current that changes very quickly gives a very large voltage.",
    },
    {
      type: "derivation",
      title: "Energy stored, U = ½LI²",
      steps: [
        { expression: "P = v · i = L · i · di/dt", reason: "Power into the inductor is voltage times current, using v = L·di/dt." },
        { expression: "dU = P · dt = L · i · di", reason: "The energy added in a short time dt." },
        { expression: "U = ∫₀^I L · i · di = ½ L I²", reason: "Add up the energy as the current rises from zero to I." },
      ],
      result: "U = ½ L I²  (stored in the magnetic field)",
    },
    {
      type: "reasoning",
      title: "Why fast changes mean big voltages",
      points: [
        { claim: "The voltage depends on the rate, not the size.", explanation: "v = L·di/dt cares only about how fast the current changes." },
        { claim: "Small times make big rates.", explanation: "Dividing a change in current by a very short time gives a very large number, so the voltage gets large." },
      ],
    },
    {
      type: "worked-example",
      title: "Turning off an inductor quickly",
      problem: "A 1 mH inductor carries 0.2 A. A switch forces that current to zero in 10 µs. What voltage appears across the inductor? How much energy was stored?",
      steps: [
        "di/dt = 0.2 A / 10 × 10⁻⁶ s = 20 000 A/s",
        "v = L × di/dt = 0.001 × 20 000 = 20 V",
        "U = ½ × 0.001 × 0.2² = 20 µJ",
      ],
      answer: "20 V, from a circuit that may only run at a few volts. Switching faster would make it even larger.",
    },
    {
      type: "paragraph",
      text: "This is why every relay coil, motor and solenoid driven by a transistor needs a flyback diode across it, as you saw in the diodes lesson. When the transistor turns off, the inductor keeps the current flowing through the diode instead of producing a voltage spike large enough to destroy the transistor. Real inductors are not perfect: the wire has some resistance, and iron cores saturate if the current is too high, so datasheets list a maximum current as well as the inductance.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Inductors on target boards",
      text: "On a circuit board, inductors usually sit next to switching power regulators, which you will meet in the power electronics course. Finding them is a quick way to locate the power supply section and work out which rails a device has, a useful first step before probing or voltage glitching.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.selfInductance, refs.magneticEnergy, refs.malvino, topicVideos.yt_NgwXkUt3XxQ, topicVideos.yt_KSylo01n5FY],
  assessment: {
    title: "Checkpoint: inductors",
    passingPercent: 75,
    questions: [
      {
        id: "steady-current",
        type: "single-choice",
        prompt: "An ideal inductor carries a steady 2 A. What voltage is across it?",
        options: [
          { id: "zero", text: "0 V" },
          { id: "two", text: "2 V" },
          { id: "depends", text: "It depends on the current" },
        ],
        correctOptionId: "zero",
        explanation: "v = L·di/dt, and a steady current has di/dt = 0.",
      },
      {
        id: "spike",
        type: "numeric",
        prompt: "A 2 mH inductor's current drops from 0.5 A to zero in 50 µs. What voltage appears across it, in volts?",
        unit: "V",
        answer: 20,
        relativeTolerance: 0.01,
        explanation: "di/dt = 0.5 / 50 × 10⁻⁶ = 10 000 A/s, so v = 0.002 × 10 000 = 20 V.",
      },
      {
        id: "energy",
        type: "numeric",
        prompt: "How much energy does a 10 mH inductor store at 0.5 A, in millijoules?",
        unit: "mJ",
        answer: 1.25,
        relativeTolerance: 0.01,
        explanation: "U = ½ × 0.01 × 0.25 = 0.00125 J = 1.25 mJ.",
      },
      {
        id: "compare",
        type: "single-choice",
        prompt: "An inductor resists sudden changes in…",
        options: [
          { id: "current", text: "Current" },
          { id: "voltage", text: "Voltage" },
          { id: "resistance", text: "Resistance" },
        ],
        correctOptionId: "current",
        explanation: "An inductor opposes changes in current. A capacitor opposes changes in voltage.",
      },
    ],
  },
};
