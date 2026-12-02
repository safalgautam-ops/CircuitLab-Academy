import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const deviceModelsAndWhereTheyComeFrom: LessonContent = {
  slug: "device-models-and-where-they-come-from",
  title: "Device models and where they come from",
  summary: "Model cards, subcircuits and libraries: what a model claims, where its limits are, and why a swapped pin still runs.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Tell a model card from a subcircuit and say what each one describes.",
    "Explain why a wrong pin order produces a plausible wrong answer instead of an error.",
  ],
  prerequisites: ["the-spice-family-and-its-analyses"],
  blocks: [
    { type: "heading", text: "A model is a promise with a range" },
    {
      type: "key-terms",
      terms: [
        { term: "Model card", meaning: "The parameter list for one device type, such as a diode's saturation current and series resistance." },
        { term: "Subcircuit", meaning: "A reusable block of parts and connections that behaves as one component, called with its own pin order." },
        { term: "Library file", meaning: "A file of model cards and subcircuits that a netlist includes by name." },
        { term: "Pin order", meaning: "The sequence in which a subcircuit's pins are listed, which determines what each connection means." },
        { term: "Level", meaning: "The model version number that selects one set of equations, such as level 1 or level 8 for a MOSFET." },
        { term: "Ideal element", meaning: "A part with no parasitic behaviour at all, useful for learning and misleading for a real design." },
      ],
    },
    {
      type: "paragraph",
      text: "Every model is a compromise between accuracy and cost. A diode model card captures the exponential knee and the series resistance but not the package inductance. A transistor subcircuit adds capacitances and parasitic resistances around a core model. A level number selects which equations the simulator uses, and two levels of the same MOSFET can disagree by tens of per cent in a switching edge. The numbers in a card come from a datasheet, a measurement or a vendor's characterisation, and each source covers a stated range of current, voltage and temperature. Outside that range the model does not become wrong loudly; it returns a smooth answer that has nothing to do with the part.",
    },
    {
      type: "reasoning",
      title: "Why pin order deserves a second look",
      points: [
        {
          claim: "A subcircuit is expanded by position, not by name.",
          explanation: "The simulator connects the first node you list to the first pin in the definition, and so on, with no electrical check.",
        },
        {
          claim: "A swapped pair still describes a circuit.",
          explanation: "Collector and emitter swapped is a different but solvable circuit, so the run finishes and reports a plausible result.",
        },
      ],
    },
    {
      type: "worked-example",
      title: "The transistor that worked backwards",
      problem:
        "A subcircuit is defined with pins in the order collector, base, emitter. A netlist calls it with the emitter node first and the collector node last. The transient run finishes without a warning. What has been simulated, and what would you see?",
      steps: [
        "The emitter node is connected to the model's collector pin, and the collector node to its emitter pin, so the device is reversed.",
        "A reversed BJT still conducts, but with much lower gain and a different saturation voltage, so the output looks weak rather than broken.",
      ],
      answer:
        "A reversed transistor, not the intended one. The run is valid and the answer is wrong, which is why pin order is checked against the symbol before any result is believed.",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "Read the model's stated range before you trust a point outside it.",
        "Check pin order against the symbol, because the simulator will not.",
        "An ideal element is a teaching tool, not a stand-in for a real part.",
      ],
    },
  ],
  resources: [ref.ngspice, ref.sedraSmith],
  assessment: {
    title: "Checkpoint: device models",
    passingPercent: 67,
    questions: [
      {
        id: "pinorder",
        type: "single-choice",
        prompt: "Why does a subcircuit called with two pins swapped still simulate without an error?",
        options: [
          { id: "a", text: "The swapped connection still describes a solvable circuit, so nothing is inconsistent" },
          { id: "b", text: "The simulator detects the swap and corrects it silently" },
          { id: "c", text: "Subcircuits ignore pin order" },
        ],
        correctOptionId: "a",
        explanation: "Pin order is positional. A swapped pair produces a different circuit, not an invalid one.",
      },
      {
        id: "level",
        type: "single-choice",
        prompt: "What does a model level select?",
        options: [
          { id: "a", text: "Which set of equations the simulator uses for that device" },
          { id: "b", text: "The supply voltage of the circuit" },
          { id: "c", text: "The number of simulation runs" },
        ],
        correctOptionId: "a",
        explanation: "The level picks the equation set, and different levels of the same part can give different answers.",
      },
    ],
  },
};
