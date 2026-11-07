import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, videos } from "./shared";

export const readingDatasheets: LessonContent = {
  slug: "reading-datasheets",
  title: "Reading datasheets",
  summary: "Find what matters in a datasheet: ratings, operating conditions, electrical characteristics and pinouts, using a real one.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Find the main sections of a datasheet and what each is for.",
    "Tell absolute maximum ratings from recommended operating conditions.",
    "Read minimum, typical and maximum values and use them in a calculation.",
  ],
  prerequisites: ["troubleshooting"],
  blocks: [
    {
      type: "paragraph",
      text: "A datasheet is the manufacturer's official description of a part: what it does, how to connect it and the limits it is guaranteed to work within. Every value in these lessons that “varies by part” comes from a datasheet, and in hardware security, finding the datasheet for a chip is often the step that turns an unknown board into a readable one. This lesson walks through a real one, Texas Instruments' datasheet for the SN74HC00 NAND gate chip.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Datasheet", meaning: "The manufacturer's document describing a part's function, pins, limits and guaranteed performance." },
        { term: "Absolute maximum ratings", meaning: "Limits that must never be exceeded, even briefly, or the part may be damaged. Not a design target." },
        { term: "Recommended operating conditions", meaning: "The range in which the part is meant to be used and its performance is guaranteed." },
        { term: "Min, typ and max", meaning: "Minimum, typical and maximum values. Design with the guaranteed min or max, not the typical." },
        { term: "Pinout", meaning: "A drawing showing which function is on which pin of the package." },
      ],
    },
    {
      type: "paragraph",
      text: "Most datasheets follow the same order. The first page lists features and a short description. Then come the pin configuration, the absolute maximum ratings, the recommended operating conditions, the electrical characteristics tables, timing information, a typical application circuit and finally the package drawings. You rarely need to read it front to back; you jump to the section you need.",
    },
    {
      type: "table",
      caption: "Selected values from the SN74HC00 datasheet (TI, SCLS181H). Input and output levels are for V_CC = 4.5 V.",
      headers: ["Parameter", "Section", "Value"],
      rows: [
        ["Supply voltage, absolute maximum", "Absolute maximum ratings", "−0.5 V to 7 V"],
        ["Supply voltage, recommended", "Recommended operating conditions", "2 V to 6 V"],
        ["V_IH, input high", "Recommended operating conditions", "at least 3.15 V"],
        ["V_IL, input low", "Recommended operating conditions", "at most 1.35 V"],
        ["V_OH, output high at 4 mA", "Electrical characteristics", "at least 3.98 V"],
        ["V_OL, output low at 4 mA", "Electrical characteristics", "at most 0.26 V"],
      ],
    },
    {
      type: "paragraph",
      text: "Notice the difference between the two supply ranges. The chip is designed to run from 2 V to 6 V. Between 6 V and 7 V nothing about its behaviour is promised, and the datasheet warns that spending long periods at the absolute maximum may harm its reliability; above 7 V it may be destroyed. Designing a circuit to sit at the absolute maximum is a mistake: the recommended range is where you design.",
    },
    {
      type: "reasoning",
      title: "Why you design with the guaranteed limits",
      points: [
        { claim: "Typical values describe an average part.", explanation: "Half the parts you buy may be worse than typical, so a design relying on it may fail on some boards." },
        { claim: "Min and max are promises.", explanation: "The manufacturer guarantees every part meets them over the stated conditions, so a design built on them works every time." },
      ],
    },
    {
      type: "worked-example",
      title: "Noise margins from a real datasheet",
      problem: "One SN74HC00 gate drives another, both powered from 4.5 V, with the output supplying 4 mA. Using the guaranteed values in the table, what are the high and low noise margins?",
      steps: [
        "NM_H = V_OH(min) − V_IH(min) = 3.98 − 3.15 = 0.83 V",
        "NM_L = V_IL(max) − V_OL(max) = 1.35 − 0.26 = 1.09 V",
        "Over the full −40 °C to 85 °C range the datasheet guarantees V_OH ≥ 3.84 V and V_OL ≤ 0.33 V, which gives margins of 0.69 V and 1.02 V",
      ],
      answer: "0.83 V high and 1.09 V low at 25 °C, still about 0.7 V and 1 V across the full temperature range.",
    },
    {
      type: "paragraph",
      text: "The same datasheet also says the input voltage must stay between 0 V and V_CC. Its absolute maximum ratings set a 20 mA limit on input clamp current, which must never be exceeded, for when an input goes more than 0.5 V beyond the supply rails and the internal clamp diodes conduct. That single line explains why driving a chip's input with a higher voltage than its own supply is dangerous, which is exactly the 5 V into 3.3 V problem from the level-shifting lesson.",
    },
    {
      type: "callout",
      tone: "security",
      title: "From markings to pinouts",
      text: "On an unknown board, read the markings on each chip, search for the part number plus “datasheet”, and go straight to the pinout and the pin descriptions. Within minutes you know which pins are power, ground, SPI flash data or JTAG, and the recommended operating conditions, together with the chip's actual supply voltage on that board, tell you which signal levels are safe when you connect your tools. If the board is unpowered, its supply is 0 V, so any signal you apply can back-power the chip through its clamp diodes.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.hc00Datasheet, refs.sedraSmith, videos.datasheetPhilsLab, videos.datasheetDigikey, videos.datasheetLogicHeads],
  assessment: {
    title: "Checkpoint: datasheets",
    passingPercent: 75,
    questions: [
      {
        id: "absmax",
        type: "single-choice",
        prompt: "The SN74HC00's absolute maximum supply voltage is 7 V. Is it fine to run it at 7 V?",
        options: [
          { id: "no", text: "No, design within the recommended range of 2 V to 6 V" },
          { id: "yes", text: "Yes, 7 V is the intended operating voltage" },
          { id: "higher", text: "Yes, and a little higher is fine too" },
        ],
        correctOptionId: "no",
        explanation: "Absolute maximum ratings are survival limits, not operating conditions.",
      },
      {
        id: "nmh",
        type: "numeric",
        prompt: "Using V_OH(min) = 3.98 V and V_IH(min) = 3.15 V from the datasheet, what is the high noise margin, in volts?",
        unit: "V",
        answer: 0.83,
        relativeTolerance: 0.01,
        explanation: "NM_H = 3.98 − 3.15 = 0.83 V.",
      },
      {
        id: "typical",
        type: "single-choice",
        prompt: "Which values should a robust design rely on?",
        options: [
          { id: "guaranteed", text: "The guaranteed minimum and maximum values" },
          { id: "typical", text: "The typical values" },
          { id: "absmax", text: "The absolute maximum ratings" },
        ],
        correctOptionId: "guaranteed",
        explanation: "Only min and max values are guaranteed for every part under the stated conditions.",
      },
    ],
  },
};
