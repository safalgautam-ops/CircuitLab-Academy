import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const readingAFirmwareImage: LessonContent = {
  slug: "reading-a-firmware-image",
  title: "Reading a firmware image",
  summary: "Entropy, strings and base addresses: the first pass over a dump that tells you what kind of image it is.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Use entropy and strings to find the structure of an image.",
    "Name the base address a dump expects and why it matters.",
  ],
  prerequisites: ["unpacking-firmware-images"],
  blocks: [
    { type: "heading", text: "Look before you disassemble" },
    {
      type: "key-terms",
      terms: [
        { term: "Firmware image", meaning: "The bytes programmed into the device's flash, including code, data and any headers." },
        { term: "Entropy", meaning: "A measure of randomness; high entropy marks compressed or encrypted regions." },
        { term: "Strings", meaning: "Runs of printable characters in a binary, which often show messages, paths and keys." },
        { term: "File system", meaning: "A structured region inside flash that stores files, often compressed." },
        { term: "Base address", meaning: "The address at which the image expects to be mapped when it runs." },
        { term: "Checksum", meaning: "A stored value over a region, used to detect accidental corruption." },
      ],
    },
    {
      type: "paragraph",
      text: "Start with a map, not a disassembler. Entropy per block shows where the image changes character: a low-entropy header, then code, then a high-entropy region that is compressed data or a file system. Strings in the low-entropy parts name the chip, the build and the messages the device can print. The base address comes from the vector table or the image header, and it decides how every address in the disassembly is interpreted. A checksum near the start tells you whether an edit will be accepted at all.",
    },
    {
      type: "reasoning",
      title: "Why entropy comes first",
      points: [
        { claim: "It divides the image into regions worth different tools.", explanation: "Code disassembles, compressed data needs unpacking, and headers need parsing." },
        { claim: "It shows where secrets are likely to hide.", explanation: "A key stored in a high-entropy blob is still a key, and its surroundings are usually code that uses it." },
      ],
    },
    {
      type: "worked-example",
      title: "The 0x08000000 image",
      problem:
        "A dump starts with a stack pointer and a reset vector pointing at 0x08000101. What base address does the image expect, and what would happen if you loaded it at 0x00000000 in a disassembler?",
      steps: [
        "A reset vector of 0x08000101 is a Thumb address in the 0x08000000 region, which is flash on that family.",
        "Loading at 0x00000000 makes every absolute address wrong, so calls and literal pools point at nothing.",
      ],
      answer:
        "Base 0x08000000. The correct base makes the disassembly coherent; the wrong one produces plausible but meaningless instructions.",
    },
  ],
  resources: [ref.openocd, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: reading an image",
    passingPercent: 67,
    questions: [
      {
        id: "entropy",
        type: "single-choice",
        prompt: "What does a high-entropy region most likely contain?",
        options: [
          { id: "a", text: "Compressed or encrypted data" },
          { id: "b", text: "Plain text messages" },
          { id: "c", text: "Unused zero bytes" },
        ],
        correctOptionId: "a",
        explanation: "High entropy means the bytes look random, which compression and encryption produce.",
      },
      {
        id: "base",
        type: "single-choice",
        prompt: "Why does the base address matter to a disassembly?",
        options: [
          { id: "a", text: "Every absolute address in the image is interpreted relative to it" },
          { id: "b", text: "It sets the chip's clock speed" },
          { id: "c", text: "It decides the file size" },
        ],
        correctOptionId: "a",
        explanation: "The wrong base makes calls and literal pools point at the wrong places.",
      },
    ],
  },
};
