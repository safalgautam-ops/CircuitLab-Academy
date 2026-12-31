import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const icMarkingsAndPackageCodes: LessonContent = {
  slug: "ic-markings-and-package-codes",
  title: "IC markings and package codes",
  summary: "How to read the tiny top marks on a chip, what a date code and lot code mean, and why the marking alone often does not identify the part.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Read a chip's top marking with a magnifier and good light.",
    "Distinguish a part number from a date code, lot code and package code.",
    "Explain why a marking search needs the package and the circuit context.",
  ],
  prerequisites: ["reading-datasheets"],
  blocks: [
    { type: "heading", text: "The smallest text on the board" },
    {
      type: "key-terms",
      terms: [
        { term: "Top mark", meaning: "The text laser-etched or printed on the top of a package." },
        { term: "Part number", meaning: "The manufacturer's identifier for the device, often abbreviated on small packages." },
        { term: "Date code", meaning: "A code, often year and week, showing when the part was made." },
        { term: "Lot code", meaning: "A code identifying the manufacturing batch." },
        { term: "Package code", meaning: "Letters or digits that identify the physical package and pin count." },
        { term: "Errata", meaning: "A document listing known defects and workarounds for a device." },
        { term: "Counterfeit", meaning: "A part sold as one device but made, relabelled or recycled by someone else." },
      ],
    },
    {
      type: "paragraph",
      text: "A chip's top mark is designed for a factory, not for a reader. It is small, low contrast and often abbreviated, and the same part can be marked differently by different manufacturers. The first line is usually the part number or its short form, the following lines are often date and lot codes, and a logo identifies the maker. Some packages carry only a short code that means nothing without the datasheet's marking table.",
    },
    {
      type: "table",
      caption: "What the lines usually contain",
      headers: ["Line", "Typical content", "Example"],
      rows: [
        ["First", "Part number or short code", "LM358, 74HC00, or a manufacturer code"],
        ["Second", "Date code, often year and week", "2345 means 2023, week 45 in one common scheme"],
        ["Third", "Lot or wafer code", "A mix of letters and digits"],
        ["Logo", "Manufacturer", "A stylised mark, not text"],
        ["Pin one", "A dot, notch or chamfer", "Orientation, not information"],
      ],
    },
    {
      type: "paragraph",
      text: "Small packages force abbreviations. A SOT-23 may carry only two or three characters, which is a marking code rather than a part number, and the same code can mean different parts from different manufacturers and even across a family. The only reliable way to identify such a part is to combine the code with the package, the pin count, the circuit around it and the manufacturer's marking documentation. Searching a code alone often returns a plausible but wrong part.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Counterfeits and relabelled parts",
      text: "A top mark can be sanded off and reprinted, and recycled parts can be sold as new. A part that fails at its rated voltage, runs hotter than expected or has a marking that looks painted rather than etched deserves suspicion. Buy critical parts from authorised distributors, and compare the marking with the datasheet's examples.",
    },
    { type: "heading", text: "Reading a marking in practice" },
    {
      type: "list",
      style: "numbered",
      items: [
        "Photograph the chip straight on, with diffuse light, and include a scale in the frame.",
        "Clean the surface with isopropyl alcohol and a soft swab if it is dusty or flux-covered.",
        "Use a magnifier or a microscope at the highest magnification that keeps the whole mark in view.",
        "Write down every line exactly, including the logo and any dots or notches.",
        "Look up the manufacturer's marking documentation and check the package and pin count as well.",
        "Confirm the candidate part against the circuit: supply voltage, pin functions and surrounding components.",
      ],
    },
    {
      type: "paragraph",
      text: "Package codes carry real information. A suffix such as T, TR, N or P often means tape and reel, a different package or a different temperature range, and it can change the pinout. Two parts with the same base number may be a 8-pin and a 14-pin version, or a 3.3 V and a 5 V version. When replacing a part, match the full ordering code rather than the family name, and check the datasheet's ordering table for what each suffix means.",
    },
    {
      type: "reasoning",
      title: "Turning a marking into a candidate part",
      points: [
        { claim: "Separate the fixed part from the variable codes.", explanation: "The part number is stable; date and lot codes change from batch to batch." },
        { claim: "Use the package and pin count as filters.", explanation: "A marking code that fits a 6-pin SOT-23 cannot identify a 16-pin SOIC part." },
        { claim: "Check the circuit for confirmation.", explanation: "Supply voltage, pin functions and nearby components either fit the candidate or rule it out." },
      ],
    },
    {
      type: "worked-example",
      title: "Decoding a date code",
      problem: "A chip's second line reads 2345. Using the common year-and-week scheme, when was it made, and how old was it in January 2026?",
      steps: [
        "The first two digits are the year: 23 means 2023.",
        "The last two digits are the week: 45 means the 45th week of that year.",
        "Week 45 of 2023 falls in early November 2023.",
        "From November 2023 to January 2026 is about 26 months, or a little over 2 years.",
      ],
      answer: "Made in late 2023, so about two years old in January 2026. Date codes vary between manufacturers, so confirm the scheme in the datasheet before relying on the age.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Context beats a code search",
      text: "If a code search gives three candidates, the circuit decides. A 5 V rail, a crystal and two capacitors point to a microcontroller; a single inductor and a diode point to a switching regulator; a 24-pin part surrounded by memory suggests a controller or a bridge chip. Read the board, not just the text.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Top marks mix a part number with date, lot and package codes.",
        "Small packages may carry a marking code that is not a part number.",
        "Identify a part from the code plus package, pin count and circuit context.",
        "Match the full ordering code when replacing a part, and be alert to counterfeits.",
      ],
    },
  ],
  resources: [ref.rp2350Datasheet, ref.kicadDocs, ref.oshwa],
  assessment: {
    title: "Checkpoint: IC markings",
    passingPercent: 67,
    questions: [
      {
        id: "date",
        type: "single-choice",
        prompt: "In the common year-and-week scheme, what does a date code of 2412 mean?",
        options: [
          { id: "a", text: "The 12th week of 2024" },
          { id: "b", text: "December 2024" },
          { id: "c", text: "The 24th week of 2012" },
        ],
        correctOptionId: "a",
        explanation: "The first two digits are the year and the last two are the week.",
      },
      {
        id: "code",
        type: "single-choice",
        prompt: "Why can a two-character marking code be ambiguous?",
        options: [
          { id: "a", text: "The same code can mean different parts in different packages or from different makers" },
          { id: "b", text: "It always means the date code" },
          { id: "c", text: "It is encrypted" },
        ],
        correctOptionId: "a",
        explanation: "Short codes are only unique within a manufacturer's documentation and package family.",
      },
      {
        id: "weeks",
        type: "numeric",
        prompt: "A part was made in week 45 of 2023. Roughly how many weeks old was it at the start of 2026? Use 52 weeks per year.",
        unit: "weeks",
        answer: 112,
        relativeTolerance: 0.05,
        explanation: "From week 45 of 2023 to the start of 2026 is the rest of 2023 (7 weeks) plus 104 weeks for 2024 and 2025, about 111 to 112 weeks.",
      },
      {
        id: "context",
        type: "single-choice",
        prompt: "Which extra information best confirms a candidate part?",
        options: [
          { id: "a", text: "The package, pin count and the circuit around it" },
          { id: "b", text: "The board's colour" },
          { id: "c", text: "The date code alone" },
        ],
        correctOptionId: "a",
        explanation: "Package and circuit context rule out candidates that share a marking code.",
      },
    ],
  },
};
