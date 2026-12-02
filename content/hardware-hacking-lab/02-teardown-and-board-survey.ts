import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const teardownAndBoardSurvey: LessonContent = {
  slug: "teardown-and-board-survey",
  title: "Teardown and board survey",
  summary: "Opening a device without breaking the evidence, and mapping what is on the board before touching anything.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Record a device and its board so the state can be reproduced.",
    "Identify the revision, the shield cans and the accessible test points.",
  ],
  prerequisites: ["pcb-layers-traces-and-vias"],
  blocks: [
    { type: "heading", text: "Photograph before you probe" },
    {
      type: "key-terms",
      terms: [
        { term: "Teardown", meaning: "Opening a device to reach its board, ideally without damaging clips, seals or labels." },
        { term: "Shield can", meaning: "A metal cover soldered over a radio or processor, which hides the parts beneath it." },
        { term: "Test point", meaning: "A labelled pad or via left accessible for a probe." },
        { term: "Silkscreen", meaning: "The printed legend that names parts, pins and the board revision." },
        { term: "Board revision", meaning: "The lettered version of the bare board, which can change parts, protections and test points." },
        { term: "Bill of materials", meaning: "The list of parts, values and designators that the board was built from." },
      ],
    },
    {
      type: "paragraph",
      text: "A teardown is an evidence exercise before it is an attack. Photograph the case, the screws, the cable routing and both faces of the board at a known scale, then note the board revision and every part number you can read. The revision matters because the same product can ship with a different board that adds a test pad or removes a protection. Anything you desolder, including a shield can, changes the device, so record it and keep the removed parts with the unit.",
    },
    {
      type: "reasoning",
      title: "What the survey is for",
      points: [
        { claim: "It narrows the next step.", explanation: "The radio, the flash chip and the debug header are found by looking, not by guessing." },
        { claim: "It preserves the starting state.", explanation: "A photograph and a revision note let someone else repeat the test on the same hardware." },
      ],
    },
    {
      type: "worked-example",
      title: "The pad that was not there",
      problem:
        "A write-up describes an unpopulated SWD header on a board marked rev A. Your unit is marked rev B and the pads are gone. What do you record, and what does it mean for the finding?",
      steps: [
        "Record the revision and the missing pads, with a photograph of the area.",
        "The finding applies to rev A; rev B has changed the debug access, so the same test cannot be repeated there.",
      ],
      answer:
        "The finding is revision-specific. Either obtain a rev A unit or report the change as the vendor's mitigation.",
    },
  ],
  resources: [ref.kicadDocs, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: teardown and survey",
    passingPercent: 67,
    questions: [
      {
        id: "revision",
        type: "single-choice",
        prompt: "Why does the board revision matter to a finding?",
        options: [
          { id: "a", text: "A revision can add or remove protections, parts and test points" },
          { id: "b", text: "Only the newest revision can be tested" },
          { id: "c", text: "The revision sets the supply voltage" },
        ],
        correctOptionId: "a",
        explanation: "The result belongs to the board it was measured on.",
      },
      {
        id: "photo",
        type: "single-choice",
        prompt: "Why photograph the board before desoldering a shield can?",
        options: [
          { id: "a", text: "It preserves the starting state and the parts you are about to change" },
          { id: "b", text: "The camera checks for voltage" },
          { id: "c", text: "It is required to power the board" },
        ],
        correctOptionId: "a",
        explanation: "The photograph is evidence of what the device looked like before the work.",
      },
    ],
  },
};
