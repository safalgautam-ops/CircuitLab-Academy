import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const rlCircuits: LessonContent = {
  slug: "rl-circuits",
  title: "RL circuits",
  summary: "How current builds up in a resistor and inductor, the time constant L/R, and why relays take time to switch.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Derive the current in an RL circuit after it is switched on.",
    "Use the time constant τ = L/R.",
    "Compare RL and RC circuits.",
  ],
  prerequisites: ["inductors"],
  blocks: [
    {
      type: "paragraph",
      text: "Connect an inductor and a resistor to a battery and the current does not jump to its final value. The inductor fights the change, so the current climbs smoothly. It is the mirror image of a capacitor charging through a resistor, and the maths has exactly the same shape.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "RL circuit", meaning: "A circuit with a resistor (R) and an inductor (L), usually in series with a supply." },
        { term: "Time constant (τ = L/R)", meaning: "How long the current takes to reach about 63 % of its final value. Henries divided by ohms gives seconds." },
        { term: "Steady state", meaning: "What a circuit settles to after a long time, when nothing is changing any more." },
      ],
    },
    {
      type: "paragraph",
      text: "At the instant the switch closes, the current is zero, so the resistor has no voltage across it and the whole supply appears across the inductor. That large voltage means the current starts rising quickly. As the current grows, more voltage goes to the resistor and less is left for the inductor, so the current rises more and more slowly. After a long time the inductor has no voltage across it, behaves like a plain wire, and the current settles at V/R.",
    },
    {
      type: "derivation",
      title: "The RL current curve",
      steps: [
        { expression: "V = i·R + L · di/dt", reason: "KVL around the loop of supply, resistor and inductor." },
        { expression: "(L/R) · di/dt = V/R − i", reason: "Divide every term by R." },
        { expression: "i(t) = (V/R) · (1 − e^(−t/τ)), τ = L/R", reason: "This is the solution that starts at i = 0. It has the same form as the RC charging curve." },
      ],
      result: "i(t) = (V/R)(1 − e^(−t·R/L))",
    },
    {
      type: "diagram",
      diagram: "rl-current-curve",
      alt: "A graph of current, as a percentage of its final value, against time in time constants. It rises quickly at first, passes 63 percent at one time constant and levels off near 100 percent.",
      caption: "Current building up in an RL circuit, plotted from the equation above. Same shape as a capacitor charging.",
    },
    {
      type: "reasoning",
      title: "Why the time constant is L/R",
      points: [
        { claim: "More inductance slows things down.", explanation: "A bigger L pushes back harder against change, so the current takes longer to build." },
        { claim: "More resistance speeds things up.", explanation: "A bigger R means a smaller final current, which is reached sooner, and the resistor takes voltage away from the inductor faster." },
      ],
    },
    {
      type: "worked-example",
      title: "A solenoid coil switching on",
      problem: "A small 12 V solenoid coil has 100 mH of inductance and 10 Ω of resistance, driven from 12 V. What is the final current, the time constant, and the current after one time constant?",
      steps: ["Final current: 12 V / 10 Ω = 1.2 A", "τ = L/R = 0.1 / 10 = 0.01 s = 10 ms", "After 1τ: 1.2 × (1 − e⁻¹) ≈ 0.76 A"],
      answer: "1.2 A eventually, 10 ms time constant, about 0.76 A after 10 ms. The solenoid needs several milliseconds before its current is high enough to pull in. Small relay coils behave the same way, though they usually have more resistance and draw only tens of milliamps; check the relay's datasheet.",
    },
    {
      type: "paragraph",
      text: "RC and RL circuits are a matched pair. In an RC circuit the capacitor's voltage builds up and τ = RC; in an RL circuit the inductor's current builds up and τ = L/R. In both, after about five time constants the circuit is at its final value. When the supply is replaced by a path for the current, such as a short across the circuit or a flyback diode, both decay away along the mirror-image curve. Simply breaking an inductor's circuit gives the current nowhere to go, which causes the voltage spike from the inductors lesson.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Switching times you can see",
      text: "Relays, solenoids and motors all have inductance, so they respond milliseconds after the signal that drives them, and the mechanical movement of the armature or plunger adds more delay. When you watch a device with a logic analyser and an oscilloscope, that delay helps match a control signal from a microcontroller to the physical action it causes, such as a lock opening.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.rlCircuits, refs.selfInductance, topicVideos.yt_iPtlIxaPG94, topicVideos.yt_OeaSZPTYClA],
  assessment: {
    title: "Checkpoint: RL circuits",
    passingPercent: 75,
    questions: [
      {
        id: "tau",
        type: "numeric",
        prompt: "What is the time constant of a 0.24 H inductor in series with 48 Ω, in milliseconds?",
        unit: "ms",
        answer: 5,
        relativeTolerance: 0.01,
        explanation: "τ = L/R = 0.24 / 48 = 0.005 s = 5 ms.",
      },
      {
        id: "final",
        type: "numeric",
        prompt: "That circuit is driven from 24 V. What is the final current, in amperes?",
        unit: "A",
        answer: 0.5,
        relativeTolerance: 0.01,
        explanation: "In steady state the inductor acts like a wire, so I = V/R = 24 / 48 = 0.5 A.",
      },
      {
        id: "start",
        type: "single-choice",
        prompt: "At the instant an RL circuit is switched on, the current is…",
        options: [
          { id: "zero", text: "Zero" },
          { id: "max", text: "At its maximum, V/R" },
          { id: "half", text: "Half its final value" },
        ],
        correctOptionId: "zero",
        explanation: "An inductor prevents the current from jumping, so it starts at zero and builds up.",
      },
    ],
  },
};
