import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const whenTheModelMisleadsYou: LessonContent = {
  slug: "when-the-model-misleads-you",
  title: "When the model misleads you",
  summary: "Parasitics, validity ranges and ideal wires: the places a simulation is confidently wrong.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Name the three assumptions that most often make a simulation optimistic.",
    "Decide when a parasitic is worth adding to a netlist.",
  ],
  prerequisites: ["simulating-firmware-and-microcontrollers"],
  blocks: [
    { type: "heading", text: "Confidently wrong" },
    {
      type: "key-terms",
      terms: [
        { term: "Parasitic", meaning: "An unintended resistance, inductance or capacitance that every real connection has." },
        { term: "Validity range", meaning: "The currents, voltages and temperatures over which a model's numbers were fitted." },
        { term: "Floating node", meaning: "A node with no DC path, whose voltage the equations cannot determine." },
        { term: "Convergence aid", meaning: "A solver option that helps a run finish without fixing the circuit description." },
        { term: "Ideal wire", meaning: "A connection with zero resistance and zero inductance, which no copper track is." },
        { term: "Stiff circuit", meaning: "A circuit with time constants that differ by orders of magnitude, which is slow and fragile to solve." },
      ],
    },
    {
      type: "paragraph",
      text: "The schematic's wires are ideal, so every node they join is one node with one voltage. A real board has milliohms in every track, nanohenries in every via, and picofarads between neighbouring traces. At low current and slow edges those numbers do nothing, which is why the ideal schematic usually works. At 5 A through a connector or a 1 ns edge across a ground clip they decide the result. The skill is not adding every parasitic, it is knowing which two or three matter for the question and adding those.",
    },
    {
      type: "reasoning",
      title: "Where the optimism enters",
      points: [
        { claim: "A model outside its range is fiction.", explanation: "A diode card fitted from 1 mA to 100 mA says nothing useful about a 5 A surge, but it still returns a number." },
        { claim: "Ideal wiring hides the drop that matters.", explanation: "0.1 Ω and 1 A is 100 mV, which is most of a 3 per cent budget on a 3.3 V rail." },
      ],
    },
    {
      type: "worked-example",
      title: "The hundred millivolts that vanished",
      problem:
        "A simulation shows a 3.3 V regulator holding 3.30 V at a load 200 mm away. On the board the load sees 3.20 V. The load draws 1 A. What did the netlist leave out?",
      steps: [
        "The missing 100 mV at 1 A corresponds to 0.1 Ω of copper between the regulator and the load.",
        "A 200 mm trace of modest width on 1 oz copper is easily in that range.",
      ],
      answer:
        "The trace resistance. Adding it as a resistor between the two nodes reproduces the board, and the fix is a wider trace, a shorter path or remote sensing.",
    },
  ],
  resources: [ref.ngspice, ref.ltspice],
  assessment: {
    title: "Checkpoint: model limits",
    passingPercent: 67,
    questions: [
      {
        id: "ideal",
        type: "single-choice",
        prompt: "What does an ideal wire assume?",
        options: [
          { id: "a", text: "Zero resistance and zero inductance, so both ends are the same node" },
          { id: "b", text: "A fixed 50 Ω impedance" },
          { id: "c", text: "That current flows both ways" },
        ],
        correctOptionId: "a",
        explanation: "An ideal connection has no drop and no delay, which real copper always has.",
      },
      {
        id: "range",
        type: "single-choice",
        prompt: "What happens when a model is used outside its validity range?",
        options: [
          { id: "a", text: "It returns a smooth number with no warning that it is unreliable" },
          { id: "b", text: "The simulator refuses to run" },
          { id: "c", text: "The model switches to an ideal element" },
        ],
        correctOptionId: "a",
        explanation: "The equations still solve; only the accuracy is lost, silently.",
      },
    ],
  },
};
