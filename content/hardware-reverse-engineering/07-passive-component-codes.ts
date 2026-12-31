import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const passiveComponentCodes: LessonContent = {
  slug: "passive-component-codes",
  title: "Passive component codes",
  summary: "How to read resistor and capacitor markings, including three-digit codes, the EIA-96 system and the tolerance letters that change the value.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Decode a three- or four-digit resistor marking.",
    "Decode a capacitor marking and identify its unit.",
    "Recognise when a part carries no useful marking and must be measured.",
  ],
  prerequisites: ["resistance-and-resistivity"],
  blocks: [
    { type: "heading", text: "Small parts, short codes" },
    {
      type: "key-terms",
      terms: [
        { term: "Three-digit code", meaning: "Two significant digits followed by a multiplier, used on resistors and some capacitors." },
        { term: "Four-digit code", meaning: "Three significant digits followed by a multiplier, used for tighter-tolerance resistors." },
        { term: "EIA-96", meaning: "A two-digit plus letter code used on 1 percent resistors in small packages." },
        { term: "R notation", meaning: "Using the letter R in place of a decimal point, as in 4R7 for 4.7 ohm." },
        { term: "Tolerance letter", meaning: "A letter after the value, such as F for 1 percent or J for 5 percent." },
        { term: "Dielectric", meaning: "The ceramic material in a capacitor, which sets its stability, such as C0G or X7R." },
        { term: "Voltage rating", meaning: "The maximum voltage a capacitor may have across it." },
      ],
    },
    {
      type: "paragraph",
      text: "Passive parts are too small to print a full value, so they use codes. A resistor marked 103 is 10 followed by three zeros, or 10000 ohms. A capacitor marked 104 is 10 followed by four zeros in picofarads, which is 100000 pF, or 100 nF. The same digits mean different units on different parts, and a capacitor's code is almost always in picofarads even when the value is printed as a fraction of a microfarad.",
    },
    {
      type: "table",
      caption: "Decoding common markings",
      headers: ["Marking", "Component", "Value", "How to read it"],
      rows: [
        ["103", "Resistor", "10 kOhm", "10 followed by 3 zeros"],
        ["472", "Resistor", "4.7 kOhm", "47 followed by 2 zeros"],
        ["4R7", "Resistor", "4.7 ohm", "R stands for the decimal point"],
        ["1002", "Resistor", "10 kOhm", "100 followed by 2 zeros, four-digit code"],
        ["104", "Ceramic capacitor", "100 nF", "10 followed by 4 zeros, in picofarads"],
        ["223", "Ceramic capacitor", "22 nF", "22 followed by 3 zeros, in picofarads"],
        ["100", "Ceramic capacitor", "10 pF", "10 followed by 0 zeros, in picofarads"],
        ["01C", "Resistor, EIA-96", "10 kOhm", "01 means 100, C means multiply by 100"],
      ],
    },
    {
      type: "paragraph",
      text: "Zero-ohm resistors, also called links, are marked 0 or 000. They are used to join nets that are separated on the schematic, or to select a configuration at assembly. A zero-ohm part is not a wire: it has a small resistance, a current rating and a size, and on a board it is often the clue that two sections can be isolated for testing. Inductors use the same digit codes but sometimes in microhenries, and a ferrite bead may have only a part number.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Capacitor codes can be ambiguous",
      text: "A three-digit ceramic capacitor code is in picofarads, but an electrolytic can has its value printed directly, such as 470 uF, and a tantalum may use a different code entirely. Some small capacitors carry no marking at all. When a value is safety-critical, measure the part out of circuit or replace it with a known value rather than trusting a guess.",
    },
    {
      type: "paragraph",
      text: "Tolerance and stability matter as much as the nominal value. A 10 percent capacitor can be 20 percent away from its marked value over temperature and still be within specification, while a 1 percent resistor is much tighter. Ceramic dielectrics such as X7R change capacitance with voltage and temperature, while C0G is stable but available only in small values. A circuit that depends on an accurate timing constant needs the right dielectric, not just the right number.",
    },
    {
      type: "reasoning",
      title: "Reading a code without guessing",
      points: [
        { claim: "Identify the component type first.", explanation: "The footprint and the surrounding circuit tell you whether the part is a resistor, capacitor or inductor." },
        { claim: "Apply the unit for that type.", explanation: "Resistor digits are ohms; ceramic capacitor digits are picofarads." },
        { claim: "Check the multiplier and the tolerance letter.", explanation: "The last digit is a power of ten, and a trailing letter changes the permitted error." },
      ],
    },
    {
      type: "worked-example",
      title: "Decoding three markings",
      problem: "Decode 472, 104 and 223. What are the values, and which units apply?",
      steps: [
        "472: 47 followed by two zeros is 4700, and a resistor code is in ohms, so 4.7 kOhm.",
        "104: 10 followed by four zeros is 100000, and a ceramic capacitor code is in picofarads, so 100000 pF = 100 nF = 0.1 uF.",
        "223: 22 followed by three zeros is 22000 pF = 22 nF.",
        "Without the component type, the digits alone cannot be interpreted.",
      ],
      answer: "4.7 kOhm, 100 nF and 22 nF respectively. The type of part selects the unit; the digits only give the significant figures and the multiplier.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Measure when the marking is gone",
      text: "Small capacitors often have no marking, and a part can be marked with a manufacturer's internal code. A multimeter with a capacitance mode, or a component tester, gives a value in seconds. Measure out of circuit where possible, because parallel paths change the reading.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Resistor codes give ohms; ceramic capacitor codes give picofarads.",
        "The last digit is a multiplier, and R replaces the decimal point.",
        "EIA-96 uses two digits plus a letter for 1 percent resistors.",
        "Tolerance and dielectric matter as much as the nominal value.",
      ],
    },
  ],
  resources: [ref.sparkfunResistors, ref.sparkfunCapacitors, ref.malvino],
  assessment: {
    title: "Checkpoint: passive codes",
    passingPercent: 67,
    questions: [
      {
        id: "resistor",
        type: "numeric",
        prompt: "A resistor is marked 103. What is its value in ohms?",
        unit: "ohm",
        answer: 10000,
        relativeTolerance: 0,
        explanation: "10 followed by 3 zeros is 10000 ohms, or 10 kOhm.",
      },
      {
        id: "capacitor",
        type: "numeric",
        prompt: "A ceramic capacitor is marked 104. What is its value in nanofarads?",
        unit: "nF",
        answer: 100,
        relativeTolerance: 0,
        explanation: "104 means 100000 pF, which is 100 nF.",
      },
      {
        id: "notation",
        type: "single-choice",
        prompt: "What does a marking of 4R7 mean on a resistor?",
        options: [
          { id: "a", text: "4.7 ohm" },
          { id: "b", text: "47 ohm" },
          { id: "c", text: "470 ohm" },
        ],
        correctOptionId: "a",
        explanation: "The R stands in for the decimal point, so 4R7 is 4.7 ohm.",
      },
      {
        id: "dielectric",
        type: "single-choice",
        prompt: "Why does the dielectric type matter for a timing capacitor?",
        options: [
          { id: "a", text: "Some dielectrics change capacitance with voltage and temperature" },
          { id: "b", text: "It changes the capacitor's colour" },
          { id: "c", text: "It sets the resistor value" },
        ],
        correctOptionId: "a",
        explanation: "Dielectrics such as X7R drift, while C0G is stable; a timing circuit needs stability.",
      },
    ],
  },
};
