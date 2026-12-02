import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const reviewBeforeYouOrder: LessonContent = {
  slug: "review-before-you-order",
  title: "Review before you order",
  summary: "The last pass: mechanical fit, a second pair of eyes and the cost of one more prototype.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "Run a review that catches what DRC cannot.",
    "Weigh a prototype run against the cost of a second revision.",
  ],
  prerequisites: ["assembly"],
  blocks: [
    { type: "heading", text: "DRC checks the rules, not the design" },
    {
      type: "key-terms",
      terms: [
        { term: "Design review", meaning: "A structured read of the layout by someone other than its author, against a checklist." },
        { term: "Checklist", meaning: "The list of things to confirm, from connector orientation to mounting hole size." },
        { term: "Mechanical fit", meaning: "Whether the board, its connectors and its enclosure occupy the space they must." },
        { term: "Panel cost", meaning: "What a fabrication run costs, which changes with board size and panel utilisation." },
        { term: "Prototype run", meaning: "A small first order used to prove the design before volume." },
        { term: "Design freeze", meaning: "The point after which changes need a new revision rather than an edit." },
      ],
    },
    {
      type: "paragraph",
      text: "DRC proves the board obeys the rules you gave it, and nothing about whether those rules or the placement are right. A review by someone who did not draw it catches the connector that faces into the enclosure, the mounting hole 5 mm from where the standoff sits, and the test point under a tall capacitor. Check the mechanical fit against the actual enclosure model, print the board at 1:1 if there is any doubt, and compare the schematic's intent with the copper one more time. The prototype run is cheap next to a second revision, so ordering a small batch and fixing what it reveals is usually the better trade.",
    },
    {
      type: "reasoning",
      title: "What a second reader sees",
      points: [
        { claim: "Authors read intention, not the file.", explanation: "You see the circuit you meant; a reviewer sees what is drawn." },
        { claim: "Mechanical errors pass every electrical check.", explanation: "A hole in the wrong place is legal copper and an unbuildable product." },
      ],
    },
    {
      type: "worked-example",
      title: "The standoff five millimetres away",
      problem:
        "A board passes DRC, every net is connected and the prototype works on the bench, but it will not fit the enclosure: the mounting hole is 5 mm from the standoff. What review step was skipped?",
      steps: [
        "Electrical checks cannot see a mechanical conflict.",
        "A fit check against the enclosure model, or a 1:1 print, would have shown the offset before ordering.",
      ],
      answer:
        "The mechanical fit review. It is the one check that no design rule can automate.",
    },
  ],
  resources: [ref.oshPark, ref.kicadDocs],
  assessment: {
    title: "Checkpoint: review",
    passingPercent: 67,
    questions: [
      {
        id: "drc",
        type: "single-choice",
        prompt: "What can DRC not check?",
        options: [
          { id: "a", text: "Whether the design fits its enclosure" },
          { id: "b", text: "Trace clearance" },
          { id: "c", text: "Unconnected nets" },
        ],
        correctOptionId: "a",
        explanation: "Mechanical fit is outside the rule set.",
      },
      {
        id: "freeze",
        type: "single-choice",
        prompt: "What does a design freeze mark?",
        options: [
          { id: "a", text: "The point where changes need a new revision" },
          { id: "b", text: "The moment fabrication starts" },
          { id: "c", text: "The end of assembly" },
        ],
        correctOptionId: "a",
        explanation: "After the freeze, edits are tracked as a new revision.",
      },
    ],
  },
};
