import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const packagesThatFightBack: LessonContent = {
  slug: "packages-that-fight-back",
  title: "Packages that fight back",
  summary: "Thermal pads, paste apertures and tombstoning: the assembly problems a footprint can cause.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "Explain why a thermal pad needs vias and a controlled paste area.",
    "Name the cause of tombstoning.",
  ],
  prerequisites: ["mask-silk-and-finish"],
  blocks: [
    { type: "heading", text: "The part decides the footprint" },
    {
      type: "key-terms",
      terms: [
        { term: "Thermal pad", meaning: "The large exposed metal area under a package that carries heat into the board." },
        { term: "Paste aperture", meaning: "The opening in the stencil that decides how much solder paste lands on a pad." },
        { term: "Stencil", meaning: "A thin metal sheet with laser-cut openings, used to print paste onto pads." },
        { term: "Tombstoning", meaning: "A two-terminal part standing on one end because one joint melted before the other." },
        { term: "Pin-one marker", meaning: "The silkscreen or package feature that shows which pin is first." },
        { term: "Escape routing", meaning: "Getting a fine-pitch package's pins out to vias and wider traces." },
      ],
    },
    {
      type: "paragraph",
      text: "A thermal pad cannot be covered with one solid paste opening, because the part floats on the paste and never seats. The usual answer is a grid of small apertures that together cover about 60 per cent of the pad, plus a via array into the ground plane. Tombstoning comes from unequal heating: one pad reaches reflow first and surface tension lifts the part. Balanced copper and matching paste areas on both ends are the cure, and a component rotated so its ends cool differently is asking for it.",
    },
    {
      type: "reasoning",
      title: "Paste volume is a design parameter",
      points: [
        { claim: "Too much paste lifts the part.", explanation: "A large pad holds a mound that the package cannot press down through." },
        { claim: "Unequal joints tilt it.", explanation: "The end that melts first pulls the body upright." },
      ],
    },
    {
      type: "worked-example",
      title: "The part that floated",
      problem:
        "A QFN with a 5 mm thermal pad is assembled with one solid paste opening. Most units sit 0.1 mm high and some pins do not connect. What is the fix?",
      steps: [
        "The solid opening deposits far more paste than the gap under the part can take.",
        "Split the opening into a grid covering about 60 per cent, and add vias for heat.",
      ],
      answer:
        "Window the paste and keep the total near 60 per cent, so the part settles onto its pins.",
    },
  ],
  resources: [ref.ipc2221, ref.jlcCapabilities],
  assessment: {
    title: "Checkpoint: awkward packages",
    passingPercent: 67,
    questions: [
      {
        id: "paste",
        type: "single-choice",
        prompt: "Why is a thermal pad's paste split into a grid?",
        options: [
          { id: "a", text: "A solid opening holds too much paste and the part floats" },
          { id: "b", text: "It makes the stencil cheaper" },
          { id: "c", text: "It improves the pad's impedance" },
        ],
        correctOptionId: "a",
        explanation: "Controlled paste volume lets the package seat.",
      },
      {
        id: "tomb",
        type: "single-choice",
        prompt: "What causes tombstoning?",
        options: [
          { id: "a", text: "Unequal heating so one joint melts first" },
          { id: "b", text: "Too many vias" },
          { id: "c", text: "A missing fiducial" },
        ],
        correctOptionId: "a",
        explanation: "Surface tension on the first molten joint lifts the part.",
      },
    ],
  },
};
