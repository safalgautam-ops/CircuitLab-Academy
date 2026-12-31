import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const routingGroundPlanesAndDecoupling: LessonContent = {
  slug: "routing-ground-planes-and-decoupling",
  title: "Routing, ground planes and decoupling",
  summary: "How return current actually flows, why a plane beats a thin ground trace, and where decoupling capacitors must sit to do any good.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain how return current follows a signal trace.",
    "Place a ground plane and stitching vias to keep loops small.",
    "Position decoupling capacitors for a fast switching load.",
  ],
  prerequisites: ["footprints-and-design-rules", "pcb-layers-traces-and-vias"],
  blocks: [
    { type: "heading", text: "Every signal has a return" },
    {
      type: "key-terms",
      terms: [
        { term: "Return path", meaning: "The route by which current flows back to its source." },
        { term: "Loop area", meaning: "The area enclosed by the outgoing and returning current; smaller is quieter." },
        { term: "Ground plane", meaning: "A continuous copper layer used as the return reference." },
        { term: "Stitching via", meaning: "A via that connects ground on different layers, keeping the plane continuous." },
        { term: "Decoupling capacitor", meaning: "A small capacitor near a chip that supplies transient current and shunts noise." },
        { term: "Via inductance", meaning: "The inductance a via adds to a connection, which limits fast current delivery." },
        { term: "Crosstalk", meaning: "Unwanted coupling from one trace into another." },
      ],
    },
    {
      type: "paragraph",
      text: "Current flows in loops, and at high frequency the return current does not take the shortest path to ground; it takes the path that minimises inductance, which is directly under the outgoing trace. That is why a ground plane under a signal trace is so effective: it keeps the loop narrow, reduces inductance and stops the trace from radiating. A thin ground trace that wanders across the board creates a large loop, which couples noise into neighbouring signals and makes the board sensitive to interference.",
    },
    {
      type: "table",
      caption: "Routing choices and their consequences",
      headers: ["Choice", "Effect", "When it matters"],
      rows: [
        ["Signal over a continuous plane", "Small loop, controlled impedance, low crosstalk", "Always, especially for fast edges"],
        ["Signal crossing a plane split", "Return current must detour, large loop", "Clock, USB, SPI above a few megahertz"],
        ["Long thin ground trace", "High inductance, ground bounce", "Any circuit with switching current"],
        ["Decoupling far from the chip", "Trace inductance blocks fast current", "Every digital IC"],
        ["Long stubs and test points", "Reflections and extra capacitance", "High-speed signals"],
        ["Parallel traces close together", "Crosstalk", "Buses and clocks"],
      ],
    },
    {
      type: "paragraph",
      text: "A plane split is a common mistake. If a signal crosses a gap between two ground areas, its return current has to go around the gap, which turns a short trace into a large loop. The fix is either to keep the signal over one plane or to bridge the gap with stitching vias and a copper connection. On a two-layer board, where one layer is not a full plane, a ground grid or a set of stitching vias along the signal's path serves the same purpose at lower cost.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Trace width is about current and impedance",
      text: "For power, the width must carry the current with an acceptable voltage drop and temperature rise. For a fast signal, the width and the distance to the plane set the characteristic impedance, commonly 50 ohm for a single-ended trace. Those are different design goals, which is why a wide power trace is not automatically a good high-speed trace.",
    },
    { type: "heading", text: "Decoupling is a local supply" },
    {
      type: "paragraph",
      text: "A digital chip switches current in nanoseconds. The regulator is far away and cannot respond that fast, so a nearby capacitor supplies the transient. The capacitor only helps if the loop from the chip's supply pin, through the capacitor, and back to the chip's ground pin is short and low-inductance. A 100 nF capacitor 10 mm away with long thin traces has enough inductance to be useless at the frequencies that matter, while the same capacitor directly beside the pins works.",
    },
    {
      type: "paragraph",
      text: "Placement follows the current path. The capacitor goes as close as possible to the power pin, with its ground terminal connected to the plane by a short path, ideally a via right at the pad. The supply via should be close too, and the loop should be small. Two capacitors of different values can cover different frequency ranges, but only if both are placed well; adding a second distant capacitor rarely fixes a decoupling problem.",
    },
    {
      type: "equation",
      expression: "Z = 2 x pi x f x L",
      description: "The impedance of an inductance at a frequency.",
      inWords: "Inductive impedance rises with frequency and with inductance, so a small inductance still blocks fast current.",
      variables: [
        { symbol: "Z", meaning: "Impedance", unit: "ohm" },
        { symbol: "f", meaning: "Frequency", unit: "Hz" },
        { symbol: "L", meaning: "Inductance", unit: "H" },
      ],
    },
    {
      type: "paragraph",
      text: "That rise with frequency is why layout inductance matters more than capacitance value at high speed. A 5 nH path has an impedance of about 0.3 ohm at 10 MHz, 3 ohm at 100 MHz and 31 ohm at 1 GHz. Once the impedance of the path is larger than the impedance of the capacitor, the capacitor can no longer supply the current the chip needs. Short, wide connections and a via right at the pad are how the path stays low-inductance.",
    },
    {
      type: "reasoning",
      title: "Sizing a decoupling loop",
      points: [
        { claim: "Estimate the loop inductance.", explanation: "A short trace plus a via is roughly a few nanohenries; a long thin trace can be tens." },
        { claim: "Compute the impedance at the edge's frequency.", explanation: "Use Z = 2 pi f L, with f from the rise time or the clock." },
        { claim: "Compare with the capacitor's impedance.", explanation: "If the path impedance dominates, move the capacitor closer or shorten the return path." },
      ],
    },
    {
      type: "worked-example",
      title: "Is 15 nH too much for a decoupling path?",
      problem: "A decoupling path has about 15 nH of inductance. What is its impedance at 10 MHz and at 100 MHz, and what does that mean for a chip with a 100 MHz switching edge?",
      steps: [
        "At 10 MHz: Z = 2 x pi x 10^7 x 15 x 10^-9 = 0.94 ohm.",
        "At 100 MHz: Z = 2 x pi x 10^8 x 15 x 10^-9 = 9.4 ohm.",
        "A 100 nF capacitor at 100 MHz has an impedance of about 0.016 ohm, far below the path.",
        "The path, not the capacitor, sets the supply impedance at that frequency.",
      ],
      answer: "About 0.94 ohm at 10 MHz and 9.4 ohm at 100 MHz. At the higher frequency the 15 nH path dominates, so the capacitor cannot deliver the transient current; shorten the path or add a via at the pad.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Check the return path in the layout viewer",
      text: "Most board tools can highlight a net and show the layers underneath. Follow a clock or a fast data line and ask where its return current will flow. If the answer is a long detour around a plane gap, fix the layout before fabrication, because no amount of decoupling will repair it.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Return current follows the path of least inductance, usually under the signal trace.",
        "A continuous plane and stitching vias keep loops small and crosstalk low.",
        "Decoupling works only when the capacitor's loop to the chip is short.",
        "Inductive impedance rises with frequency, so layout inductance can dominate the capacitor.",
      ],
    },
  ],
  resources: [ref.kicadDocs, ref.malvino, ref.harrisDigital],
  assessment: {
    title: "Checkpoint: routing and decoupling",
    passingPercent: 67,
    questions: [
      {
        id: "return",
        type: "single-choice",
        prompt: "Where does high-frequency return current tend to flow?",
        options: [
          { id: "a", text: "In the plane directly under the outgoing trace" },
          { id: "b", text: "Through the nearest mounting hole" },
          { id: "c", text: "Along the board's edge" },
        ],
        correctOptionId: "a",
        explanation: "The return current takes the lowest-inductance path, which is close to the signal.",
      },
      {
        id: "impedance",
        type: "numeric",
        prompt: "What is the impedance of 10 nH at 10 MHz? Give your answer in ohms to one decimal place.",
        unit: "ohm",
        answer: 0.6,
        relativeTolerance: 0.03,
        explanation: "2 x pi x 10^7 x 10^-8 = 0.628 ohm.",
      },
      {
        id: "split",
        type: "single-choice",
        prompt: "Why is a signal crossing a plane split a problem?",
        options: [
          { id: "a", text: "Its return current must detour, creating a large loop" },
          { id: "b", text: "The signal changes voltage" },
          { id: "c", text: "The plane becomes a capacitor" },
        ],
        correctOptionId: "a",
        explanation: "The gap forces the return current around it, which increases loop area and inductance.",
      },
      {
        id: "placement",
        type: "single-choice",
        prompt: "Where should a decoupling capacitor be placed?",
        options: [
          { id: "a", text: "As close as possible to the chip's supply and ground pins" },
          { id: "b", text: "At the board's edge" },
          { id: "c", text: "Next to the regulator only" },
        ],
        correctOptionId: "a",
        explanation: "Short connections keep the loop inductance low, which is what makes the capacitor effective.",
      },
    ],
  },
};
