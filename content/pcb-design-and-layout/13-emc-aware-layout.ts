import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const emcAwareLayout: LessonContent = {
  slug: "emc-aware-layout",
  title: "EMC-aware layout",
  summary: "Emissions, immunity and the layout habits that keep a board inside its limits.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "Explain why a fast clock edge radiates at harmonics.",
    "Name the layout changes that reduce emissions without a shield.",
  ],
  prerequisites: ["design-rules-and-dfm"],
  blocks: [
    { type: "heading", text: "An edge is a broadband source" },
    {
      type: "key-terms",
      terms: [
        { term: "EMC", meaning: "Electromagnetic compatibility: a device neither disturbs nor is disturbed beyond stated limits." },
        { term: "Emissions", meaning: "Energy a board radiates or conducts out of itself." },
        { term: "Immunity", meaning: "How well a board keeps working when interference arrives from outside." },
        { term: "Guard trace", meaning: "A grounded trace beside a sensitive one, used to intercept coupling." },
        { term: "Clock routing", meaning: "Keeping a clock short, on one layer and away from connectors and edges." },
        { term: "Ground stitching", meaning: "Vias joining ground pours across layers so the plane stays one conductor." },
      ],
    },
    {
      type: "paragraph",
      text: "A 25 MHz clock with a 1 ns edge has energy well past 300 MHz, because the edge, not the repetition rate, sets the bandwidth. That energy leaves through the loop formed by the signal and its return, so a short return path and a small loop are the first defences. Keep clocks away from board edges and connectors, keep the plane continuous under every fast trace, and stitch ground pours so the return has no gap to cross. A shield hides the symptom; the loop is the cause.",
    },
    {
      type: "reasoning",
      title: "Fix the loop, not the symptom",
      points: [
        { claim: "Bandwidth follows the edge.", explanation: "A slower edge radiates less, which is why series resistors appear on clock lines." },
        { claim: "Cables are antennas.", explanation: "A fast signal reaching a connector turns the cable into the radiator." },
      ],
    },
    {
      type: "worked-example",
      title: "Twenty-five megahertz, three hundred megahertz",
      problem:
        "A 25 MHz clock has a 1 ns rise time. Up to roughly what frequency does it radiate, and why is that higher than 25 MHz?",
      steps: [
        "The edge's bandwidth is about 0.35 divided by the rise time, so 0.35 / 1 ns = 350 MHz.",
        "The harmonics of the edge carry that energy even though the clock repeats 25 million times a second.",
      ],
      answer:
        "About 350 MHz. The repetition rate is not the problem; the edge is.",
    },
  ],
  resources: [ref.ipc2221, ref.saturnToolkit],
  assessment: {
    title: "Checkpoint: EMC",
    passingPercent: 67,
    questions: [
      {
        id: "edge",
        type: "single-choice",
        prompt: "What sets the bandwidth a digital signal radiates?",
        options: [
          { id: "a", text: "Its rise time" },
          { id: "b", text: "Its duty cycle" },
          { id: "c", text: "Its trace colour" },
        ],
        correctOptionId: "a",
        explanation: "Faster edges have more high-frequency content.",
      },
      {
        id: "loop",
        type: "single-choice",
        prompt: "What is the first defence against emissions?",
        options: [
          { id: "a", text: "A small loop between the signal and its return" },
          { id: "b", text: "A metal enclosure" },
          { id: "c", text: "A wider trace" },
        ],
        correctOptionId: "a",
        explanation: "The loop is the antenna; the shield only hides it.",
      },
    ],
  },
};
