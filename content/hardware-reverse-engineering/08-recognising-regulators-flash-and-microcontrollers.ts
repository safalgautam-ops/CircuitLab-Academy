import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const recognisingRegulatorsFlashAndMicrocontrollers: LessonContent = {
  slug: "recognising-regulators-flash-and-microcontrollers",
  title: "Recognising regulators, flash and microcontrollers",
  summary: "How to tell the main blocks of an unknown board apart from the parts around them, and how a power tree explains what the board is doing.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Recognise a linear regulator, a switching regulator and a microcontroller from the board around them.",
    "Trace a power tree from the input connector to the main rails.",
    "Estimate whether a regulator is linear or switching from its dissipation.",
  ],
  prerequisites: ["finding-the-right-datasheet"],
  blocks: [
    { type: "heading", text: "Read the neighbourhood, not just the chip" },
    {
      type: "key-terms",
      terms: [
        { term: "Power tree", meaning: "The chain of converters and rails that turns the input supply into every voltage the board needs." },
        { term: "Linear regulator", meaning: "A regulator that drops voltage by dissipating the difference as heat." },
        { term: "Switching regulator", meaning: "A regulator that converts voltage efficiently using an inductor and switching transistors." },
        { term: "Inductor", meaning: "A wound or multilayer component that stores energy in a magnetic field; its presence marks a switching converter." },
        { term: "Crystal", meaning: "A quartz component that provides an accurate reference frequency." },
        { term: "Flash", meaning: "Non-volatile memory that holds firmware and settings." },
        { term: "Decoupling", meaning: "Small capacitors placed next to a chip to supply transient current." },
      ],
    },
    {
      type: "paragraph",
      text: "An integrated circuit's function is often obvious from its neighbours. A chip with a large inductor and a diode or two nearby is a switching regulator. A three-terminal part with a small capacitor on its input and output and no inductor is a linear regulator. A chip surrounded by decoupling capacitors, a crystal and a flash chip is likely the microcontroller. Reading the neighbourhood is faster than identifying every top mark, and it gives you a block diagram before you know any part numbers.",
    },
    {
      type: "table",
      caption: "Visual clues to the main blocks",
      headers: ["Block", "Clues nearby", "Typical parts"],
      rows: [
        ["Switching regulator", "Inductor, Schottky diode, large input and output capacitors", "Buck or boost converter IC"],
        ["Linear regulator", "No inductor, small ceramic capacitors, sometimes a tab for heat", "LDO or three-terminal regulator"],
        ["Microcontroller", "Crystal, decoupling capacitors, debug header, many traces", "QFP or QFN with dozens of pins"],
        ["Serial flash", "Eight-pin package close to the microcontroller, SPI traces", "SOIC-8 or WSON-8 flash"],
        ["Crystal oscillator", "Two small load capacitors, short traces to the chip", "Metal can or small ceramic package"],
        ["Power entry", "Connector, fuse, reverse-polarity protection, bulk capacitor", "USB socket, barrel jack or battery pads"],
      ],
    },
    {
      type: "paragraph",
      text: "The power tree is the board's circulatory system. Start at the input connector, find the first converter, identify its output rail, then find the next converter that runs from that rail. Each rail usually has a large bulk capacitor and several small decoupling capacitors, and its voltage can be confirmed with a meter. Drawing the tree on paper turns a random collection of parts into a sequence: input, protection, conversion, distribution, load.",
    },
    {
      type: "callout",
      tone: "info",
      title: "The biggest capacitor is often a rail",
      text: "Bulk capacitors mark the rails. A 100 uF or larger capacitor near a converter's output is a strong hint that the node is a supply, not a signal. Two or three large capacitors in different areas usually mean two or three rails with different voltages, which is the start of the power tree.",
    },
    { type: "heading", text: "Linear or switching?" },
    {
      type: "paragraph",
      text: "A linear regulator is simple and quiet, but it burns the voltage difference as heat. A switching regulator is efficient, but it needs an inductor and produces switching noise. The choice shows in the thermal design: a linear regulator dropping a large voltage at a high current needs a heatsink or a large copper area, while a switching converter of the same rating stays cool. On a small board, a part that is warm while delivering little current is a clue.",
    },
    {
      type: "equation",
      expression: "P = (V_in - V_out) x I",
      description: "The power dissipated by a linear regulator.",
      inWords: "The heat wasted by a linear regulator is the voltage it drops multiplied by the current flowing through it.",
      variables: [
        { symbol: "P", meaning: "Power dissipated as heat", unit: "W" },
        { symbol: "V_in", meaning: "Input voltage", unit: "V" },
        { symbol: "V_out", meaning: "Output voltage", unit: "V" },
        { symbol: "I", meaning: "Load current", unit: "A" },
      ],
    },
    {
      type: "paragraph",
      text: "That formula explains why linear regulators dominate small, low-current rails and disappear from high-current ones. Dropping 5 V to 3.3 V at 50 mA wastes only 85 mW, which a small package can handle. The same drop at 1 A wastes 1.7 W, which needs a heatsink and makes a switching converter the better choice. When a board has a hot linear regulator, the load current and the voltage drop tell you whether the design is marginal or the load is faulty.",
    },
    {
      type: "reasoning",
      title: "Classifying a regulator from its losses",
      points: [
        { claim: "Measure the input and output voltages.", explanation: "The difference is the voltage the regulator must drop." },
        { claim: "Estimate or measure the load current.", explanation: "The current is the same through a linear regulator." },
        { claim: "Compare the loss with the package's ability to dissipate it.", explanation: "A large loss in a small package means either a switching design was intended or something is wrong." },
      ],
    },
    {
      type: "worked-example",
      title: "Linear or switching on a 5 V to 3.3 V rail?",
      problem: "A board converts 5 V to 3.3 V at 500 mA. A linear regulator would dissipate (5 - 3.3) x 0.5 = 0.85 W. A switching converter is 90 percent efficient. Compare the losses and the input current.",
      steps: [
        "Linear loss = 1.7 V x 0.5 A = 0.85 W, all as heat.",
        "Switching output power = 3.3 V x 0.5 A = 1.65 W.",
        "Switching input power = 1.65 / 0.9 = 1.833 W, so the loss is 1.833 - 1.65 = 0.183 W.",
        "Switching input current = 1.833 W / 5 V = 0.367 A, against 0.5 A for the linear part.",
      ],
      answer: "The linear regulator wastes 0.85 W and draws 0.5 A; the switching converter wastes about 0.18 W and draws 0.37 A. At half an amp, the switching design is clearly the better choice, and the inductor on the board confirms it.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Identify the brain last",
      text: "Find the power rails, then the clock, then the memory, and the microcontroller usually identifies itself by what it is connected to. A large chip with a crystal, a flash chip and a debug header is the processor even before its part number is read.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A chip's neighbours reveal its function faster than its marking does.",
        "Inductors mark switching converters; their absence suggests a linear regulator.",
        "The power tree runs from the input connector through each converter to every rail.",
        "Linear regulators waste (Vin - Vout) x I as heat, which decides where they can be used.",
      ],
    },
  ],
  resources: [ref.malvino, ref.rp2350Datasheet, ref.kicadDocs],
  assessment: {
    title: "Checkpoint: recognising blocks",
    passingPercent: 67,
    questions: [
      {
        id: "inductor",
        type: "single-choice",
        prompt: "A chip has a large inductor and a diode next to it. What is it most likely to be?",
        options: [
          { id: "a", text: "A switching regulator" },
          { id: "b", text: "A linear regulator" },
          { id: "c", text: "A flash memory" },
        ],
        correctOptionId: "a",
        explanation: "An inductor and a catch diode are the signature of a switching converter.",
      },
      {
        id: "loss",
        type: "numeric",
        prompt: "A linear regulator drops 12 V to 5 V at 200 mA. How much power does it dissipate, in watts?",
        unit: "W",
        answer: 1.4,
        relativeTolerance: 0.01,
        explanation: "(12 - 5) x 0.2 = 7 x 0.2 = 1.4 W.",
      },
      {
        id: "tree",
        type: "single-choice",
        prompt: "Where should a power-tree trace start?",
        options: [
          { id: "a", text: "At the input connector and its protection" },
          { id: "b", text: "At the microcontroller" },
          { id: "c", text: "At the debug header" },
        ],
        correctOptionId: "a",
        explanation: "Energy enters at the connector, so the tree follows it through each converter.",
      },
      {
        id: "flash",
        type: "single-choice",
        prompt: "Which clues suggest a serial flash chip?",
        options: [
          { id: "a", text: "An eight-pin package near the microcontroller with SPI traces" },
          { id: "b", text: "A large inductor and a diode" },
          { id: "c", text: "A metal can with two load capacitors" },
        ],
        correctOptionId: "a",
        explanation: "Serial flash is commonly an eight-pin part on the SPI bus next to the processor.",
      },
    ],
  },
};
