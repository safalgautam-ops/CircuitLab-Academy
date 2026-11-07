import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, videos } from "./shared";

export const breadboardsAndPrototyping: LessonContent = {
  slug: "breadboards-and-prototyping",
  title: "Breadboards, circuit assembly and prototyping",
  summary: "How a breadboard is wired inside, how to build a circuit on one, and the mistakes that make circuits mysteriously fail.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Describe which holes of a breadboard are connected inside.",
    "Build a simple circuit from a schematic on a breadboard.",
    "Spot common assembly mistakes such as shorted parts and split power rails.",
  ],
  prerequisites: ["multimeters-and-measurement"],
  blocks: [
    {
      type: "paragraph",
      text: "A breadboard lets you build a circuit without soldering: you push component legs and wires into its holes, and metal clips inside connect them. It is the quickest way to try the circuits in these lessons for real, and to check your calculations with a multimeter.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Breadboard", meaning: "A plastic board full of holes with spring clips inside that connect groups of holes together." },
        { term: "Strip", meaning: "A group of holes connected inside the breadboard. Anything plugged into the same strip is connected." },
        { term: "Power rail", meaning: "A long strip along the edge used to carry the supply and ground to the whole board." },
        { term: "Jumper wire", meaning: "A short wire with stiff ends used to connect strips together." },
      ],
    },
    { type: "heading", text: "What is connected inside" },
    {
      type: "paragraph",
      text: "Each numbered column in the main area has two groups of five holes, rows a to e and rows f to j. The five holes in each group are connected together, but the groups are separated by a gap down the middle. Chips are placed straddling that gap, so that each pin gets its own strip. Along the top and bottom run the power rails, connected along their length. On some boards the rails are split in the middle, so check with a multimeter before relying on them.",
    },
    {
      type: "diagram",
      diagram: "breadboard-layout",
      alt: "A breadboard seen from above: a grid of holes with power rail rows marked plus and minus along the top and bottom, rows a to e above a central gap and rows f to j below it. One vertical group of five holes, rows a to e in one column, is highlighted to show they are connected, and one top power rail row is highlighted along its length.",
      caption: "Inside a breadboard. The highlighted five holes are one connected strip; the highlighted rail is connected along its length. The gap separates the top and bottom halves.",
    },
    { type: "heading", text: "Building from a schematic" },
    {
      type: "paragraph",
      text: "A schematic shows connections, not positions. To build one, give every node of the schematic its own strip, then place each component so that its legs land in the strips of the two nodes it connects. Put the supply on one rail and ground on the other, and connect them to the main area with jumpers. Building neatly, with short wires and colours that mean something (red for supply, black for ground), makes mistakes much easier to find.",
    },
    {
      type: "reasoning",
      title: "Why each node gets its own strip",
      points: [
        { claim: "Everything in one strip is connected.", explanation: "So one strip is exactly one node of the schematic." },
        { claim: "A component bridges two nodes.", explanation: "Its two legs must sit in two different strips, or it does nothing." },
        { claim: "Both legs in one strip means a short.", explanation: "The part is bypassed by the strip, which is a very common reason a circuit seems dead." },
      ],
    },
    {
      type: "worked-example",
      title: "Building a voltage divider",
      problem: "Build two 10 kΩ resistors as a divider from 5 V, with the output measured in the middle. How should they sit on the board, and what should the meter read?",
      steps: [
        "Connect the + rail to 5 V and the − rail to ground",
        "First resistor: from the + rail to strip 10 (rows a to e)",
        "Second resistor: from strip 10 to the − rail",
        "Measure between strip 10 and the − rail",
      ],
      answer: "The meter should read 2.5 V. If it reads 5 V or 0 V, a resistor is in the wrong strip or both its legs are in one strip.",
    },
    {
      type: "paragraph",
      text: "Breadboards are made for low-voltage, low-current experiments. The spring contacts have some resistance and can work loose, so they are not suitable for high currents, and long jumper wires pick up noise and slow down fast signals. When a circuit works on the breadboard and needs to be permanent, it moves to a soldered board.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Breadboards on the hacking bench",
      text: "A breadboard is a handy hub when you connect to a target: a USB serial adapter, a level shifter and a logic analyser can all share strips with jumper wires running to the board under test. Keep the ground connection short and connect it first, so every tool and the target agree on what 0 V is.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.measuringInstruments, refs.seriesParallel, videos.breadboardParallax, videos.breadboardLeftyMaker],
  assessment: {
    title: "Checkpoint: breadboards",
    passingPercent: 75,
    questions: [
      {
        id: "strip",
        type: "single-choice",
        prompt: "On a standard breadboard, which holes are connected together?",
        options: [
          { id: "five", text: "The five holes in each column group, rows a to e (and f to j)" },
          { id: "row", text: "Every hole in row a, across the whole board" },
          { id: "none", text: "None, every hole is separate" },
        ],
        correctOptionId: "five",
        explanation: "Each column has two groups of five connected holes, one each side of the central gap.",
      },
      {
        id: "gap",
        type: "single-choice",
        prompt: "Why are chips placed across the central gap?",
        options: [
          { id: "pins", text: "So each pin lands in its own strip instead of being shorted to the pin opposite" },
          { id: "cooling", text: "To keep them cool" },
          { id: "power", text: "To connect them to the power rails" },
        ],
        correctOptionId: "pins",
        explanation: "Straddling the gap keeps the two rows of pins in separate strips.",
      },
      {
        id: "short",
        type: "single-choice",
        prompt: "A resistor has both legs in the same strip. What happens?",
        options: [
          { id: "bypassed", text: "It is shorted out and does nothing in the circuit" },
          { id: "double", text: "Its resistance doubles" },
          { id: "fine", text: "It works normally" },
        ],
        correctOptionId: "bypassed",
        explanation: "Both legs are connected by the strip, so current bypasses the resistor.",
      },
      {
        id: "divider-reading",
        type: "numeric",
        prompt: "Two equal resistors divide 5 V on a breadboard. What should the middle read, in volts?",
        unit: "V",
        answer: 2.5,
        relativeTolerance: 0.01,
        explanation: "Equal resistors share the voltage equally: 5 × ½ = 2.5 V.",
      },
    ],
  },
};
