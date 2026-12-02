import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const signalIntegrityOnTheBoard: LessonContent = {
  slug: "signal-integrity-on-the-board",
  title: "Signal integrity on the board",
  summary: "When a trace stops being a wire, what a reflection is, and how termination and IBIS models are used to predict it.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Decide when a trace must be treated as a transmission line.",
    "Explain what termination does to a reflection.",
  ],
  prerequisites: ["power-heat-and-thermal-models"],
  blocks: [
    { type: "heading", text: "The track becomes a line" },
    {
      type: "key-terms",
      terms: [
        { term: "Transmission line", meaning: "A connection whose length is long enough, compared with the edge, that its distributed inductance and capacitance matter." },
        { term: "Characteristic impedance", meaning: "The impedance a line presents to a travelling edge, set by its geometry and dielectric." },
        { term: "Reflection", meaning: "Energy sent back down a line when the far end does not match its impedance." },
        { term: "Termination", meaning: "A resistor, or a network, at the end of a line that absorbs the edge instead of reflecting it." },
        { term: "IBIS model", meaning: "A behavioural description of a driver's output and a receiver's input, used instead of a full transistor model." },
        { term: "Eye diagram", meaning: "Many edges overlaid on one time window, so the open space shows the timing and voltage margin." },
      ],
    },
    {
      type: "paragraph",
      text: "A trace is a wire while the edge takes much longer to cross it than the signal takes to travel it. Once the two times are comparable, the track behaves as a transmission line and the far end can reflect. The usual rule of thumb is that a line matters when its one-way delay is more than about one sixth of the edge time. In FR-4 the delay is about 6 ns per metre, so a 50 mm trace adds 0.3 ns, which is small for a 10 ns edge and decisive for a 1 ns one.",
    },
    {
      type: "reasoning",
      title: "Why termination helps",
      points: [
        { claim: "A matched end absorbs the edge.", explanation: "With the load equal to the line's impedance, there is nothing to reflect." },
        { claim: "The mismatch decides the size of the ring.", explanation: "A big mismatch sends a large reflection back, which appears as overshoot and ringing at the driver." },
      ],
    },
    {
      type: "worked-example",
      title: "Is the track a line?",
      problem:
        "A clock with a 1 ns edge travels 50 mm across FR-4 to a receiver. Is the track a transmission line, and what would change if the edge were 10 ns?",
      steps: [
        "Delay = 50 mm x 6 ns per metre = 0.3 ns.",
        "0.3 ns is a third of a 1 ns edge, so the line matters; against a 10 ns edge it is one thirtieth and can be treated as a wire.",
      ],
      answer:
        "At 1 ns it is a line and needs a controlled impedance and a termination plan. At 10 ns the same layout is fine as a plain track.",
    },
  ],
  resources: [ref.ibis, ref.ngspice],
  assessment: {
    title: "Checkpoint: signal integrity",
    passingPercent: 67,
    questions: [
      {
        id: "when",
        type: "single-choice",
        prompt: "When does a trace have to be treated as a transmission line?",
        options: [
          { id: "a", text: "When its one-way delay is a significant fraction of the edge time" },
          { id: "b", text: "Whenever it is longer than 10 mm" },
          { id: "c", text: "Only above 1 GHz" },
        ],
        correctOptionId: "a",
        explanation: "The comparison is between the edge time and the line delay, not an absolute frequency.",
      },
      {
        id: "termination",
        type: "single-choice",
        prompt: "What does a termination resistor at the end of a line do?",
        options: [
          { id: "a", text: "Absorbs the edge so it is not reflected" },
          { id: "b", text: "Increases the line's impedance" },
          { id: "c", text: "Slows the driver" },
        ],
        correctOptionId: "a",
        explanation: "Matching the line's impedance removes the mismatch that causes the reflection.",
      },
    ],
  },
};
