import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs, topicVideos, tutorials } from "./shared";

export const logicGates: LessonContent = {
  slug: "logic-gates",
  title: "Logic gates",
  summary: "NOT, AND, OR, NAND, NOR and XOR: what they do, their truth tables, and why NAND alone can build anything.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Write the truth tables of the basic gates.",
    "Explain why NAND and NOR are universal gates.",
    "Use XOR to compare bits and to flip them.",
  ],
  prerequisites: ["binary-and-hex"],
  blocks: [
    {
      type: "paragraph",
      text: "A logic gate takes one or more binary inputs and produces one binary output according to a fixed rule. A truth table lists the output for every possible combination of inputs, and since each input is 0 or 1, a gate with n inputs has 2ⁿ rows.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Logic gate", meaning: "A tiny circuit that takes one or more 0/1 inputs and produces a 0/1 output by a fixed rule." },
        { term: "Truth table", meaning: "A table listing the output of a gate for every possible combination of inputs." },
        { term: "Boolean", meaning: "Having only two values, true or false, 1 or 0. Named after the mathematician George Boole." },
      ],
    },
    {
      type: "diagram",
      diagram: "logic-gate-symbols",
      alt: "The standard symbols for six logic gates: NOT is a triangle with a small circle at its tip; AND is a D shape; OR is a curved shield shape; NAND and NOR are AND and OR with a small circle on the output; XOR is an OR shape with an extra curved line on its input side.",
      caption: "Logic gate symbols as drawn on schematics. A small circle (a “bubble”) on an output always means NOT.",
    },
    {
      type: "table",
      caption: "Truth table for the two-input gates, plus NOT A",
      headers: ["A", "B", "NOT A", "AND", "OR", "NAND", "NOR", "XOR"],
      rows: [
        ["0", "0", "1", "0", "0", "1", "1", "0"],
        ["0", "1", "1", "0", "1", "1", "0", "1"],
        ["1", "0", "0", "0", "1", "1", "0", "1"],
        ["1", "1", "0", "1", "1", "0", "0", "0"],
      ],
    },
    {
      type: "paragraph",
      text: "AND outputs 1 only when every input is 1. OR outputs 1 when any input is 1. NOT inverts. NAND and NOR are AND and OR followed by NOT. XOR, exclusive OR, outputs 1 when the inputs differ. In Boolean notation AND is written A·B, OR is A + B, NOT A is written with a bar or as A′, and XOR is A ⊕ B.",
    },
    {
      type: "paragraph",
      text: "NAND is called a universal gate because any logic function can be built from NAND gates alone. Tie both inputs together and you get NOT. Put NOT after NAND and you get AND. Invert both inputs of a NAND and, by De Morgan's law from the next lesson, you get OR. Once you have NOT, AND and OR you can build anything. NOR is universal in the same way. This matters in practice because in CMOS, after the plain inverter, NAND and NOR are the simplest gates to make: four transistors each, while AND and OR need an extra inverter on the output, six transistors in all. The CMOS lesson shows the NAND gate.",
    },
    {
      type: "paragraph",
      text: "XOR has two habits worth remembering. A ⊕ B is 1 exactly when the bits differ, so it compares values. And A ⊕ 1 flips A while A ⊕ 0 leaves it alone, so XOR with a mask toggles chosen bits. XOR-ing anything twice with the same value gives back the original, which is why it appears in checksums and simple ciphers. XOR-ing all the bits of a value together gives 1 when the number of 1s is odd, which is how parity bits are computed.",
    },
    {
      type: "reasoning",
      title: "Why XOR toggles bits",
      points: [
        { claim: "XOR with 1 flips a bit.", explanation: "From the truth table, 0 ⊕ 1 = 1 and 1 ⊕ 1 = 0." },
        { claim: "XOR with 0 leaves a bit alone.", explanation: "0 ⊕ 0 = 0 and 1 ⊕ 0 = 1, so bits under a 0 in the mask are untouched." },
        { claim: "Doing it twice undoes it.", explanation: "Flipping a bit twice puts it back, so XOR with the same mask restores the original." },
      ],
    },
    {
      type: "worked-example",
      title: "Toggling the low four bits",
      problem: "A register holds 0xA6 (1010 0110). XOR it with the mask 0x0F (0000 1111). What is the result, and what happens if you XOR with 0x0F again?",
      steps: ["1010 0110 ⊕ 0000 1111 = 1010 1001", "1010 1001 is 0xA9", "1010 1001 ⊕ 0000 1111 = 1010 0110, which is 0xA6 again"],
      answer: "0xA9. XOR with the same mask a second time gives back 0xA6.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Gates in real chips",
      text: "Discrete logic chips such as the 74HC family still show up on boards, gluing larger parts together, for example combining a reset signal or an enable line. Reading their part numbers and looking up their truth tables tells you how a board's control signals are combined. Firmware also leans on XOR: simple obfuscation of strings or keys with a repeating XOR byte is common, and spotting it in a dump is often the first step to recovering them.",
    },
  ],
  resources: [refs.harrisDigital, refs.sedraSmith, tutorials.sf_digital_logic, topicVideos.yt_sTu3LwpF6XI],
  assessment: {
    title: "Checkpoint: logic gates",
    passingPercent: 75,
    questions: [
      {
        id: "nand",
        type: "single-choice",
        prompt: "When is the output of a two-input NAND gate 0?",
        options: [
          { id: "both-one", text: "Only when both inputs are 1" },
          { id: "both-zero", text: "Only when both inputs are 0" },
          { id: "differ", text: "When the inputs differ" },
        ],
        correctOptionId: "both-one",
        explanation: "NAND is NOT AND, so its output is 0 only when AND would be 1.",
      },
      {
        id: "xor",
        type: "single-choice",
        prompt: "What does A ⊕ 1 give?",
        options: [
          { id: "not-a", text: "NOT A" },
          { id: "a", text: "A" },
          { id: "one", text: "Always 1" },
        ],
        correctOptionId: "not-a",
        explanation: "XOR with 1 flips the bit; XOR with 0 leaves it unchanged.",
      },
      {
        id: "rows",
        type: "numeric",
        prompt: "How many rows does the truth table of a 3-input gate have?",
        unit: "",
        answer: 8,
        relativeTolerance: 0,
        explanation: "2³ = 8 input combinations.",
      },
      {
        id: "universal",
        type: "single-choice",
        prompt: "Which gate can implement every logic function on its own?",
        options: [
          { id: "nand", text: "NAND" },
          { id: "xor", text: "XOR" },
          { id: "and", text: "AND" },
        ],
        correctOptionId: "nand",
        explanation: "NAND (and also NOR) is universal: NOT, AND and OR can all be built from it.",
      },
    ],
  },
};
