import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const powerDistribution: LessonContent = {
  slug: "power-distribution",
  title: "Power distribution",
  summary: "Planes, bulk capacitors and the decoupling radius: keeping a rail steady when the load changes fast.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain what PDN impedance has to stay below.",
    "Say why a capacitor 20 mm from its pin does little.",
  ],
  prerequisites: ["placement"],
  blocks: [
    { type: "heading", text: "A rail is a network, not a wire" },
    {
      type: "key-terms",
      terms: [
        { term: "Power plane", meaning: "A copper layer devoted to one supply, giving low impedance and a short return path." },
        { term: "Bulk capacitor", meaning: "A large capacitor at a supply's input, usually 10 µF to 100 µF, for slow changes." },
        { term: "Decoupling radius", meaning: "How far a capacitor can be from the pin before its connection inductance makes it useless." },
        { term: "PDN impedance", meaning: "The impedance the power distribution network presents across frequency." },
        { term: "Via inductance", meaning: "The inductance a via adds, roughly 1 nH per millimetre." },
        { term: "Ferrite bead", meaning: "A part that passes DC and blocks high frequencies, used with a capacitor to isolate a rail." },
      ],
    },
    {
      type: "paragraph",
      text: "A load that draws a fast current step sees the impedance of the network feeding it, not the regulator's set point. If the network presents 10 mΩ from 100 kHz to 100 MHz, a 1 A step moves the rail by 10 mV. Capacitors of several values work together because each has a useful band, and the small ones only work while their connection stays short. A via adds about 1 nH per millimetre, so two 0.8 mm vias already contribute more inductance than the trace between them at the frequencies that matter.",
    },
    {
      type: "reasoning",
      title: "Distance is inductance",
      points: [
        { claim: "The capacitor is only as good as its mounting.", explanation: "Trace and via inductance sit in series with it, and they dominate at high frequency." },
        { claim: "Bulk and local parts do different jobs.", explanation: "The bulk part covers slow load changes; the local part covers the fast edge." },
      ],
    },
    {
      type: "worked-example",
      title: "The capacitor that stopped working",
      problem:
        "A 100 nF capacitor sits 2 mm from a pin and works. The same part 20 mm away does nothing. The part did not change. What did?",
      steps: [
        "The 20 mm connection adds trace inductance of roughly 10 nH, far more than the 2 mm case.",
        "At the frequencies the pin draws current, that inductance dominates the impedance.",
      ],
      answer:
        "The mounting inductance. The capacitor is still a capacitor, but it is no longer in parallel with the pin at the frequencies that matter.",
    },
  ],
  resources: [ref.tiEmiDesign, ref.saturnToolkit],
  assessment: {
    title: "Checkpoint: power distribution",
    passingPercent: 67,
    questions: [
      {
        id: "pdn",
        type: "single-choice",
        prompt: "What must PDN impedance stay below?",
        options: [
          { id: "a", text: "The load's tolerance divided by the current step it draws" },
          { id: "b", text: "The regulator's output voltage" },
          { id: "c", text: "The capacitor's ESR" },
        ],
        correctOptionId: "a",
        explanation: "A current step across that impedance is the rail movement the load sees.",
      },
      {
        id: "via",
        type: "single-choice",
        prompt: "Roughly what inductance does a via add per millimetre?",
        options: [
          { id: "a", text: "1 nH" },
          { id: "b", text: "1 µH" },
          { id: "c", text: "1 pF" },
        ],
        correctOptionId: "a",
        explanation: "About 1 nH per millimetre of via length.",
      },
    ],
  },
};
