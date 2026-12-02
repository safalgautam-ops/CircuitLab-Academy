import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const placement: LessonContent = {
  slug: "placement",
  title: "Placement",
  summary: "Courtyards, keep-outs and the order of decisions that makes routing fall into place.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Tell a courtyard from a keep-out.",
    "Decide what to move when pads fit but parts collide.",
  ],
  prerequisites: ["high-speed-routing"],
  blocks: [
    { type: "heading", text: "Placement is the design decision" },
    {
      type: "key-terms",
      terms: [
        { term: "Placement", meaning: "Deciding where each part sits before routing, which fixes most electrical and thermal behaviour." },
        { term: "Courtyard", meaning: "The area reserved around a part for its body and the space to place or rework it." },
        { term: "Keep-out", meaning: "A board-level region where copper, vias or parts are forbidden, such as under an antenna." },
        { term: "Fan-out", meaning: "The short escape routes that take a fine-pitch part's pins out to wider traces and vias." },
        { term: "Connector edge", meaning: "The board edge where connectors sit, decided first because it fixes the outline." },
        { term: "Orientation", meaning: "The direction each part faces, which affects heat spreading and loop length." },
      ],
    },
    {
      type: "paragraph",
      text: "Two parts can pass every pad check and still not fit, because a courtyard is larger than the pads. Place the connectors and the switching supply first, then the parts that must be close to them, then everything else. A keep-out is a different thing: it belongs to the board, not to a part, and it exists because an antenna or a mounting hole needs the space empty. When pads fit but courtyards collide, move the parts; the pad geometry comes from the land pattern and should not be edited to win space.",
    },
    {
      type: "reasoning",
      title: "Order of decisions",
      points: [
        { claim: "Edges and connectors come first.", explanation: "They fix the outline and the direction every cable leaves in." },
        { claim: "Proximity follows function.", explanation: "A regulator's input capacitor belongs at its pin, not across the board." },
      ],
    },
    {
      type: "worked-example",
      title: "The parts that would not fit",
      problem:
        "Two 0603 resistors sit with 0.4 mm between pads, inside every clearance rule, but their courtyards overlap by 0.3 mm. Is the board legal, and what do you change?",
      steps: [
        "DRC passes because pad clearance is met.",
        "The physical bodies and the space to place them do not fit, so assembly or rework will fail.",
      ],
      answer:
        "Legal but not buildable. Move the parts apart and leave the footprints alone.",
    },
  ],
  resources: [ref.kicadDocs, ref.ipc2221],
  assessment: {
    title: "Checkpoint: placement",
    passingPercent: 67,
    questions: [
      {
        id: "courtyard",
        type: "single-choice",
        prompt: "What does a courtyard reserve?",
        options: [
          { id: "a", text: "Space for the part's body and for placing or reworking it" },
          { id: "b", text: "A region where copper is forbidden anywhere on the board" },
          { id: "c", text: "The solder paste area" },
        ],
        correctOptionId: "a",
        explanation: "A courtyard belongs to the part; a keep-out belongs to the board.",
      },
      {
        id: "keepout",
        type: "single-choice",
        prompt: "Which is a board-level keep-out?",
        options: [
          { id: "a", text: "The clear area under a chip antenna" },
          { id: "b", text: "The space around a resistor body" },
          { id: "c", text: "The mask opening over a pad" },
        ],
        correctOptionId: "a",
        explanation: "The antenna's clear area is a property of the board, not of a component.",
      },
    ],
  },
};
