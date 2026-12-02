import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const maskSilkAndFinish: LessonContent = {
  slug: "mask-silk-and-finish",
  title: "Mask, silk and finish",
  summary: "The non-copper layers that decide whether a board can be assembled, read and soldered.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "Explain mask expansion and why it has a limit.",
    "Say what a fiducial is for.",
  ],
  prerequisites: ["vias"],
  blocks: [
    { type: "heading", text: "Three layers nobody routes" },
    {
      type: "key-terms",
      terms: [
        { term: "Solder mask", meaning: "The lacquer that covers copper except at pads, stopping solder bridging." },
        { term: "Mask expansion", meaning: "How far the mask opening extends past the pad, usually 0.05 to 0.1 mm." },
        { term: "Silkscreen", meaning: "The printed legend naming parts and marking orientation and pin one." },
        { term: "Surface finish", meaning: "The coating on exposed copper, such as HASL or ENIG, that keeps it solderable." },
        { term: "Fiducial", meaning: "A copper dot with a clear area around it that a pick-and-place machine uses to align." },
        { term: "Solder dam", meaning: "A strip of mask between two pads that keeps molten solder from bridging them." },
      ],
    },
    {
      type: "paragraph",
      text: "Mask expansion exists because registration is not perfect, so the opening must be larger than the pad. Too little and mask creeps onto the pad and blocks solder; too much and the gap between fine-pitch pads disappears, taking the solder dam with it. Silkscreen must never sit on a pad, because ink on copper stops wetting. Fiducials belong to the assembly machine, not the circuit, and a board without them is placed by eye.",
    },
    {
      type: "reasoning",
      title: "Tolerances decide the numbers",
      points: [
        { claim: "Expansion trades wetting against bridging.", explanation: "The opening has to survive the fab's registration error without merging neighbours." },
        { claim: "Silk is documentation.", explanation: "It helps a person place and rework, and costs nothing electrically until it covers a pad." },
      ],
    },
    {
      type: "worked-example",
      title: "Two pads, one opening",
      problem:
        "Two 0.5 mm pitch pads each get 0.1 mm mask expansion. The gap between pads is 0.2 mm. What happens to the solder dam?",
      steps: [
        "Each opening grows 0.1 mm on every side, so the two openings meet in the middle.",
        "The remaining dam width is 0.2 - 2 x 0.1 = 0.",
      ],
      answer:
        "There is no dam left, so solder can bridge. Reduce the expansion or choose a footprint with more spacing.",
    },
  ],
  resources: [ref.ipc2221, ref.kicadDocs],
  assessment: {
    title: "Checkpoint: mask and silk",
    passingPercent: 67,
    questions: [
      {
        id: "expansion",
        type: "single-choice",
        prompt: "Why is mask expansion needed at all?",
        options: [
          { id: "a", text: "Fab registration is not perfect, so the opening must be larger than the pad" },
          { id: "b", text: "It makes the board cheaper" },
          { id: "c", text: "It improves impedance" },
        ],
        correctOptionId: "a",
        explanation: "Without margin, mask can encroach on the pad.",
      },
      {
        id: "fiducial",
        type: "single-choice",
        prompt: "What is a fiducial for?",
        options: [
          { id: "a", text: "Aligning the pick-and-place machine" },
          { id: "b", text: "Testing the board electrically" },
          { id: "c", text: "Marking pin one" },
        ],
        correctOptionId: "a",
        explanation: "It is an optical reference for assembly.",
      },
    ],
  },
};
