import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const theStackup: LessonContent = {
  slug: "the-stackup",
  title: "The stackup",
  summary: "Layers, copper weight and dielectric thickness: the decisions that set impedance before any trace is drawn.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Read a stackup and say what each layer is for.",
    "Explain why dielectric thickness and trace width set impedance.",
  ],
  prerequisites: ["from-circuit-to-board"],
  blocks: [
    { type: "heading", text: "Choose the board before the routing" },
    {
      type: "key-terms",
      terms: [
        { term: "Layer stackup", meaning: "The ordered copper and insulating layers, each with a thickness, that make the board." },
        { term: "Two-layer board", meaning: "Copper on the top and bottom faces only, the cheapest construction." },
        { term: "Four-layer board", meaning: "Two outer signal layers with inner ground and power planes between them." },
        { term: "Copper weight", meaning: "Copper thickness in ounces per square foot, where 1 oz is about 35 µm." },
        { term: "Dielectric thickness", meaning: "The distance between two copper layers, which sets the impedance of a trace above." },
        { term: "Board thickness", meaning: "The finished laminate thickness, usually 1.6 mm, which fixes connector height and drilling." },
      ],
    },
    {
      type: "paragraph",
      text: "A stackup is chosen for electrical reasons first and mechanical ones second. A four-layer board puts a ground plane 0.2 mm under every signal trace, which gives a short return path and a predictable impedance. A two-layer board can work at low speed, but its return path has to share the bottom face with routing. Copper weight sets current capacity, and dielectric thickness sets impedance for a given width, so the stackup has to be settled before the first trace is drawn rather than adjusted afterwards.",
    },
    {
      type: "reasoning",
      title: "Three numbers, three consequences",
      points: [
        { claim: "Thickness sets the drill ratio.", explanation: "A 1.6 mm board with a 0.3 mm hole is about 5.3 to 1, well inside a standard fab's limit." },
        { claim: "Dielectric sets impedance.", explanation: "Reducing the gap to the plane lowers the impedance of the same trace." },
      ],
    },
    {
      type: "worked-example",
      title: "Impedance without touching the trace",
      problem:
        "A 0.25 mm trace over 0.36 mm of dielectric measures about 78 Ω. The target is 50 Ω and the trace width is fixed by the connector. What do you change, and by how much?",
      steps: [
        "Impedance falls as the dielectric gets thinner, so change the stackup rather than the trace.",
        "Reducing the dielectric from 0.36 mm to about 0.15 mm brings the same trace to about 50 Ω.",
      ],
      answer:
        "Thin the dielectric. It changes every trace on that layer at once, which is why the stackup is a whole-board decision.",
    },
  ],
  resources: [ref.ipc2221, ref.jlcCapabilities],
  assessment: {
    title: "Checkpoint: the stackup",
    passingPercent: 67,
    questions: [
      {
        id: "dielectric",
        type: "single-choice",
        prompt: "What does dielectric thickness control for a trace above it?",
        options: [
          { id: "a", text: "Its impedance, along with the trace width" },
          { id: "b", text: "Its current capacity" },
          { id: "c", text: "Its silkscreen label" },
        ],
        correctOptionId: "a",
        explanation: "The gap to the reference plane is half of the impedance calculation.",
      },
      {
        id: "four",
        type: "single-choice",
        prompt: "What does a four-layer board usually buy?",
        options: [
          { id: "a", text: "Inner ground and power planes close to every signal" },
          { id: "b", text: "Cheaper fabrication" },
          { id: "c", text: "Thicker copper on the outer layers" },
        ],
        correctOptionId: "a",
        explanation: "The planes give short return paths and controlled impedance.",
      },
    ],
  },
};
