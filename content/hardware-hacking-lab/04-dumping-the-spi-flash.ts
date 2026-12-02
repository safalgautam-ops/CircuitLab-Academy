import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const dumpingTheSpiFlash: LessonContent = {
  slug: "dumping-the-spi-flash",
  title: "Dumping the SPI flash",
  summary: "Reading a firmware image in place, when to remove the chip, and why one dump is not evidence.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Choose between an in-circuit read and a chip-off read.",
    "Prove a dump is stable before analysing it.",
  ],
  prerequisites: ["dumping-spi-flash"],
  blocks: [
    { type: "heading", text: "A copy you can defend" },
    {
      type: "key-terms",
      terms: [
        { term: "SOIC clip", meaning: "A spring clip that grips a flash package's pins so a programmer can read it in place." },
        { term: "In-circuit read", meaning: "Reading the flash while it stays soldered to the board." },
        { term: "Chip-off", meaning: "Removing the flash package to read it on a programmer, which is more reliable and destroys the assembly." },
        { term: "JEDEC ID", meaning: "The manufacturer and device identifier the flash returns, which confirms what you are talking to." },
        { term: "Dump", meaning: "The byte-for-byte copy of the flash contents saved to a file." },
        { term: "Dump comparison", meaning: "Reading twice and comparing hashes, so a bad contact is caught before the image is trusted." },
      ],
    },
    {
      type: "paragraph",
      text: "An in-circuit read is quick and keeps the board intact, but it is easy to get wrong: a clip that is slightly off, or a processor still driving the bus, produces a file that looks complete and is wrong in places. Reading the JEDEC ID first proves the connection is real, and reading the whole device twice proves it is stable. A 4 MB flash at 1 MHz takes about 34 seconds per pass, so the second read costs little. When the two hashes differ, fix the contact rather than averaging or editing the files.",
    },
    {
      type: "reasoning",
      title: "In place or off the board",
      points: [
        { claim: "In-circuit keeps the evidence intact.", explanation: "Nothing is desoldered, so the device can be restored and the test repeated." },
        { claim: "Chip-off removes the bus contention.", explanation: "A processor that keeps driving the bus is the usual reason an in-circuit read is unreliable." },
      ],
    },
    {
      type: "worked-example",
      title: "Two reads, one hash",
      problem:
        "A 4 MB flash returns a JEDEC ID and a full read in 34 seconds. A second read returns a file that differs in 200 bytes near the start. What do you do next?",
      steps: [
        "Two different reads mean the connection or the bus state changed between them, so neither file is yet evidence.",
        "Re-seat the clip, hold the processor in reset if the board allows it, and read twice again.",
      ],
      answer:
        "Repeat until two reads hash identically. Only then is the dump a stable copy of the device.",
    },
  ],
  resources: [ref.jedec, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: dumping flash",
    passingPercent: 67,
    questions: [
      {
        id: "twice",
        type: "single-choice",
        prompt: "Why read the flash twice?",
        options: [
          { id: "a", text: "Matching hashes show the read is stable rather than a bad contact" },
          { id: "b", text: "The second read unlocks the chip" },
          { id: "c", text: "The first read is always encrypted" },
        ],
        correctOptionId: "a",
        explanation: "A stable dump is the precondition for any analysis.",
      },
      {
        id: "jedec",
        type: "single-choice",
        prompt: "What does the JEDEC ID confirm?",
        options: [
          { id: "a", text: "That you are talking to the flash device you expected" },
          { id: "b", text: "That the firmware is signed" },
          { id: "c", text: "That the board is powered correctly" },
        ],
        correctOptionId: "a",
        explanation: "It identifies the manufacturer and device before the read begins.",
      },
    ],
  },
};
