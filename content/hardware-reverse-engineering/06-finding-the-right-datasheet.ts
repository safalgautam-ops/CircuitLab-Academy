import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const findingTheRightDatasheet: LessonContent = {
  slug: "finding-the-right-datasheet",
  title: "Finding the right datasheet",
  summary: "How to go from a marking on a board to the exact document for that part, and how to use the ordering table, errata and application notes without being misled.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Turn a top mark into a full ordering code.",
    "Find the manufacturer's datasheet, errata and application notes for that code.",
    "Check that a datasheet matches the part before relying on its numbers.",
  ],
  prerequisites: ["ic-markings-and-package-codes"],
  blocks: [
    { type: "heading", text: "The datasheet is for one part, not a family" },
    {
      type: "key-terms",
      terms: [
        { term: "Ordering code", meaning: "The full part number, including package, temperature and packing suffixes." },
        { term: "Base part number", meaning: "The family name before the suffixes, such as STM32F103." },
        { term: "Errata", meaning: "A separate document describing known silicon defects and their workarounds." },
        { term: "Application note", meaning: "A document that explains how to use a part or a family in a particular way." },
        { term: "Revision history", meaning: "The section of a datasheet that lists what changed between versions." },
        { term: "Second source", meaning: "Another manufacturer's part that is claimed to be equivalent." },
        { term: "Pin-compatible", meaning: "A part that fits the same footprint but may differ electrically." },
      ],
    },
    {
      type: "paragraph",
      text: "A datasheet covers a family, and the ordering table at the end defines each member. The same base part number can come in several packages, temperature grades and memory sizes, and the electrical limits may differ between them. Using the family datasheet is fine for understanding, but a design decision needs the row for the exact ordering code, because that row names the package, the pin count and the temperature range the numbers apply to.",
    },
    {
      type: "table",
      caption: "Documents that come with a part",
      headers: ["Document", "What it answers", "Where to look"],
      rows: [
        ["Datasheet", "Pinout, ratings, electrical characteristics, packages", "Manufacturer product page"],
        ["Errata", "Known defects and workarounds", "Manufacturer's quality or support pages"],
        ["Application note", "How to use the part in a circuit or interface", "Manufacturer's documentation library"],
        ["Reference manual", "Register map and peripheral behaviour for a family", "Separate from the datasheet"],
        ["PCN or PDN", "Product change or discontinuation notice", "Manufacturer's notifications"],
      ],
    },
    {
      type: "paragraph",
      text: "The reference manual is not the datasheet. For a microcontroller, the datasheet gives the pinout, the electrical limits and the ordering codes, while the reference manual describes the registers and the peripherals. A pin's alternate function may be in the datasheet, its register bits in the reference manual, and a silicon bug in the errata. Looking in the wrong document produces the frustrating experience of knowing a feature exists but not finding its register.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Pin-compatible is not equivalent",
      text: "A second-source part can share a footprint and still differ in supply range, timing, current or behaviour. Replacing a part with a pin-compatible one without reading its datasheet is a common cause of intermittent faults, especially in power and analog sections.",
    },
    { type: "heading", text: "Finding the document" },
    {
      type: "list",
      style: "numbered",
      items: [
        "Start from the manufacturer's product page, not from a search result that offers a PDF from an unknown site.",
        "Enter the ordering code, or the base part number plus the package, in the manufacturer's search.",
        "Open the datasheet and check its title, revision date and the device it covers.",
        "Find the ordering table and confirm the exact suffix row matches the part on the board.",
        "Look for an errata or a silicon revision note for that family.",
        "Cross-check the pinout against the board before trusting the rest of the document.",
      ],
    },
    {
      type: "paragraph",
      text: "Search engines are useful for finding the document but dangerous as a source. A datasheet hosted on a random site may be outdated, incomplete or for a different revision. Prefer the manufacturer's site, then an authorised distributor, then a well-known archive with a visible revision date. When a number matters, check the revision history to see whether the value changed recently, because an old copy can quietly disagree with the part in front of you.",
    },
    {
      type: "reasoning",
      title: "Checking that a datasheet fits the part",
      points: [
        { claim: "Match the ordering code, not the family name.", explanation: "The suffix encodes package, temperature and memory options, and the table row applies only to that combination." },
        { claim: "Match the package and pin count.", explanation: "A pinout for a different package cannot be used to trace a board." },
        { claim: "Check the revision and the errata.", explanation: "A newer silicon revision may fix a bug that the older document describes, or introduce a new one." },
      ],
    },
    {
      type: "worked-example",
      title: "Decoding STM32F103C8T6",
      problem: "A microcontroller is marked STM32F103C8T6. What do the C, 8, T and 6 mean, and which numbers in the datasheet apply?",
      steps: [
        "STM32F103 is the base family, a Cortex-M3 microcontroller.",
        "C is the pin count code, 48 pins in this family.",
        "8 is the flash size code, 64 kB.",
        "T is the package, LQFP, and 6 is the temperature range, -40 to 85 degrees Celsius (industrial).",
      ],
      answer: "A 48-pin LQFP part with 64 kB of flash, rated from -40 to 85 degrees Celsius. The datasheet numbers to use are the ones for that ordering code, not for a larger package or a different temperature grade.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Keep a document set with the device",
      text: "When you identify a part, save the datasheet revision, the errata and the application note you used, with the date. A later repair or a firmware change may depend on a detail that disappeared from the manufacturer's site, and a local copy with its revision is evidence.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Datasheets cover families; the ordering table defines the exact part.",
        "Datasheet, reference manual and errata answer different questions.",
        "Find documents at the manufacturer first, and check the revision date.",
        "Pin-compatible parts can differ electrically, so read before substituting.",
      ],
    },
  ],
  resources: [ref.rp2350Datasheet, ref.kicadDocs, ref.oshwa],
  assessment: {
    title: "Checkpoint: finding datasheets",
    passingPercent: 67,
    questions: [
      {
        id: "documents",
        type: "single-choice",
        prompt: "Which document describes a microcontroller's register bits and peripheral behaviour?",
        options: [
          { id: "a", text: "The reference manual" },
          { id: "b", text: "The ordering table in the datasheet" },
          { id: "c", text: "The application note" },
        ],
        correctOptionId: "a",
        explanation: "The reference manual covers registers and peripherals; the datasheet covers pins and electrical limits.",
      },
      {
        id: "ordering",
        type: "single-choice",
        prompt: "Why check the ordering table before using a datasheet's numbers?",
        options: [
          { id: "a", text: "Limits can differ by package, temperature grade and memory size" },
          { id: "b", text: "The table contains the price" },
          { id: "c", text: "It lists the board's other parts" },
        ],
        correctOptionId: "a",
        explanation: "The ordering code selects the exact variant, and some specifications apply only to that variant.",
      },
      {
        id: "pin-compatible",
        type: "single-choice",
        prompt: "What does pin-compatible mean?",
        options: [
          { id: "a", text: "It fits the same footprint, but its electrical behaviour may differ" },
          { id: "b", text: "It is electrically identical in every way" },
          { id: "c", text: "It has the same price" },
        ],
        correctOptionId: "a",
        explanation: "The footprint matches; supply range, timing and behaviour still need checking.",
      },
      {
        id: "errata",
        type: "single-choice",
        prompt: "What is an errata document for?",
        options: [
          { id: "a", text: "Known silicon defects and their workarounds" },
          { id: "b", text: "Mechanical drawings of the package" },
          { id: "c", text: "The board's assembly instructions" },
        ],
        correctOptionId: "a",
        explanation: "Errata lists bugs found after release, with workarounds or fixed revisions.",
      },
    ],
  },
};
