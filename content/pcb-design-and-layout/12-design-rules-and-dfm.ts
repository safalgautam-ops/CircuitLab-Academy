import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const designRulesAndDfm: LessonContent = {
  slug: "design-rules-and-dfm",
  title: "Design rules and DFM",
  summary: "Clearance, creepage and the checks a fab runs that your tool does not.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "Tell clearance from creepage.",
    "Recognise an acid trap and why the fab cares.",
  ],
  prerequisites: ["packages-that-fight-back"],
  blocks: [
    { type: "heading", text: "Rules are the fab's language" },
    {
      type: "key-terms",
      terms: [
        { term: "DRC", meaning: "Design rule check, the tool's automatic test of spacing, width and connectivity." },
        { term: "Clearance", meaning: "The minimum gap between two copper features at the same potential class." },
        { term: "Creepage", meaning: "The shortest path along the board surface between two conductors at different voltages." },
        { term: "Acid trap", meaning: "A sharp copper angle that traps etchant or plating solution during fabrication." },
        { term: "Panelisation", meaning: "Arranging several boards on one panel with breakaway rails for the fab and assembly line." },
        { term: "Sliver", meaning: "A narrow strip of copper or mask too thin to survive etching or printing." },
      ],
    },
    {
      type: "paragraph",
      text: "Clearance is a straight-line gap through air or laminate; creepage is the distance along the surface, which is longer and matters more when the surface can get dirty or damp. A 0.15 mm clearance is fine between two 3.3 V signals and wrong between mains and a user-accessible part. Acid traps and slivers are manufacturing defects waiting to happen: the etchant cannot rinse out of a sharp inner corner, and a thin copper strip lifts or breaks. Panelisation is where cost is decided, because the fab charges for the panel, not the board.",
    },
    {
      type: "reasoning",
      title: "Electrical rules versus process rules",
      points: [
        { claim: "Clearance protects against breakdown.", explanation: "The gap has to hold off the voltage difference, including transients." },
        { claim: "Process rules protect the yield.", explanation: "Traps and slivers produce boards that fail inspection or fail later." },
      ],
    },
    {
      type: "worked-example",
      title: "Six millimetres along the surface",
      problem:
        "A mains trace and a metal enclosure sit 3 mm apart through the air but the board surface path between them is 6 mm. Which number is creepage, and which one does the standard care about?",
      steps: [
        "3 mm is the clearance through air; 6 mm is the path along the surface.",
        "For separation between a hazardous voltage and an accessible part, the standard specifies creepage and clearance separately.",
      ],
      answer:
        "Creepage is 6 mm. Both have to meet their own limits, which is why a slot in the board is sometimes used to lengthen the surface path.",
    },
  ],
  resources: [ref.ipc2221, ref.jlcCapabilities],
  assessment: {
    title: "Checkpoint: rules and DFM",
    passingPercent: 67,
    questions: [
      {
        id: "creepage",
        type: "single-choice",
        prompt: "What is creepage?",
        options: [
          { id: "a", text: "The shortest path along the board surface between two conductors" },
          { id: "b", text: "The straight-line gap through air" },
          { id: "c", text: "The copper thickness" },
        ],
        correctOptionId: "a",
        explanation: "It follows the surface, so contamination matters.",
      },
      {
        id: "trap",
        type: "single-choice",
        prompt: "Why does a fab dislike an acid trap?",
        options: [
          { id: "a", text: "Etchant or plating solution stays in the sharp corner" },
          { id: "b", text: "It adds capacitance" },
          { id: "c", text: "It breaks the netlist" },
        ],
        correctOptionId: "a",
        explanation: "Trapped chemistry keeps attacking the copper after the process step.",
      },
    ],
  },
};
