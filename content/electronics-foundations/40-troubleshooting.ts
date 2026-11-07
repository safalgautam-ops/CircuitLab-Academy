import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, videos } from "./shared";

export const troubleshooting: LessonContent = {
  slug: "troubleshooting",
  title: "Troubleshooting circuits",
  summary: "A step-by-step method for finding faults: look, check power, measure nodes and narrow it down.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Follow a systematic process to find a fault.",
    "Compare measured voltages with expected ones to locate a problem.",
    "Recognise the most common faults in hand-built circuits.",
  ],
  prerequisites: ["esd-protection"],
  blocks: [
    {
      type: "paragraph",
      text: "Circuits that do not work on the first try are normal. What separates experienced builders from beginners is not that their circuits always work, but that they find the problem quickly. They follow a method instead of poking around at random, and you can learn that method.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Troubleshooting", meaning: "Finding and fixing the cause of a fault in a methodical way." },
        { term: "Expected value", meaning: "What a measurement should be if the circuit is correct, worked out from the schematic and the circuit laws." },
        { term: "Half-splitting", meaning: "Testing in the middle of a chain of stages to find out which half the fault is in, then repeating." },
        { term: "Cold joint", meaning: "A solder joint that did not bond properly and may not conduct reliably." },
      ],
    },
    {
      type: "paragraph",
      text: "Start by looking. A surprising number of faults are visible: a part in the wrong place, a chip in backwards, a missing wire, a solder bridge between pins. Then check power, because nothing works without it: measure the supply at the board and right at each chip's power pins. Only then start measuring signals, comparing each reading with what you expect it to be. In a long chain of stages, test in the middle first to find out which half the fault is in, then keep halving.",
    },
    {
      type: "reasoning",
      title: "Why expected values find faults",
      points: [
        { claim: "Every node has a voltage you can predict.", explanation: "Ohm's law, the divider formula and Kirchhoff's laws tell you what each point should read." },
        { claim: "The first wrong reading points at the fault.", explanation: "Follow the circuit from the supply, and the first node that differs from what you predicted is right next to the problem." },
        { claim: "How it is wrong is a clue.", explanation: "A reading stuck at the supply or at 0 V usually means an open connection or a short nearby." },
      ],
    },
    {
      type: "worked-example",
      title: "A divider that reads wrong",
      problem: "Two 10 kΩ resistors should divide 5 V down to 2.5 V, but the middle reads 5 V. What could cause that, and how do you check?",
      steps: [
        "Expected: 2.5 V. Measured: 5 V, the full supply",
        "Nothing is pulling the middle down, so the lower half of the divider is not doing its job",
        "Possible causes: the bottom resistor is open or not connected to ground, or the top resistor is shorted",
        "Power off and measure: resistance of each resistor in place (other parts in parallel can lower the reading; lift one leg if it looks wrong), then continuity from the bottom resistor to ground",
      ],
      answer: "Most likely the bottom resistor is not connected to ground, perhaps in the wrong breadboard strip or with a cold joint. A shorted top resistor would give the same reading.",
    },
    {
      type: "paragraph",
      text: "The usual suspects in hand-built circuits are worth knowing: wrong component values (check colour bands or markings), polarised parts such as diodes, electrolytic capacitors and chips put in backwards, breadboard legs in the wrong strip, cold joints and solder bridges, and a forgotten ground connection between two boards or tools. When you are stuck, compare against a working example if you have one, or rebuild the smallest part of the circuit that fails.",
    },
    {
      type: "callout",
      tone: "security",
      title: "The same method on a target",
      text: "Hardware hacking uses exactly this method in reverse. Instead of finding why a circuit is wrong, you work out what an unknown circuit does by predicting and measuring: tracing power from the regulator, checking which pins are pulled up, and following signals from a chip to a header. Methodical measurement beats guessing every time.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.measuringInstruments, refs.kirchhoff, videos.troubleshootAnalog, videos.troubleshootDigital, videos.troubleshootNoSchematic],
  assessment: {
    title: "Checkpoint: troubleshooting",
    passingPercent: 75,
    questions: [
      {
        id: "first",
        type: "single-choice",
        prompt: "After a visual inspection, what should you check first on a circuit that does nothing?",
        options: [
          { id: "power", text: "That power reaches the board and each chip's power pins" },
          { id: "signals", text: "The fastest signal on the board" },
          { id: "replace", text: "Replace every chip" },
        ],
        correctOptionId: "power",
        explanation: "Without correct power, nothing else can work, so check it before anything else.",
      },
      {
        id: "half",
        type: "single-choice",
        prompt: "A signal passes through six stages and is wrong at the output. Where do you measure first using half-splitting?",
        options: [
          { id: "middle", text: "Between stage 3 and stage 4" },
          { id: "start", text: "At the input of stage 1" },
          { id: "end", text: "At the output again" },
        ],
        correctOptionId: "middle",
        explanation: "Testing in the middle tells you which half the fault is in, halving the search each time.",
      },
      {
        id: "zero",
        type: "single-choice",
        prompt: "A node that should be at 2.5 V reads 0 V. Which is a likely cause?",
        options: [
          { id: "open-top", text: "The path from the supply to that node is open, or the node is shorted to ground" },
          { id: "fine", text: "The circuit is fine; meters often read 0 V" },
          { id: "too-much", text: "The supply voltage is too high" },
        ],
        correctOptionId: "open-top",
        explanation: "Something is either disconnecting the node from the supply or tying it to ground.",
      },
    ],
  },
};
