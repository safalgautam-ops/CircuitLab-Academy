import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const seriesAndParallelResistors: LessonContent = {
  slug: "series-and-parallel-resistors",
  title: "Series and parallel resistors",
  summary: "Derive the series and parallel formulas from Kirchhoff's laws and use them to simplify real networks.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Derive the equivalent resistance of series and parallel resistors from Kirchhoff's laws.",
    "Identify which quantity is shared in series and in parallel connections.",
    "Simplify a network that mixes series and parallel parts.",
    "Explain why household circuits are wired in parallel.",
  ],
  prerequisites: ["kirchhoffs-laws"],
  blocks: [
    {
      type: "paragraph",
      text: "Most circuits contain more than one resistor. Two arrangements come up again and again, series and parallel, and each can be replaced by a single equivalent resistor that behaves the same as far as the rest of the circuit can tell. Both formulas come straight out of Kirchhoff's laws.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Series", meaning: "Connected end to end in a single path, so the same current flows through each part." },
        { term: "Parallel", meaning: "Connected side by side between the same two nodes, so each part has the same voltage." },
        { term: "Equivalent resistance", meaning: "The single resistor that would behave exactly like a whole group of resistors, as far as the rest of the circuit can tell." },
        { term: "Reciprocal", meaning: "One divided by a number. The reciprocal of 4 is 1/4 = 0.25. Parallel resistors add as reciprocals." },
      ],
    },
    { type: "heading", text: "Series" },
    {
      type: "paragraph",
      text: "Resistors are in series when they are connected end to end with nothing branching off between them. There is only one path, so the same current must go through each of them.",
    },
    {
      type: "diagram",
      diagram: "series-resistors",
      alt: "A battery connected to two resistors, R1 and R2, placed one after the other in a single loop.",
      caption: "Series: one path, so the same current flows through R1 and R2.",
    },
    {
      type: "derivation",
      title: "Series resistance from KVL",
      steps: [
        { expression: "I₁ = I₂ = I", reason: "KCL: with a single path, the current is the same everywhere." },
        { expression: "V = V₁ + V₂", reason: "KVL: the source voltage is shared between the resistors." },
        { expression: "V = I·R₁ + I·R₂ = I (R₁ + R₂)", reason: "Ohm's law for each resistor." },
        { expression: "R_total = V / I = R₁ + R₂", reason: "The single resistor that would draw the same current." },
      ],
      result: "R_total = R₁ + R₂ + … + Rₙ",
    },
    {
      type: "paragraph",
      text: "Each resistor takes a share of the voltage in proportion to its resistance, which is the idea behind the voltage divider in the next lesson. For example, 1 kΩ and 2 kΩ in series across 12 V give R_total = 3 kΩ and I = 4 mA, so the 1 kΩ resistor drops 4 V and the 2 kΩ drops 8 V.",
    },
    { type: "heading", text: "Parallel" },
    {
      type: "paragraph",
      text: "Resistors are in parallel when both ends of each one connect to the same two nodes. They all have the same voltage across them, and the current splits between them.",
    },
    {
      type: "diagram",
      diagram: "parallel-resistors",
      alt: "A battery connected to two resistors, R1 and R2, each placed across the same pair of wires so that the current splits between them.",
      caption: "Parallel: two paths, so R1 and R2 have the same voltage across them.",
    },
    {
      type: "derivation",
      title: "Parallel resistance from KCL",
      steps: [
        { expression: "V₁ = V₂ = V", reason: "KVL: both resistors connect between the same two nodes." },
        { expression: "I = I₁ + I₂", reason: "KCL at the node where the current splits." },
        { expression: "I = V/R₁ + V/R₂ = V (1/R₁ + 1/R₂)", reason: "Ohm's law for each branch." },
        { expression: "1/R_total = I / V = 1/R₁ + 1/R₂", reason: "The single resistor that would draw the same total current." },
        { expression: "R_total = R₁R₂ / (R₁ + R₂)", reason: "For exactly two resistors, combine the fractions." },
      ],
      result: "1/R_total = 1/R₁ + 1/R₂ + … + 1/Rₙ",
    },
    {
      type: "paragraph",
      text: "Adding a resistor in parallel always gives the current one more path, so the equivalent resistance always goes down and is always smaller than the smallest resistor. Two equal resistors in parallel give half the value of one. 2 kΩ in parallel with 3 kΩ gives (2000 × 3000)/(2000 + 3000) = 1200 Ω.",
    },
    {
      type: "reasoning",
      title: "Why parallel branches act independently",
      points: [
        { claim: "Each branch sees the full voltage.", explanation: "Both resistors connect straight across the supply, so each one gets the whole 12 V." },
        { claim: "So each current is just V/R.", explanation: "One branch does not change the other's current." },
        { claim: "The supply provides the total.", explanation: "KCL adds the branch currents together, and that total is what defines the equivalent resistance." },
      ],
    },
    {
      type: "worked-example",
      title: "Currents in parallel branches",
      problem: "A 12 V supply feeds a 6 kΩ resistor and a 3 kΩ resistor in parallel. Find each branch current, the total current and the equivalent resistance.",
      steps: [
        "Both resistors have 12 V across them",
        "I₁ = 12 / 6000 = 2 mA and I₂ = 12 / 3000 = 4 mA",
        "KCL: I = 2 + 4 = 6 mA",
        "R_total = 12 V / 6 mA = 2 kΩ, which matches 6k × 3k / 9k",
      ],
      answer: "2 mA and 4 mA, 6 mA in total, equivalent to 2 kΩ. The smaller resistor takes the larger current.",
    },
    { type: "heading", text: "Mixed networks" },
    {
      type: "paragraph",
      text: "Real networks mix the two. The trick is to simplify one piece at a time, replacing any group that is purely series or purely parallel with its equivalent and redrawing until one resistor is left. For example, 1 kΩ in series with a pair of 2 kΩ resistors in parallel is 1 kΩ + 1 kΩ = 2 kΩ. Be careful though: two resistors are only in parallel if both of their ends share nodes, and only in series if nothing else connects at the point between them.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Why your home is wired in parallel",
      text: "Every socket and light in a house connects across the same supply, in parallel. That way each appliance gets the full supply voltage and can be switched on or off without affecting the others. Old-style Christmas lights were wired in series, which is why one blown bulb could make the whole string go dark: it broke the only path.",
    },
    {
      type: "paragraph",
      text: "Engineers also combine resistors to get values that are not sold, or to share the heat between several parts. Two 1 kΩ resistors in parallel give 500 Ω, and each one only carries half the current. The usual mistakes are adding parallel resistances directly instead of their reciprocals, and expecting a parallel combination to be larger than its parts.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.seriesParallel, refs.kirchhoff, refs.householdSafety, tutorials.sf_series_and_parallel_circuits, topicVideos.yt_7vHh1sfZ5KE, topicVideos.yt_SquBn_HwdzI],
  assessment: {
    title: "Checkpoint: series and parallel",
    passingPercent: 75,
    questions: [
      {
        id: "series-total",
        type: "numeric",
        prompt: "Resistors of 1 kΩ, 2.2 kΩ and 330 Ω are connected in series. What is the total resistance, in ohms?",
        unit: "Ω",
        answer: 3530,
        relativeTolerance: 0.01,
        explanation: "Series resistances add: 1000 + 2200 + 330 = 3530 Ω.",
      },
      {
        id: "parallel-total",
        type: "numeric",
        prompt: "A 2 kΩ resistor is connected in parallel with a 3 kΩ resistor. What is the equivalent resistance, in ohms?",
        unit: "Ω",
        answer: 1200,
        relativeTolerance: 0.01,
        explanation: "(2000 × 3000) / (2000 + 3000) = 6 000 000 / 5000 = 1200 Ω.",
      },
      {
        id: "divider-voltage",
        type: "numeric",
        prompt: "A 12 V source is connected across 1 kΩ and 2 kΩ resistors in series. What is the voltage across the 2 kΩ resistor, in volts?",
        unit: "V",
        answer: 8,
        relativeTolerance: 0.01,
        explanation: "I = 12 V / 3 kΩ = 4 mA, so V = 4 mA × 2 kΩ = 8 V.",
      },
      {
        id: "parallel-shared",
        type: "single-choice",
        prompt: "Which quantity is the same for every resistor in a parallel connection?",
        options: [
          { id: "current", text: "Current" },
          { id: "voltage", text: "Voltage" },
          { id: "power", text: "Power" },
        ],
        correctOptionId: "voltage",
        explanation: "Parallel resistors connect between the same two nodes, so they share the same voltage. The current divides between the branches.",
      },
      {
        id: "three-parallel",
        type: "numeric",
        prompt: "What is the equivalent resistance of 100 Ω, 100 Ω and 50 Ω all in parallel, in ohms?",
        unit: "Ω",
        answer: 25,
        relativeTolerance: 0.01,
        explanation: "1/R = 1/100 + 1/100 + 1/50 = 0.04, so R = 25 Ω.",
      },
    ],
  },
};
