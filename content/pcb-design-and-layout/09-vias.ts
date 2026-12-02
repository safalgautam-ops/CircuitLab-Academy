import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const vias: LessonContent = {
  slug: "vias",
  title: "Vias",
  summary: "Blind, buried and through: what a layer change costs in drilling, inductance and board space.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Choose a via type for a given layer change.",
    "Use aspect ratio to check whether a fab can drill a hole.",
  ],
  prerequisites: ["power-distribution"],
  blocks: [
    { type: "heading", text: "Every layer change has a price" },
    {
      type: "key-terms",
      terms: [
        { term: "Via", meaning: "A plated hole connecting copper on two or more layers." },
        { term: "Blind via", meaning: "A via from an outer layer to an inner layer without crossing the whole board." },
        { term: "Buried via", meaning: "A via joining two inner layers, invisible from either face." },
        { term: "Aspect ratio", meaning: "Board thickness divided by drilled hole diameter, which limits how small a hole can be plated." },
        { term: "Drill size", meaning: "The finished hole diameter, chosen from the lead and the fab's smallest drill." },
        { term: "Via tenting", meaning: "Covering a via with solder mask to stop solder wicking down the barrel." },
      ],
    },
    {
      type: "paragraph",
      text: "A through via is the cheapest and the easiest to plate, but it passes through every layer and leaves a stub below the signal's exit layer. Blind and buried vias shorten that stub and free outer layers, at the cost of extra drilling and lamination steps. Aspect ratio decides what a fab can make: a 0.25 mm drill in a 1.6 mm board is about 6.4 to 1, comfortable for most, while the same drill in a 3.2 mm backplane is nearly 13 to 1 and needs asking about.",
    },
    {
      type: "reasoning",
      title: "Cheap, short or small",
      points: [
        { claim: "Through vias are the default.", explanation: "They are drilled in one pass and plated in one step, so they cost least." },
        { claim: "Stubs matter only when the edge is fast.", explanation: "A stub resonates at a frequency set by its length, which is why fast boards pay for blind vias." },
      ],
    },
    {
      type: "worked-example",
      title: "Asking about a small drill",
      problem:
        "A design uses a 0.25 mm drill in a 1.6 mm board. Is that inside a standard fab's capability, and what changes on a 3.2 mm board?",
      steps: [
        "1.6 / 0.25 = 6.4 to 1, which most fabs plate routinely.",
        "3.2 / 0.25 = 12.8 to 1, near or beyond a standard limit.",
      ],
      answer:
        "Fine on the thin board, questionable on the thick one. Use a larger drill or ask the fab before ordering.",
    },
  ],
  resources: [ref.jlcCapabilities, ref.ipc2221],
  assessment: {
    title: "Checkpoint: vias",
    passingPercent: 67,
    questions: [
      {
        id: "aspect",
        type: "single-choice",
        prompt: "What does aspect ratio limit?",
        options: [
          { id: "a", text: "How small a hole a fab can plate reliably" },
          { id: "b", text: "The number of layers on a board" },
          { id: "c", text: "The via's inductance" },
        ],
        correctOptionId: "a",
        explanation: "Plating has to reach the bottom of a deeper, narrower barrel.",
      },
      {
        id: "buried",
        type: "single-choice",
        prompt: "What is a buried via?",
        options: [
          { id: "a", text: "A via joining two inner layers, invisible from either face" },
          { id: "b", text: "A via from the top to the bottom layer" },
          { id: "c", text: "A via filled with solder" },
        ],
        correctOptionId: "a",
        explanation: "It is made by laminating the board in stages.",
      },
    ],
  },
};
