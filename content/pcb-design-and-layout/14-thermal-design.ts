import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const thermalDesign: LessonContent = {
  slug: "thermal-design",
  title: "Thermal design",
  summary: "Copper as a heatsink: pours, thermal vias and the reliefs that make soldering possible.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "Explain how copper area lowers a part's temperature.",
    "Say why a thermal relief exists.",
  ],
  prerequisites: ["emc-aware-layout"],
  blocks: [
    { type: "heading", text: "Heat leaves through copper" },
    {
      type: "key-terms",
      terms: [
        { term: "Copper pour", meaning: "A large area of copper connected to a net, used for shielding, current and heat spreading." },
        { term: "Thermal relief", meaning: "Spokes connecting a pad to a pour, which slow heat loss so the pad can be soldered." },
        { term: "Thermal via", meaning: "A via under a hot part that carries heat to inner and bottom copper." },
        { term: "Hot spot", meaning: "A small area running much hotter than its surroundings because heat cannot spread away." },
        { term: "Thermal cycling", meaning: "Repeated heating and cooling that fatigues solder joints over a product's life." },
        { term: "Heatsink pad", meaning: "An exposed copper area, often on the bottom layer, where an external heatsink contacts the board." },
      ],
    },
    {
      type: "paragraph",
      text: "A regulator in a small package has almost no surface of its own, so the board is the heatsink. Copper area on the same layer spreads heat sideways; thermal vias move it to inner and bottom layers, where more copper can radiate. A single 0.3 mm via is a poor conductor, so arrays are used. Thermal reliefs look like a mistake, because they add resistance between the pad and the pour, but they are what lets a soldering iron or a reflow oven heat the pad without the whole plane pulling heat away.",
    },
    {
      type: "reasoning",
      title: "Two jobs, opposite needs",
      points: [
        { claim: "Heat spreading wants connection.", explanation: "More copper and more vias lower the part's temperature." },
        { claim: "Soldering wants isolation.", explanation: "A relief limits heat loss during the joint, which is why it is a few spokes and not a solid ring." },
      ],
    },
    {
      type: "worked-example",
      title: "Three by three",
      problem:
        "A part's junction runs 20 °C above the board with a single thermal via. What does a 3 by 3 array do, and what limits the gain?",
      steps: [
        "Nine vias in parallel cut the path's thermal resistance to about one ninth.",
        "The gain is limited by the spreading resistance in the copper around them and by the air on the far side.",
      ],
      answer:
        "The junction drops by more than half, with diminishing returns once the surrounding copper, not the vias, is the bottleneck.",
    },
  ],
  resources: [ref.ipc2221, ref.saturnToolkit],
  assessment: {
    title: "Checkpoint: thermal design",
    passingPercent: 67,
    questions: [
      {
        id: "relief",
        type: "single-choice",
        prompt: "Why use a thermal relief on a pad connected to a pour?",
        options: [
          { id: "a", text: "It limits heat loss so the joint can be soldered" },
          { id: "b", text: "It improves the pour's impedance" },
          { id: "c", text: "It saves copper" },
        ],
        correctOptionId: "a",
        explanation: "A solid connection wicks heat away from the joint during soldering.",
      },
      {
        id: "vias",
        type: "single-choice",
        prompt: "Why use an array of thermal vias rather than one?",
        options: [
          { id: "a", text: "Vias in parallel lower the thermal resistance" },
          { id: "b", text: "One via cannot be plated" },
          { id: "c", text: "They carry the signal" },
        ],
        correctOptionId: "a",
        explanation: "Each via is a poor conductor; many in parallel are not.",
      },
    ],
  },
};
