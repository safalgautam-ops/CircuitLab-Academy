import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const tracesAndCurrent: LessonContent = {
  slug: "traces-and-current",
  title: "Traces and current",
  summary: "Width, copper weight and temperature rise: sizing a trace for the current it carries and the drop it causes.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Size a trace from current and permitted temperature rise.",
    "Compute a voltage drop along a power trace.",
  ],
  prerequisites: ["return-paths"],
  blocks: [
    { type: "heading", text: "A trace is a resistor with a thermal limit" },
    {
      type: "key-terms",
      terms: [
        { term: "Trace width", meaning: "The cross-sectional width of the copper carrying a current." },
        { term: "Current capacity", meaning: "The current a trace can carry indefinitely without exceeding its permitted temperature rise." },
        { term: "Temperature rise", meaning: "How much hotter the trace runs than its surroundings because of resistive heating." },
        { term: "Voltage drop", meaning: "The loss along a trace caused by its resistance, which the load sees as a lower supply." },
        { term: "Sheet resistance", meaning: "The resistance of one square of copper of a given thickness, which makes resistance a matter of squares." },
        { term: "Fusing current", meaning: "The much larger current at which the trace melts, never a design target." },
      ],
    },
    {
      type: "paragraph",
      text: "Capacity tables assume a permitted temperature rise, usually 10 °C in still air. On 1 oz copper, a 0.25 mm trace carries about 1 A at that rise and a 1 mm trace about 2.8 A. Doubling the current quadruples the heating, so capacity does not scale linearly. The second question is drop: 0.1 Ω at 2 A costs 0.2 V, which is 4 per cent of a 5 V rail and enough to brown out a distant load. Power traces are therefore sized by both criteria, and a plane is often cheaper than a very wide trace.",
    },
    {
      type: "reasoning",
      title: "Two limits, two checks",
      points: [
        { claim: "Capacity is thermal.", explanation: "It asks whether the copper gets too hot, not whether the load still works." },
        { claim: "Drop is electrical.", explanation: "A trace can be comfortably cool and still lose too much voltage." },
      ],
    },
    {
      type: "worked-example",
      title: "Cool but too much drop",
      problem:
        "A 0.1 Ω trace carries 2 A from a 5 V regulator to a load. Is the trace overheating? What does the load see?",
      steps: [
        "Drop = 2 A x 0.1 Ω = 0.2 V, so the load sees 4.8 V.",
        "Dissipation is 0.4 W spread along the trace, which may be thermally fine.",
      ],
      answer:
        "The trace may be cool and still fail the load: 4.8 V is a 4 per cent drop, which leaves almost nothing of a 5 per cent rail for anything else. Widen it or shorten the path.",
    },
  ],
  resources: [ref.saturnToolkit, ref.ipc2221],
  assessment: {
    title: "Checkpoint: traces and current",
    passingPercent: 67,
    questions: [
      {
        id: "capacity",
        type: "single-choice",
        prompt: "Current capacity is limited by what?",
        options: [
          { id: "a", text: "The permitted temperature rise of the trace" },
          { id: "b", text: "The board's silkscreen colour" },
          { id: "c", text: "The number of layers" },
        ],
        correctOptionId: "a",
        explanation: "Capacity is a thermal limit, not a melting one.",
      },
      {
        id: "drop",
        type: "single-choice",
        prompt: "A 0.1 Ω trace carries 2 A. What is the drop?",
        options: [
          { id: "a", text: "0.2 V" },
          { id: "b", text: "0.05 V" },
          { id: "c", text: "2 V" },
        ],
        correctOptionId: "a",
        explanation: "V = I x R = 2 x 0.1.",
      },
    ],
  },
};
