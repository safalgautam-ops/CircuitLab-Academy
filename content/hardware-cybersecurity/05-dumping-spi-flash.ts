import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const dumpingSpiFlash: LessonContent = {
  slug: "dumping-spi-flash",
  title: "Dumping SPI flash",
  summary: "How a serial flash chip's contents are read for analysis, in circuit or off the board, and what read-out protection and encryption do to that effort.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Compare in-circuit and chip-off methods for reading a flash chip.",
    "Explain how to verify that a dump is complete and repeatable.",
    "Describe the protections that make a dump useless or impossible.",
  ],
  prerequisites: ["reading-an-spi-flash-chip", "continuity-tracing-with-a-multimeter"],
  blocks: [
    { type: "heading", text: "The memory that holds the device" },
    {
      type: "key-terms",
      terms: [
        { term: "In-circuit read", meaning: "Reading a flash chip while it is still soldered to the board." },
        { term: "Chip-off", meaning: "Removing the flash chip from the board and reading it in a socket or programmer." },
        { term: "SOIC clip", meaning: "A clip that presses onto the legs of a SOIC package to reach its pins." },
        { term: "Dump", meaning: "A file containing a copy of the flash contents." },
        { term: "Verification", meaning: "Reading the chip again and comparing, so a bad connection is not mistaken for empty data." },
        { term: "Read-out protection", meaning: "A device or chip feature that blocks reading, sometimes by returning only zeros." },
        { term: "Encrypted firmware", meaning: "Firmware stored in encrypted form, so a dump is not directly readable." },
      ],
    },
    {
      type: "paragraph",
      text: "On most embedded boards, the firmware lives in a serial flash chip connected to the processor by SPI. Reading that chip is often the fastest route to understanding a device, because the whole program, its strings, its configuration and sometimes its keys are there. The chip is a standard part with a standard command set, so the work is mostly careful handling and verifying that the copy is real rather than a misread.",
    },
    {
      type: "table",
      caption: "Two ways to read a flash chip",
      headers: ["Method", "How", "Advantages", "Risks"],
      rows: [
        ["In-circuit with a clip", "Clip onto the package legs, power the chip from the programmer, read it", "No desoldering, fast, reversible", "The processor may drive the bus; other parts may load the lines"],
        ["In-circuit with the board held in reset", "Hold the processor in reset so it releases the SPI pins, then read", "Avoids bus contention", "Reset may not release every pin; some boards fight the clip"],
        ["Chip-off", "Desolder the chip, read it in a socket", "Clean bus, reliable", "Board damage, needs hot air and skill, slower"],
        ["Through the processor", "Use the debug port to read the memory-mapped flash", "No clip needed", "Depends on debug access and protection"],
      ],
    },
    {
      type: "paragraph",
      text: "Before reading, the board must be off and its rails discharged. The programmer supplies the flash chip's 3.3 V, and the rest of the board must not be powered, or two supplies will fight. Even unpowered, the processor's pins can clamp the bus through their protection diodes, which is why some boards read reliably only with the processor held in reset or with the chip removed. If the first dump is all zeros or all ones, suspect contention or a bad clip before concluding that the chip is empty.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Read, do not write",
      text: "The same programmer that reads a chip can also erase it. Check the tool's mode before connecting, keep write protection on where the tool offers it, and work on a device you own or are authorised to test. A mistaken write can destroy the only copy of the firmware and turn a repair into a brick.",
    },
    { type: "heading", text: "Getting a trustworthy dump" },
    {
      type: "paragraph",
      text: "A dump is evidence only if it is complete and repeatable. Read the chip twice into separate files and compare them byte for byte. If the two reads differ, the connection, the power or the bus timing is unstable, and neither file can be trusted. Record the chip's identity from its JEDEC ID, the programmer's settings, the board's state and the dump's hash. Those details let someone else repeat the work and detect a corrupted file later.",
    },
    {
      type: "paragraph",
      text: "The expected size comes from the chip's part number: a 32 Mbit part holds 4 MB. A dump that is much smaller, or that contains long runs of 0xFF or 0x00, may be a partial read or an erased region. Compare the file's size with the chip's capacity, look at the entropy across the image, and check for a plausible vector table or strings. A dump that is uniformly random is suspicious, because erased flash is usually 0xFF, while programmed flash has structure.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Protection changes the plan",
      text: "Some flash chips have a status-register lock that blocks reads or writes until it is cleared, and some processors encrypt the firmware before storing it. A protected dump may be all zeros, all ones or encrypted data. Recognising that outcome early stops hours of analysis on a file that contains no useful information, and it is itself a finding about the device's defences.",
    },
    {
      type: "reasoning",
      title: "Estimating a dump",
      points: [
        { claim: "Start from the chip's capacity.", explanation: "The part number gives bits; divide by eight for bytes." },
        { claim: "Divide by the read clock to get the transfer time.", explanation: "SPI moves one bit per clock, so bytes per second is the clock divided by eight." },
        { claim: "Double it for verification.", explanation: "A second read is the cheapest way to detect a bad connection." },
      ],
    },
    {
      type: "worked-example",
      title: "Reading a 4 MB flash chip",
      problem: "A board has a 32 Mbit flash chip and the programmer reads it at 1 MHz. How long does one full read take, and how long for two reads to verify?",
      steps: [
        "32 Mbit = 32 x 1024 x 1024 bits = 33554432 bits.",
        "At 1 MHz, that is 33554432 / 1000000 = 33.55 seconds.",
        "The command and address bytes add a few bytes, which is negligible.",
        "Two reads take about 67 seconds, plus the time to compare them.",
      ],
      answer: "About 34 seconds for one read and 68 seconds for a verified pair. A faster programmer clock reduces this, but only if the clip and wiring are reliable at that speed.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Keep the original untouched",
      text: "Store the first verified dump read-only, hash it, and work on copies. Every later experiment, extraction or modification should start from a fresh copy of that original, so a mistake in analysis cannot destroy the reference.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Serial flash can be read in circuit or off the board, each with trade-offs.",
        "Power only one side, hold the processor in reset if needed, and never write by accident.",
        "Read twice, compare and hash; a dump without verification is not evidence.",
        "Read-out protection and encryption can make a dump empty or unreadable.",
      ],
    },
  ],
  resources: [ref.w25q32, ref.rp2350Datasheet, ref.nistFirmware],
  assessment: {
    title: "Checkpoint: dumping flash",
    passingPercent: 67,
    questions: [
      {
        id: "verify",
        type: "single-choice",
        prompt: "Why read a flash chip twice?",
        options: [
          { id: "a", text: "To detect an unstable connection or a bad dump" },
          { id: "b", text: "To make the chip run faster" },
          { id: "c", text: "To erase it safely" },
        ],
        correctOptionId: "a",
        explanation: "Comparing two reads catches the corruption that a single read cannot reveal.",
      },
      {
        id: "time",
        type: "numeric",
        prompt: "A 2 MB flash chip is read at 2 MHz. How many seconds does one read take?",
        unit: "s",
        answer: 8,
        relativeTolerance: 0.02,
        explanation: "2 MB = 16777216 bits; at 2 Mbit/s that is 8.39 s, about 8 s.",
      },
      {
        id: "power",
        type: "single-choice",
        prompt: "Why must the board be unpowered during an in-circuit read?",
        options: [
          { id: "a", text: "The programmer supplies the chip, and two supplies can fight" },
          { id: "b", text: "The chip cannot be read when warm" },
          { id: "c", text: "The clip only works at 0 V" },
        ],
        correctOptionId: "a",
        explanation: "Back-powering the board or fighting its regulator can damage the board or corrupt the read.",
      },
      {
        id: "protection",
        type: "single-choice",
        prompt: "A dump reads as all zeros. What is a plausible explanation?",
        options: [
          { id: "a", text: "Read-out protection or bus contention is blocking the read" },
          { id: "b", text: "The chip contains no firmware because it is a spare" },
          { id: "c", text: "SPI cannot read zeros" },
        ],
        correctOptionId: "a",
        explanation: "Protection and contention both produce uniform data that is not the real contents.",
      },
    ],
  },
};
