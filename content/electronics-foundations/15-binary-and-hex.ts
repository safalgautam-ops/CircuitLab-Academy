import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs, topicVideos, tutorials } from "./shared";

export const binaryAndHex: LessonContent = {
  slug: "binary-and-hex",
  title: "Binary, hex and two's complement",
  summary: "How numbers are stored in bits, why everyone writes them in hex, and how negative numbers work.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Convert between decimal, binary and hexadecimal.",
    "Work out how many values n bits can represent.",
    "Read and write negative numbers in two's complement.",
  ],
  prerequisites: ["digital-signals-and-timing"],
  blocks: [
    {
      type: "paragraph",
      text: "Digital circuits only have two states per wire, so they store numbers in base 2. Each binary digit, or bit, is worth twice the one to its right, just as each decimal digit is worth ten times the one to its right. Eight bits make a byte.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Bit", meaning: "A single binary digit, 0 or 1. On a wire it is a low or a high voltage." },
        { term: "Byte", meaning: "A group of 8 bits." },
        { term: "Binary", meaning: "Base 2: counting with only the digits 0 and 1, where each place is worth twice the one to its right." },
        { term: "Hexadecimal (hex)", meaning: "Base 16: digits 0 to 9 and A to F. One hex digit stands for exactly four bits." },
        { term: "Two's complement", meaning: "The way computers store signed integers. To negate a number, invert every bit and add one, and the top bit carries the sign." },
      ],
    },
    {
      type: "table",
      caption: "1100 1000: add the place values where the bit is 1. 128 + 64 + 8 = 200.",
      headers: ["128", "64", "32", "16", "8", "4", "2", "1"],
      rows: [
        ["1", "1", "0", "0", "1", "0", "0", "0"],
      ],
    },
    {
      type: "paragraph",
      text: "With n bits you can represent 2ⁿ different values, so 8 bits give 256 values (0 to 255) and 10 bits give 1024. To convert decimal to binary, repeatedly divide by 2 and read the remainders from last to first, or subtract the largest place values that fit.",
    },
    { type: "heading", text: "Hexadecimal" },
    {
      type: "paragraph",
      text: "Long binary strings are hard to read, so engineers group bits in fours and write each group as one hexadecimal digit, 0 to 9 then A to F for 10 to 15. One byte is always exactly two hex digits, which makes hex the natural way to show memory. The prefix 0x marks a hex number: 0xFF is 1111 1111, which is 255, and 0x3C is 0011 1100, which is 60.",
    },
    {
      type: "table",
      caption: "Each hex digit stands for four bits",
      headers: ["Hex", "Binary", "Decimal"],
      rows: [
        ["0", "0000", "0"], ["5", "0101", "5"], ["9", "1001", "9"], ["A", "1010", "10"], ["C", "1100", "12"], ["F", "1111", "15"],
      ],
    },
    {
      type: "reasoning",
      title: "Why grouping in fours gives hex",
      points: [
        { claim: "Each binary place is worth a power of two.", explanation: "Find the largest powers that fit into the number and mark them with 1s." },
        { claim: "Four bits hold exactly 16 values.", explanation: "That is one hex digit, 0 to F, so every group of four bits becomes one hex digit." },
      ],
    },
    {
      type: "worked-example",
      title: "Converting 200 to binary and hex",
      problem: "Write the decimal number 200 in binary and in hex.",
      steps: ["200 = 128 + 64 + 8", "Binary: 1100 1000", "Group in fours: 1100 = C and 1000 = 8"],
      answer: "1100 1000 in binary, which is 0xC8 in hex.",
    },
    { type: "heading", text: "Negative numbers" },
    {
      type: "paragraph",
      text: "Computers store signed integers in two's complement. To negate a number, invert every bit and add 1. In 8 bits, 5 is 0000 0101, so −5 is 1111 1010 + 1 = 1111 1011. The top bit then tells you the sign, and an 8-bit signed value covers −128 to 127. The clever part is that ordinary binary addition just works: adding 5 and −5 gives 1 0000 0000, and the ninth bit simply falls off, leaving zero.",
    },
    {
      type: "paragraph",
      text: "The same byte means different things depending on how you read it. 0xFB is 251 as an unsigned number and −5 as a signed one. Nothing in the bits tells you which, so you always need context from the code or the datasheet.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Hex is how you read a dump",
      text: "Firmware dumps, register maps, packet captures and debugger memory views are all shown in hex. Spotting patterns such as 0xFF padding in erased flash, ASCII text (0x41 is 'A'), or a value that looks like an address is a basic hardware-hacking skill. Multi-byte values add one more question, byte order: little-endian chips store the least significant byte first, so 0x12345678 appears in memory as 78 56 34 12.",
    },
  ],
  resources: [refs.harrisDigital, tutorials.sf_binary, topicVideos.yt_4EJay_6Bioo],
  assessment: {
    title: "Checkpoint: number systems",
    passingPercent: 75,
    questions: [
      { id: "bin-to-dec", type: "numeric", prompt: "What is binary 1011 in decimal?", unit: "", answer: 11, relativeTolerance: 0, explanation: "8 + 2 + 1 = 11." },
      { id: "hex-to-dec", type: "numeric", prompt: "What is 0x3C in decimal?", unit: "", answer: 60, relativeTolerance: 0, explanation: "3 × 16 + 12 = 60." },
      { id: "values", type: "numeric", prompt: "How many different values can 10 bits represent?", unit: "", answer: 1024, relativeTolerance: 0, explanation: "2¹⁰ = 1024." },
      {
        id: "twos",
        type: "single-choice",
        prompt: "What is −5 as an 8-bit two's complement number?",
        options: [
          { id: "fb", text: "1111 1011 (0xFB)" },
          { id: "85", text: "1000 0101 (0x85)" },
          { id: "fa", text: "1111 1010 (0xFA)" },
        ],
        correctOptionId: "fb",
        explanation: "Invert 0000 0101 to get 1111 1010, then add 1 to get 1111 1011.",
      },
    ],
  },
};
