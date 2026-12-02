import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const assembly: LessonContent = {
  slug: "assembly",
  title: "Assembly",
  summary: "Paste, reflow and the first article: what happens between a bare board and a working one.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "Describe the reflow profile's stages.",
    "Explain why a first article is inspected before a full run.",
  ],
  prerequisites: ["what-the-fab-needs"],
  blocks: [
    { type: "heading", text: "The process has its own rules" },
    {
      type: "key-terms",
      terms: [
        { term: "Solder paste", meaning: "A mixture of solder powder and flux, printed onto pads before placement." },
        { term: "Reflow profile", meaning: "The time and temperature curve the board follows through the oven." },
        { term: "Self-alignment", meaning: "Surface tension pulling a part into place while its solder is molten." },
        { term: "First article", meaning: "The first assembled board, inspected fully before the rest of the run." },
        { term: "Rework", meaning: "Removing and replacing a part after assembly, usually with hot air and flux." },
        { term: "Wicking", meaning: "Solder flowing up a lead or into a via instead of forming the joint." },
      ],
    },
    {
      type: "paragraph",
      text: "Paste is printed through a stencil, parts are placed, and the board passes through a profile with a preheat, a soak, a short time above liquidus and a controlled cool. Lead-free paste needs about 245 °C at the joint and 30 to 60 seconds above liquidus, which is why the profile is measured on the board rather than trusted from the oven's display. Self-alignment forgives small placement errors while the solder is molten, but it cannot fix a part placed a whole pad out. A first article catches the systematic faults before they are repeated across a panel.",
    },
    {
      type: "reasoning",
      title: "Profile and placement",
      points: [
        { claim: "The profile is per board, not per oven.", explanation: "Thermal mass differs, so a heavy connector changes what the nearby paste sees." },
        { claim: "Self-alignment has limits.", explanation: "It corrects small offsets and rotations, not a wrong footprint or a reversed part." },
      ],
    },
    {
      type: "worked-example",
      title: "Thirty seconds above liquidus",
      problem:
        "A profile reaches 245 °C but stays above liquidus for only 10 seconds. Joints look dull and some are weak. What is wrong?",
      steps: [
        "The peak is adequate, but time above liquidus is where the alloy wets and intermetallics form.",
        "Ten seconds is far below the usual 30 to 60, so wetting is incomplete.",
      ],
      answer:
        "The profile is too fast through the reflow zone. Slow the belt or raise the soak so the board spends enough time molten.",
    },
  ],
  resources: [ref.jlcCapabilities, ref.ipc2221],
  assessment: {
    title: "Checkpoint: assembly",
    passingPercent: 67,
    questions: [
      {
        id: "liquidus",
        type: "single-choice",
        prompt: "Why does time above liquidus matter?",
        options: [
          { id: "a", text: "Wetting and joint formation happen while the alloy is molten" },
          { id: "b", text: "It cools the board" },
          { id: "c", text: "It prints the paste" },
        ],
        correctOptionId: "a",
        explanation: "Too short a molten time gives incomplete, weak joints.",
      },
      {
        id: "article",
        type: "single-choice",
        prompt: "Why inspect a first article?",
        options: [
          { id: "a", text: "To catch systematic faults before the whole run repeats them" },
          { id: "b", text: "Because the fab requires payment" },
          { id: "c", text: "To warm up the oven" },
        ],
        correctOptionId: "a",
        explanation: "A full inspection of one board is cheaper than scrapping a batch.",
      },
    ],
  },
};
