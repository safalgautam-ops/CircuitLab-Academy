import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs, topicVideos } from "./shared";

export const decodersAndMultiplexers: LessonContent = {
  slug: "decoders-and-multiplexers",
  title: "Decoders, multiplexers and adders",
  summary: "The combinational building blocks behind address decoding, signal selection and arithmetic.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Explain what a decoder and a multiplexer do and how many select lines they need.",
    "Build a half adder and full adder from gates.",
    "Relate address decoding to chip-select signals.",
  ],
  prerequisites: ["cmos-logic-and-logic-levels"],
  blocks: [
    {
      type: "paragraph",
      text: "Combinational circuits are logic whose output depends only on its current inputs, with no memory. Three of them appear inside nearly every digital system: decoders, multiplexers and adders.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Combinational logic", meaning: "Logic whose output depends only on its inputs right now, with no memory of the past." },
        { term: "Decoder", meaning: "A circuit that turns a binary number into one active output line out of many." },
        { term: "Multiplexer (mux)", meaning: "A selector that copies one of several inputs to a single output, chosen by select lines." },
        { term: "Chip select", meaning: "A signal that tells one chip on a shared bus that it is the one being talked to." },
      ],
    },
    { type: "heading", text: "Decoders" },
    {
      type: "paragraph",
      text: "A decoder takes an n-bit binary number and activates exactly one of its 2ⁿ outputs, as long as it is enabled. Real decoders such as the 74HC138 have enable inputs, and their outputs are usually active-low, so the selected output goes to 0 V. A 3-to-8 decoder has three inputs and eight outputs, and an input of 101 activates output 5. Decoders are how a processor picks which chip to talk to: some address lines feed a decoder, and each decoder output drives the chip-select of one memory or peripheral chip. Four address lines into a decoder can select one of sixteen devices.",
    },
    { type: "heading", text: "Multiplexers" },
    {
      type: "paragraph",
      text: "A multiplexer, or mux, is a selector switch: it has several data inputs, some select lines, and one output that copies whichever input the select lines choose. An 8-input mux needs three select lines, because 2³ = 8. A demultiplexer does the reverse, routing one input to one of several outputs. Microcontrollers use muxes internally so that one pin can serve several functions, such as GPIO, UART or SPI, chosen by configuration registers.",
    },
    { type: "heading", text: "Adders" },
    {
      type: "paragraph",
      text: "Adding two bits gives a sum bit and a carry bit. The sum is 1 when exactly one input is 1, which is XOR, and the carry is 1 when both are 1, which is AND. That circuit is a half adder. A full adder also accepts a carry from the previous column, and chaining full adders, each passing its carry to the next, adds numbers of any width. This is the heart of a processor's arithmetic logic unit (ALU).",
    },
    {
      type: "table",
      caption: "Full adder truth table: S = A ⊕ B ⊕ Cin, Cout = A·B + Cin·(A ⊕ B)",
      headers: ["A", "B", "Cin", "Sum", "Cout"],
      rows: [
        ["0", "0", "0", "0", "0"], ["0", "0", "1", "1", "0"], ["0", "1", "0", "1", "0"], ["0", "1", "1", "0", "1"],
        ["1", "0", "0", "1", "0"], ["1", "0", "1", "0", "1"], ["1", "1", "0", "0", "1"], ["1", "1", "1", "1", "1"],
      ],
    },
    {
      type: "reasoning",
      title: "Why the top address bits pick the chip",
      points: [
        { claim: "Each chip covers one block of addresses.", explanation: "Splitting 64 KB into four 16 KB blocks needs two bits to say which block." },
        { claim: "The top two bits stay fixed inside a block.", explanation: "Within any 16 KB block, A15 and A14 do not change while the lower bits pick bytes inside the chip." },
        { claim: "A decoder turns those bits into one select line.", explanation: "Exactly one output is active, so exactly one chip responds." },
      ],
    },
    {
      type: "worked-example",
      title: "Which chip answers?",
      problem: "A 64 KB address space is split into four 16 KB blocks. Address lines A15 and A14 drive a 2-to-4 decoder whose outputs select the four chips. Which chip answers address 0x9000, and what range does it cover?",
      steps: ["0x9000 = 1001 0000 0000 0000", "A15 = 1 and A14 = 0, binary 10, so decoder output 2 is active", "Output 2 covers 0x8000 to 0xBFFF"],
      answer: "The third chip, on output 2, covering 0x8000 to 0xBFFF.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Following the chip-selects",
      text: "On a board with external memory, the decoder and chip-select lines tell you which chip answers to which address range. Probing a chip-select with a logic analyser while a device boots shows when the processor reads its flash or talks to a peripheral, which helps you time captures and find where interesting data lives.",
    },
  ],
  resources: [refs.harrisDigital, topicVideos.yt_g1Lfz1XgrH8, topicVideos.yt_vMvvggyriCc],
  assessment: {
    title: "Checkpoint: combinational blocks",
    passingPercent: 75,
    questions: [
      { id: "mux-select", type: "numeric", prompt: "How many select lines does a 16-input multiplexer need?", unit: "", answer: 4, relativeTolerance: 0, explanation: "2⁴ = 16." },
      { id: "decoder-outputs", type: "numeric", prompt: "How many outputs does a decoder with 3 inputs have?", unit: "", answer: 8, relativeTolerance: 0, explanation: "2³ = 8, and exactly one is active at a time." },
      {
        id: "half-adder",
        type: "single-choice",
        prompt: "Which gates make a half adder's sum and carry?",
        options: [
          { id: "xor-and", text: "Sum = XOR, carry = AND" },
          { id: "or-and", text: "Sum = OR, carry = AND" },
          { id: "and-xor", text: "Sum = AND, carry = XOR" },
        ],
        correctOptionId: "xor-and",
        explanation: "The sum bit is 1 when exactly one input is 1 (XOR); the carry is 1 when both are 1 (AND).",
      },
      {
        id: "full-adder",
        type: "single-choice",
        prompt: "A full adder has A = 1, B = 1 and Cin = 1. What are Sum and Cout?",
        options: [
          { id: "11", text: "Sum 1, Cout 1" },
          { id: "01", text: "Sum 0, Cout 1" },
          { id: "10", text: "Sum 1, Cout 0" },
        ],
        correctOptionId: "11",
        explanation: "1 + 1 + 1 = 3, which is binary 11, so both the sum and the carry are 1.",
      },
    ],
  },
};
