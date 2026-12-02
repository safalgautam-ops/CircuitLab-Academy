import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const powerHeatAndThermalModels: LessonContent = {
  slug: "power-heat-and-thermal-models",
  title: "Power, heat and thermal models",
  summary: "Turning a simulated dissipation into a junction temperature, and knowing when the package, not the circuit, is the limit.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Convert power dissipation into a junction temperature with a thermal resistance.",
    "Explain why the datasheet limit is on the junction, not the air.",
  ],
  prerequisites: ["tolerance-corners-and-monte-carlo"],
  blocks: [
    { type: "heading", text: "The circuit is only half the thermal problem" },
    {
      type: "key-terms",
      terms: [
        { term: "Power dissipation", meaning: "The energy a part turns into heat each second, equal to the voltage across it times the current through it." },
        { term: "Thermal resistance", meaning: "How many degrees the part rises above its surroundings for each watt dissipated." },
        { term: "Junction temperature", meaning: "The temperature of the silicon inside the package, which is what the datasheet limits." },
        { term: "Thermal model", meaning: "A network of thermal resistances and capacitances that stands in for the package and board." },
        { term: "Self-heating", meaning: "The rise in a part's own temperature caused by its dissipation, which changes its behaviour." },
        { term: "Derating", meaning: "Reducing the permitted power as ambient temperature rises, so the junction stays inside its limit." },
      ],
    },
    {
      type: "paragraph",
      text: "A linear regulator dissipates the voltage it drops multiplied by the current through it, and that heat has to leave through the package and the board. The junction rises above ambient by the dissipation times the thermal resistance, usually quoted junction to ambient for a given copper area. A part rated for 1 W in free air may be rated for 2 W on a board with a copper pour, and for less inside a closed box. The simulated dissipation is the input; the package, the copper and the enclosure decide whether the part survives it.",
    },
    {
      type: "reasoning",
      title: "Follow the heat path",
      points: [
        { claim: "Ambient is not the junction.", explanation: "The silicon runs hotter than the air, and the datasheet limit applies to the silicon." },
        { claim: "Derating is part of the specification.", explanation: "The permitted dissipation falls as ambient rises, and a design at the limit at 25 °C fails at 60 °C." },
      ],
    },
    {
      type: "worked-example",
      title: "A regulator in a box",
      problem:
        "A 7805 regulator takes 12 V in, delivers 5 V at 0.2 A, and has a junction-to-ambient thermal resistance of 50 °C per watt on the board. The box reaches 40 °C inside. What is the junction temperature?",
      steps: [
        "Dissipation = (12 - 5) x 0.2 = 1.4 W.",
        "Rise = 1.4 x 50 = 70 °C, so the junction is 40 + 70 = 110 °C.",
      ],
      answer:
        "110 °C, inside a 125 °C limit but with only 15 °C of margin. A smaller drop, a switcher or more copper would restore a comfortable margin.",
    },
  ],
  resources: [ref.ngspice, ref.tiEmiDesign],
  assessment: {
    title: "Checkpoint: thermal models",
    passingPercent: 67,
    questions: [
      {
        id: "junction",
        type: "single-choice",
        prompt: "Which temperature does a datasheet limit?",
        options: [
          { id: "a", text: "The junction, inside the package" },
          { id: "b", text: "The ambient air" },
          { id: "c", text: "The board's average temperature" },
        ],
        correctOptionId: "a",
        explanation: "The silicon is what fails, and it runs hotter than the air around the package.",
      },
      {
        id: "linear",
        type: "single-choice",
        prompt: "A linear regulator drops 7 V at 0.2 A. What does it dissipate?",
        options: [
          { id: "a", text: "1.4 W" },
          { id: "b", text: "0.2 W" },
          { id: "c", text: "7 W" },
        ],
        correctOptionId: "a",
        explanation: "Power is the voltage across the part times the current through it.",
      },
    ],
  },
};
