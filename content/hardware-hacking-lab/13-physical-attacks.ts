import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const physicalAttacks: LessonContent = {
  slug: "physical-attacks",
  title: "Physical attacks",
  summary: "Opening the package, seeing the die and reaching a node: the last resort, and what it costs.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Order the physical techniques from least to most destructive.",
    "Explain what decapsulation makes possible.",
  ],
  prerequisites: ["jtag-swd-and-readout-protection"],
  blocks: [
    { type: "heading", text: "When the pins are not enough" },
    {
      type: "key-terms",
      terms: [
        { term: "Decapsulation", meaning: "Removing the package material to expose the silicon die." },
        { term: "Die shot", meaning: "A high-magnification image of the die, used to map its blocks and read its markings." },
        { term: "Microprobing", meaning: "Touching a fine probe to a specific node on the die to observe or drive it." },
        { term: "Focused ion beam", meaning: "A tool that cuts or deposits material at micron scale to reach or modify a connection." },
        { term: "Optical fault injection", meaning: "Shining a laser at a small area of the die to disturb one transistor." },
        { term: "Countermeasure", meaning: "A design feature that makes a physical attack harder, such as a shield, a mesh or a detector." },
      ],
    },
    {
      type: "paragraph",
      text: "Physical work is the most expensive path and the one most likely to destroy the sample, so it comes after the electrical routes have been tried. Decapsulation is the step that makes the die reachable: microprobing needs a node it can see, and a laser needs a spot to aim at. Each step costs equipment and time, and each one is defeated differently by a shield, a mesh or an active detector. A finding from this level is usually about a countermeasure that was absent, not about a technique that was clever.",
    },
    {
      type: "reasoning",
      title: "Destructive means last",
      points: [
        { claim: "Each step narrows the sample count.", explanation: "A decapped part cannot be returned to service, so buy spares before starting." },
        { claim: "Countermeasures change the cost, not the principle.", explanation: "A mesh does not stop probing; it makes reaching the node take longer and risk detection." },
      ],
    },
    {
      type: "worked-example",
      title: "The order of work",
      problem:
        "A board has read-out protection and no console. You have one unit. Which comes first, decapsulation or a glitch attempt, and why?",
      steps: [
        "Decapsulation destroys the unit's package, so it cannot be used for electrical tests afterwards.",
        "A glitch attempt is non-destructive and can be repeated, so it goes first.",
      ],
      answer:
        "Glitch first. Keep the destructive step for a spare unit and for the question that only the die can answer.",
    },
  ],
  resources: [ref.hardwareHackingBook, ref.chipwhisperer],
  assessment: {
    title: "Checkpoint: physical attacks",
    passingPercent: 67,
    questions: [
      {
        id: "order",
        type: "single-choice",
        prompt: "Why is decapsulation done after electrical techniques?",
        options: [
          { id: "a", text: "It destroys the package and ends other tests on that unit" },
          { id: "b", text: "It is illegal" },
          { id: "c", text: "It requires a signature" },
        ],
        correctOptionId: "a",
        explanation: "The destructive step goes last, on a unit you can spare.",
      },
      {
        id: "purpose",
        type: "single-choice",
        prompt: "What does decapsulation make possible?",
        options: [
          { id: "a", text: "Reaching the die for imaging and probing" },
          { id: "b", text: "Bypassing read-out protection remotely" },
          { id: "c", text: "Reading the flash over SWD" },
        ],
        correctOptionId: "a",
        explanation: "It removes the package that stands between the tools and the silicon.",
      },
    ],
  },
};
