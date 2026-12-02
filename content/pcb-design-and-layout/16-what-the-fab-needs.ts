import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const whatTheFabNeeds: LessonContent = {
  slug: "what-the-fab-needs",
  title: "What the fab needs",
  summary: "Gerbers, drill files and drawings: the package that turns a layout into a board someone else can build.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "List the files a fabrication house needs.",
    "Explain what a fabrication drawing adds to the Gerbers.",
  ],
  prerequisites: ["testability"],
  blocks: [
    { type: "heading", text: "Files, not a project" },
    {
      type: "key-terms",
      terms: [
        { term: "Gerber", meaning: "The standard image format for one layer of copper, mask or silk." },
        { term: "Drill file", meaning: "The list of holes with their diameters and positions, in Excellon format." },
        { term: "Pick-and-place file", meaning: "The list of parts with their positions and rotations for the assembly machine." },
        { term: "Fabrication drawing", meaning: "A human-readable sheet stating stackup, finish, tolerances and board outline." },
        { term: "Assembly drawing", meaning: "A sheet showing which parts go where, used by the assembly house and by inspection." },
        { term: "Revision block", meaning: "The marked revision on every drawing and file set, so a build can be traced to a design." },
      ],
    },
    {
      type: "paragraph",
      text: "A fab does not open your project; it opens a set of files. One Gerber per layer, a drill file, and a drawing that states the stackup, the finish and the tolerance for the outline. Assembly adds a pick-and-place file and a bill of materials, and the rotations in the placement file are the classic source of a board that comes back with every diode backwards. The revision block ties the files to the drawing, so a reorder cannot silently pick up a different version.",
    },
    {
      type: "reasoning",
      title: "Machine files and human sheets",
      points: [
        { claim: "Gerbers describe geometry, not intent.", explanation: "Nothing in a Gerber says which layer is which or how thick it should be." },
        { claim: "The drawing carries the intent.", explanation: "Stackup, finish and tolerances live there, which is why a bare Gerber set is incomplete." },
      ],
    },
    {
      type: "worked-example",
      title: "Every diode backwards",
      problem:
        "A first run comes back with all twelve diodes reversed. The Gerbers are correct and the footprints match the datasheet. Where is the fault?",
      steps: [
        "The board copper matches the design, so fabrication is not the problem.",
        "The assembly machine placed each part at the rotation in the pick-and-place file, which disagreed with the footprint's zero orientation.",
      ],
      answer:
        "The placement file's rotations. Check them against the assembly drawing before the run, not after.",
    },
  ],
  resources: [ref.jlcCapabilities, ref.oshPark],
  assessment: {
    title: "Checkpoint: fab files",
    passingPercent: 67,
    questions: [
      {
        id: "drill",
        type: "single-choice",
        prompt: "What does the drill file contain?",
        options: [
          { id: "a", text: "Hole positions and diameters" },
          { id: "b", text: "Copper widths" },
          { id: "c", text: "Part rotations" },
        ],
        correctOptionId: "a",
        explanation: "It is the Excellon list the drill machine follows.",
      },
      {
        id: "drawing",
        type: "single-choice",
        prompt: "What does the fabrication drawing add to the Gerbers?",
        options: [
          { id: "a", text: "Stackup, finish, tolerances and the statement of intent" },
          { id: "b", text: "The netlist" },
          { id: "c", text: "The bill of materials" },
        ],
        correctOptionId: "a",
        explanation: "Gerbers carry geometry only.",
      },
    ],
  },
};
