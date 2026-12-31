import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const throughHoleAndSmdPackages: LessonContent = {
  slug: "through-hole-and-smd-packages",
  title: "Through-hole and surface-mount packages",
  summary: "The package families you meet on real boards, how their pins are spaced, and why package choice changes assembly, inspection and repair.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Recognise the common through-hole and surface-mount package families.",
    "Read a package code and its pin pitch from a datasheet.",
    "Explain the assembly and inspection trade-offs of small packages.",
  ],
  prerequisites: ["silkscreen-reference-designators-and-test-points"],
  blocks: [
    { type: "heading", text: "Two ways to attach a part" },
    {
      type: "key-terms",
      terms: [
        { term: "Through-hole", meaning: "A package whose leads pass through holes in the board and are soldered on the other side." },
        { term: "Surface mount (SMD)", meaning: "A package that sits on pads on the board surface and is soldered without holes." },
        { term: "Pitch", meaning: "The centre-to-centre distance between adjacent pins." },
        { term: "SOIC", meaning: "Small Outline Integrated Circuit, a rectangular surface-mount package with pins on two sides." },
        { term: "QFN", meaning: "Quad Flat No-leads, a square package with pads underneath and often a thermal pad." },
        { term: "BGA", meaning: "Ball Grid Array, a package whose connections are solder balls underneath, invisible after assembly." },
        { term: "Thermal pad", meaning: "A large pad under a package that conducts heat into the board." },
      ],
    },
    {
      type: "paragraph",
      text: "Through-hole parts are easy to handle and repair: their leads are visible, they can be socketed, and a hobbyist can fit them with an iron. Surface-mount parts are smaller, cheaper to assemble in volume and better electrically, because short leads and small packages have less inductance and capacitance. Almost every consumer board is surface mount, and even hobby boards now mix both. Learning to read the packages is what lets you order the right part and choose a soldering method.",
    },
    {
      type: "table",
      caption: "Package families and what they look like",
      headers: ["Package", "Mounting", "Typical pitch", "Notes"],
      rows: [
        ["DIP", "Through-hole", "2.54 mm", "Two rows of pins, easy to socket, large"],
        ["Axial and radial", "Through-hole", "n/a", "Resistors and capacitors with leads"],
        ["SOIC and SOP", "SMD", "1.27 mm", "Pins on two sides, hand-solderable"],
        ["TSSOP", "SMD", "0.65 mm", "Thinner, finer pitch, still visible pins"],
        ["QFP", "SMD", "0.4 to 0.8 mm", "Pins on four sides"],
        ["QFN", "SMD", "0.4 to 0.65 mm", "Pads underneath, thermal pad, hard to inspect"],
        ["BGA", "SMD", "0.4 to 1.0 mm", "Solder balls underneath, inspection needs X-ray"],
        ["0402 and 0201", "SMD", "n/a", "Tiny two-terminal passives, difficult by hand"],
      ],
    },
    {
      type: "paragraph",
      text: "Pitch is the number to look at first. A 2.54 mm DIP can be soldered and desoldered with ordinary tools. A 0.5 mm pitch QFP needs a fine tip, flux and a steady hand, and a QFN needs hot air or a reflow oven because its pads are underneath. A BGA cannot be inspected visually at all: the only proof of a good joint is an X-ray image or a working board. Choosing a package is therefore choosing an assembly process, not just a footprint.",
    },
    {
      type: "callout",
      tone: "info",
      title: "The thermal pad is an electrical connection too",
      text: "Many QFN and power packages have a large pad underneath that must be soldered to a matching board pad, often connected to ground. It conducts heat, but it may also be the chip's ground or a quiet analog node. Leaving it unsoldered can make a part overheat or behave unpredictably, and the datasheet's land pattern shows how many vias the board needs under it.",
    },
    {
      type: "paragraph",
      text: "Small packages are not only harder to solder; they are harder to probe. A 0.4 mm pin is smaller than many probe tips, and a slip can bridge two pins. That is why test points and accessible vias matter so much on a dense board, and why a bring-up plan should identify them before power is applied. For reverse engineering, the same density means a microscope and fine probes become part of the tool kit.",
    },
    {
      type: "reasoning",
      title: "Working out a package's size from its pitch",
      points: [
        { claim: "Count the pins on one side.", explanation: "A 32-pin QFN has 8 pins on each of its four sides." },
        { claim: "Multiply the gaps by the pitch.", explanation: "Eight pins have seven gaps, so the pin row is at least 7 times the pitch long." },
        { claim: "Add the package's edge margins.", explanation: "The body is longer than the pin row, so the datasheet's body size is the number to use." },
      ],
    },
    {
      type: "worked-example",
      title: "A 32-pin QFN at 0.5 mm pitch",
      problem: "A QFN has 32 pins, 8 per side, at a 0.5 mm pitch. What is the minimum length of one pin row, and what body size would you expect?",
      steps: [
        "Eight pins in a row have 7 gaps between them.",
        "Pin row length = 7 x 0.5 mm = 3.5 mm.",
        "The package needs margin beyond the first and last pin, so the body is larger than the row.",
        "A 5 mm by 5 mm body is typical for this pin count and pitch.",
      ],
      answer: "The pin row spans at least 3.5 mm, and a 5 mm body is the usual fit. Always confirm the exact land pattern in the datasheet rather than assuming.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Package codes are not unique",
      text: "The same package name can vary between manufacturers in body size, pad layout and thermal pad dimensions. Two parts both called QFN-32 may not share a land pattern. Use the specific part's datasheet and its recommended land pattern when designing a board or ordering a replacement.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Through-hole parts are easy to handle and repair; surface-mount parts are smaller and cheaper to assemble.",
        "Pitch determines how a part must be soldered and how hard it is to probe.",
        "QFN and BGA parts have hidden pads, so inspection needs X-ray or a functional test.",
        "Thermal pads are electrical and thermal connections, not optional metal.",
      ],
    },
  ],
  resources: [ref.kicadDocs, ref.adafruitSoldering, ref.sparkfunResistors],
  assessment: {
    title: "Checkpoint: packages",
    passingPercent: 67,
    questions: [
      {
        id: "pitch",
        type: "single-choice",
        prompt: "What does pitch mean for a package?",
        options: [
          { id: "a", text: "The centre-to-centre spacing between pins" },
          { id: "b", text: "The package's height" },
          { id: "c", text: "The number of pins" },
        ],
        correctOptionId: "a",
        explanation: "Pitch is the pin spacing, and it sets the soldering difficulty.",
      },
      {
        id: "qfn",
        type: "single-choice",
        prompt: "Why is a QFN harder to inspect than a SOIC?",
        options: [
          { id: "a", text: "Its pads are underneath the package, so joints are hidden" },
          { id: "b", text: "It has no pins at all" },
          { id: "c", text: "It cannot be soldered" },
        ],
        correctOptionId: "a",
        explanation: "QFN pads and the thermal pad sit under the body, out of sight after reflow.",
      },
      {
        id: "row",
        type: "numeric",
        prompt: "A package has 10 pins per side at 0.5 mm pitch. How long is one pin row, in millimetres, ignoring edge margins?",
        unit: "mm",
        answer: 4.5,
        relativeTolerance: 0,
        explanation: "10 pins have 9 gaps, so 9 x 0.5 = 4.5 mm.",
      },
      {
        id: "thermal",
        type: "single-choice",
        prompt: "What is the thermal pad under a QFN for?",
        options: [
          { id: "a", text: "Conducting heat into the board, and often also an electrical connection" },
          { id: "b", text: "Mechanical alignment only" },
          { id: "c", text: "Storing configuration data" },
        ],
        correctOptionId: "a",
        explanation: "The exposed pad is soldered to a board pad to remove heat and, usually, to connect ground.",
      },
    ],
  },
};
