import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const controlledImpedance: LessonContent = {
  slug: "controlled-impedance",
  title: "Controlled impedance",
  summary: "Microstrip, stripline and the target: why impedance belongs to the cross-section and what a stub does.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain why impedance is set by geometry rather than length.",
    "Name the two common controlled-impedance geometries.",
  ],
  prerequisites: ["traces-and-current"],
  blocks: [
    { type: "heading", text: "The cross-section decides" },
    {
      type: "key-terms",
      terms: [
        { term: "Characteristic impedance", meaning: "The impedance a trace presents to a fast edge, set by geometry and dielectric." },
        { term: "Microstrip", meaning: "A trace on an outer layer with a plane below it." },
        { term: "Stripline", meaning: "A trace buried between two planes, shielded on both sides." },
        { term: "Impedance target", meaning: "The single value the stackup and widths are designed to meet, usually 50 Ω single-ended." },
        { term: "Propagation delay", meaning: "The time a signal takes to travel a length of trace, about 6 ns per metre in FR-4." },
        { term: "Dielectric constant", meaning: "The material property that slows signals and sets impedance, about 4.3 for FR-4." },
      ],
    },
    {
      type: "paragraph",
      text: "A fast edge sees a trace as a line with an impedance set by its width, its height above the plane and the dielectric constant. Length does not change that value: a 5 mm stub has the same impedance as a 500 mm run. The target comes from the interface, not from preference, so USB wants 90 Ω differential while a typical single-ended digital line is designed for 50 Ω. Stripline costs two vias and shields both sides; microstrip is cheaper and radiates more.",
    },
    {
      type: "reasoning",
      title: "Why a stub is not harmless",
      points: [
        { claim: "Impedance is local.", explanation: "Every segment has the same value, so a short stub reflects like a long line." },
        { claim: "The stub has its own resonance.", explanation: "A quarter-wave stub at the signal's frequency looks like a short and ruins the edge." },
      ],
    },
    {
      type: "worked-example",
      title: "Half a nanosecond",
      problem:
        "A clock travels 50 mm across FR-4. How much delay does the trace add, and does it matter for a 1 MHz clock and a 1 GHz clock?",
      steps: [
        "Delay = 0.05 m x 6 ns per metre = 0.3 ns.",
        "At 1 MHz the period is 1000 ns, so 0.3 ns is negligible; at 1 GHz the period is 1 ns and it is a third of a cycle.",
      ],
      answer:
        "0.3 ns. Harmless at 1 MHz and decisive at 1 GHz, which is why length matching appears only on fast interfaces.",
    },
  ],
  resources: [ref.ipc2221, ref.saturnToolkit],
  assessment: {
    title: "Checkpoint: controlled impedance",
    passingPercent: 67,
    questions: [
      {
        id: "length",
        type: "single-choice",
        prompt: "How does length affect a trace's characteristic impedance?",
        options: [
          { id: "a", text: "It does not; the cross-section sets it" },
          { id: "b", text: "It doubles with length" },
          { id: "c", text: "It halves every 100 mm" },
        ],
        correctOptionId: "a",
        explanation: "Impedance is a property of the cross-section and dielectric.",
      },
      {
        id: "stripline",
        type: "single-choice",
        prompt: "What does stripline cost compared with microstrip?",
        options: [
          { id: "a", text: "A via at each end, in exchange for shielding on both sides" },
          { id: "b", text: "Nothing" },
          { id: "c", text: "A wider trace" },
        ],
        correctOptionId: "a",
        explanation: "Buried routing needs layer changes at both ends.",
      },
    ],
  },
};
