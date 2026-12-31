import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const pcbLayersTracesAndVias: LessonContent = {
  slug: "pcb-layers-traces-and-vias",
  title: "PCB layers, traces and vias",
  summary: "What a printed circuit board is physically made of, how copper layers are connected, and how trace width and length turn into resistance, voltage drop and inductance.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Describe the layers of a typical board and what each one does.",
    "Explain what a via is and how it connects copper layers.",
    "Estimate the resistance and voltage drop of a trace from its dimensions.",
  ],
  prerequisites: ["breadboards-and-prototyping"],
  blocks: [
    { type: "heading", text: "A board is a stack of materials" },
    {
      type: "key-terms",
      terms: [
        { term: "Substrate", meaning: "The insulating base of the board, usually FR-4, a woven glass cloth bonded with epoxy." },
        { term: "Copper layer", meaning: "A sheet of copper patterned into traces and planes; boards commonly have two to eight." },
        { term: "Trace", meaning: "A narrow copper path that carries a signal or power." },
        { term: "Plane", meaning: "A large uninterrupted copper area, usually ground or a power rail." },
        { term: "Via", meaning: "A plated hole that connects a trace on one layer to a trace or plane on another." },
        { term: "Solder mask", meaning: "The coloured insulating coating that covers the board except over pads." },
        { term: "Silkscreen", meaning: "The printed legend on top of the solder mask: labels, outlines and reference designators." },
        { term: "Annular ring", meaning: "The copper ring around a drilled hole, which must be wide enough for reliable plating." },
      ],
    },
    {
      type: "paragraph",
      text: "A printed circuit board replaces wires with copper foil glued to an insulator. The foil is etched away everywhere it is not needed, leaving traces, pads and planes. A two-layer board has copper on the top and bottom, joined by vias and plated through-holes. A four-layer board usually has an inner ground plane and an inner power plane, which give every signal a short return path and make the board quieter at high speed. More layers cost more, so a design starts with the cheapest stack that meets its electrical needs.",
    },
    {
      type: "table",
      caption: "The parts of a simple two-layer board",
      headers: ["Element", "Material", "Job"],
      rows: [
        ["Substrate", "FR-4 glass and epoxy, often 1.6 mm thick", "Mechanical support and insulation"],
        ["Copper", "Usually 35 micrometres thick (called 1 oz)", "Conductors, pads and planes"],
        ["Solder mask", "Epoxy-based lacquer", "Prevents solder bridges and protects copper"],
        ["Silkscreen", "Epoxy ink", "Labels the parts and marks polarity"],
        ["Surface finish", "HASL or ENIG", "Keeps copper solderable and protects it from oxidation"],
      ],
    },
    {
      type: "paragraph",
      text: "Copper thickness is quoted in ounces per square foot, a leftover from the days when foil was weighed. One ounce per square foot is about 35 micrometres. That is thin: a trace one millimetre wide and 35 micrometres thick has a cross-section of only 0.035 square millimetres, so its resistance is not negligible. Power traces are made wider, and sometimes the copper is specified at 2 oz, precisely because current and voltage drop matter.",
    },
    {
      type: "equation",
      expression: "R = rho x L / A",
      description: "The resistance of a conductor depends on its material, length and cross-section.",
      inWords: "Resistance equals the material's resistivity times the length, divided by the cross-sectional area.",
      variables: [
        { symbol: "R", meaning: "Resistance", unit: "ohm" },
        { symbol: "rho", meaning: "Resistivity of copper, about 1.7 x 10^-8 ohm metre", unit: "ohm metre" },
        { symbol: "L", meaning: "Length of the trace", unit: "m" },
        { symbol: "A", meaning: "Cross-sectional area, width times thickness", unit: "m^2" },
      ],
    },
    {
      type: "paragraph",
      text: "A via is a small plated hole with copper on its wall. It costs almost nothing in a design and connects layers, but it is not electrically invisible: it adds a little resistance, a little inductance, and it interrupts the smooth path of a high-speed trace. At low frequencies a via is a wire; at hundreds of megahertz it behaves like a short stub with its own resonance. That is why high-speed boards use careful via designs, and why a prototype board with long stubs can behave differently from the final product.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Ground is not a magic sink",
      text: "Every signal current returns to its source. On a board with a ground plane, the return current flows in the plane directly under the trace, which keeps the loop small. On a two-layer board without a plane, the return current takes the path of least impedance, often a long detour, and that large loop radiates and picks up noise. The layer stack is therefore an electrical decision, not only a mechanical one.",
    },
    {
      type: "reasoning",
      title: "Estimating a trace's voltage drop",
      points: [
        { claim: "Convert the dimensions to metres.", explanation: "Widths in millimetres and thickness in micrometres must both become metres." },
        { claim: "Compute the cross-section and then the resistance.", explanation: "Area is width times thickness; resistance is resistivity times length divided by area." },
        { claim: "Multiply by the current for the drop.", explanation: "Ohm's law turns resistance into a voltage drop, which is what the load actually sees." },
      ],
    },
    {
      type: "worked-example",
      title: "A 50 mm power trace",
      problem: "A 3.3 V rail feeds a load 50 mm away through a trace 0.25 mm wide on 1 oz copper. The load draws 1 A. What is the trace resistance and the voltage drop?",
      steps: [
        "Width = 0.25 mm = 0.25 x 10^-3 m; thickness = 35 um = 35 x 10^-6 m; length = 50 mm = 0.05 m.",
        "Area = 0.25 x 10^-3 x 35 x 10^-6 = 8.75 x 10^-9 m^2.",
        "R = 1.7 x 10^-8 x 0.05 / (8.75 x 10^-9) = 0.097 ohm, about 0.1 ohm.",
        "Voltage drop = I x R = 1 A x 0.097 ohm = 0.097 V, about 97 mV.",
      ],
      answer: "About 0.1 ohm and 97 mV of drop. The load sees 3.20 V instead of 3.3 V, and the trace dissipates about 0.1 W, so a wider trace or a shorter path is needed for a real 1 A load.",
    },
    {
      type: "callout",
      tone: "application",
      title: "When a trace becomes a component",
      text: "At high current a trace is a resistor; at high frequency it is an inductor; at high speed it is a transmission line. The same copper behaves differently depending on the signal, which is why a board designed for a 1 MHz sensor can fail when the same layout is used for a 50 MHz clock.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A board is copper foil on an insulating substrate, protected by solder mask and labelled by silkscreen.",
        "Vias connect layers; they add resistance and inductance and are not free at high frequency.",
        "Trace resistance follows R = rho L / A and becomes important for power and long paths.",
        "A ground plane gives return currents a short path, which is why layer count is an electrical choice.",
      ],
    },
  ],
  resources: [ref.malvino, ref.kicadDocs, ref.oshwa],
  assessment: {
    title: "Checkpoint: PCB layers and traces",
    passingPercent: 67,
    questions: [
      {
        id: "via",
        type: "single-choice",
        prompt: "What does a via do?",
        options: [
          { id: "a", text: "Connects copper on different layers" },
          { id: "b", text: "Marks the board's outline" },
          { id: "c", text: "Holds the solder mask in place" },
        ],
        correctOptionId: "a",
        explanation: "A via is a plated hole joining traces or planes on different layers.",
      },
      {
        id: "area",
        type: "numeric",
        prompt: "A trace is 0.5 mm wide and 35 um thick. What is its cross-sectional area in square metres, written as a multiple of 10^-9? Give the number that multiplies 10^-9.",
        unit: "10^-9 m^2",
        answer: 17.5,
        relativeTolerance: 0.02,
        explanation: "0.5e-3 x 35e-6 = 1.75e-8 m^2, which is 17.5 x 10^-9 m^2.",
      },
      {
        id: "drop",
        type: "numeric",
        prompt: "A trace has 0.2 ohm resistance and carries 0.5 A. What is the voltage drop in millivolts?",
        unit: "mV",
        answer: 100,
        relativeTolerance: 0,
        explanation: "V = I x R = 0.5 x 0.2 = 0.1 V = 100 mV.",
      },
      {
        id: "plane",
        type: "single-choice",
        prompt: "Why does a ground plane improve signal behaviour?",
        options: [
          { id: "a", text: "It gives return current a short path under each trace, reducing loop area" },
          { id: "b", text: "It increases the board's resistance" },
          { id: "c", text: "It removes the need for vias" },
        ],
        correctOptionId: "a",
        explanation: "A nearby return plane keeps the current loop small, which lowers inductance and radiation.",
      },
    ],
  },
};
