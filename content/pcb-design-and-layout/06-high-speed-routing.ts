import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const highSpeedRouting: LessonContent = {
  slug: "high-speed-routing",
  title: "High-speed routing",
  summary: "Matching lengths, measuring skew and keeping parallel runs short enough to behave.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Convert a length difference into skew.",
    "Explain why intra-pair skew matters before inter-pair matching.",
  ],
  prerequisites: ["controlled-impedance"],
  blocks: [
    { type: "heading", text: "Arrival time, not distance" },
    {
      type: "key-terms",
      terms: [
        { term: "Length matching", meaning: "Routing traces to the same electrical length so their signals arrive together." },
        { term: "Skew", meaning: "The difference in arrival time between signals meant to travel together." },
        { term: "Intra-pair skew", meaning: "The mismatch between the two halves of one differential pair." },
        { term: "Serpentine", meaning: "A zigzag that adds length without adding distance, at the cost of coupling between turns." },
        { term: "Via stub", meaning: "The unused part of a via below the layer where the signal leaves, which reflects at high frequency." },
        { term: "Crosstalk", meaning: "Energy coupling from one trace into a neighbour, growing with parallel length and shrinking with spacing." },
      ],
    },
    {
      type: "paragraph",
      text: "Matching is done in time, even though it is drawn in millimetres. In FR-4 a signal takes about 6 ps per millimetre, so a 5 mm length difference is about 30 ps of skew. Intra-pair skew matters first, because it turns a differential signal into a common-mode one and the pair loses the rejection that made it worth routing as a pair. A serpentine buys length, but its turns couple to each other if they are too close, so the usual rule is at least three trace widths between turns.",
    },
    {
      type: "reasoning",
      title: "Which mismatch hurts",
      points: [
        { claim: "Inside a pair, skew converts signal to common mode.", explanation: "The receiver subtracts the two halves, and a time offset leaves a residue." },
        { claim: "Parallel runs couple.", explanation: "Halving the gap roughly quadruples the coupled voltage, so spacing is the cheapest fix." },
      ],
    },
    {
      type: "worked-example",
      title: "Thirty picoseconds",
      problem:
        "The two halves of a differential pair differ by 5 mm. What skew does that create, and what would a 0.2 mm target give?",
      steps: [
        "5 mm x 6 ps per mm = 30 ps.",
        "0.2 mm x 6 ps per mm = 1.2 ps.",
      ],
      answer:
        "30 ps now, 1.2 ps at the target. That is the difference between a pair that works at 1 GHz and one that only works slowly.",
    },
  ],
  resources: [ref.ipc2221, ref.siBrochure],
  assessment: {
    title: "Checkpoint: high-speed routing",
    passingPercent: 67,
    questions: [
      {
        id: "skew",
        type: "single-choice",
        prompt: "A 5 mm length difference in FR-4 is roughly what skew?",
        options: [
          { id: "a", text: "30 ps" },
          { id: "b", text: "5 ps" },
          { id: "c", text: "500 ps" },
        ],
        correctOptionId: "a",
        explanation: "About 6 ps per millimetre.",
      },
      {
        id: "intra",
        type: "single-choice",
        prompt: "Why does intra-pair skew matter most?",
        options: [
          { id: "a", text: "It turns the differential signal into a common-mode one" },
          { id: "b", text: "It changes the pair's impedance to zero" },
          { id: "c", text: "It shortens the trace" },
        ],
        correctOptionId: "a",
        explanation: "The receiver's rejection depends on the two halves arriving together.",
      },
    ],
  },
};
