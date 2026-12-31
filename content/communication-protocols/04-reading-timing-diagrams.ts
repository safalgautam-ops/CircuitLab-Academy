import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const readingTimingDiagrams: LessonContent = {
  slug: "reading-timing-diagrams",
  title: "Reading timing diagrams in datasheets",
  summary: "How to turn a timing diagram and its parameter table into a yes or no answer about whether two chips can talk, using setup time, hold time and clock period.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Identify setup time, hold time and propagation delay on a timing diagram.",
    "Find the matching minimum and maximum values in a datasheet table.",
    "Check a bus timing budget and decide whether a link meets its timing requirements.",
  ],
  prerequisites: ["baud-rate-and-framing"],
  blocks: [
    { type: "heading", text: "A picture with numbers attached" },
    {
      type: "key-terms",
      terms: [
        { term: "Timing diagram", meaning: "A drawing of signal levels against time, with arrows marking the intervals the datasheet guarantees." },
        { term: "Setup time", meaning: "How long data must be stable before the clock edge that samples it (tSU)." },
        { term: "Hold time", meaning: "How long data must stay stable after the sampling edge (tH)." },
        { term: "Propagation delay", meaning: "The time from an input change to the resulting output change (tPD)." },
        { term: "Clock period", meaning: "The time for one complete clock cycle, the reciprocal of the clock frequency (T)." },
        { term: "Worst case", meaning: "The value guaranteed over the full supply voltage, temperature and process range, not a typical measurement." },
      ],
    },
    {
      type: "paragraph",
      text: "A timing diagram is a contract. One row shows the clock, another shows the data, and arrows show the earliest and latest moments a signal may change. Every arrow has a name such as tSU or tHD, and that name appears in a table of minimum and maximum values elsewhere in the datasheet. Reading a diagram means matching each arrow to its number, then checking that the sender's real behaviour fits inside the window the receiver allows.",
    },
    {
      type: "table",
      caption: "The parameters you will meet most often",
      headers: ["Symbol", "Meaning", "Guaranteed as", "Who must satisfy it"],
      rows: [
        ["tSU", "Setup time before the sampling edge", "Minimum", "The sender: data must be valid early enough"],
        ["tH", "Hold time after the sampling edge", "Minimum", "The sender: data must stay valid long enough"],
        ["tPD", "Propagation delay through a device", "Maximum", "The receiver's timing budget"],
        ["T", "Clock period, 1 / frequency", "Calculated", "The bus speed you choose"],
        ["tR, tF", "Rise and fall times of an edge", "Maximum", "The driver and the wiring capacitance"],
      ],
    },
    {
      type: "paragraph",
      text: "Two habits prevent most timing mistakes. First, use worst-case numbers: a link that works at room temperature with a typical part can fail in a cold car or with a different batch. Second, check the conditions column. A tSU of 10 ns at 3.3 V may become 14 ns at 1.8 V, and a maximum clock frequency often assumes a particular supply and load.",
    },
    {
      type: "equation",
      expression: "t_su + t_h <= T_clk",
      description: "The data window required by the receiver must fit inside one clock period.",
      inWords: "The setup time plus the hold time cannot be longer than one clock cycle, otherwise no clock rate can satisfy the receiver.",
      variables: [
        { symbol: "t_su", meaning: "Required setup time", unit: "s" },
        { symbol: "t_h", meaning: "Required hold time", unit: "s" },
        { symbol: "T_clk", meaning: "Clock period", unit: "s" },
      ],
    },
    { type: "heading", text: "From diagram to decision" },
    {
      type: "paragraph",
      text: "Suppose a slave datasheet says the master must present data at least 12 ns before the sampling clock edge and keep it valid for at least 4 ns after it. The master changes its output a fixed delay after the previous clock edge, and the bus runs at a chosen frequency. The question is not whether the diagram looks neat; it is whether the sender's change happens early enough and the next change happens late enough. Draw the window, put the sender's edges on it, and compare the gaps with the required numbers.",
    },
    {
      type: "reasoning",
      title: "Building a timing budget",
      points: [
        { claim: "Turn the clock frequency into a period.", explanation: "A 10 MHz clock has a period of 100 ns, so half a period is 50 ns." },
        { claim: "Place the sender's data change inside the period.", explanation: "If the master changes data 25 ns after the active edge, the data has been stable for 50 - 25 = 25 ns when the next sampling edge arrives." },
        { claim: "Compare each gap with the receiver's minimum.", explanation: "The gap before the sampling edge is the available setup time; the rest of the period is the available hold time." },
      ],
    },
    {
      type: "worked-example",
      title: "Does the SPI slave meet timing at 10 MHz?",
      problem: "An SPI slave needs tSU = 12 ns and tH = 4 ns. The bus runs at 10 MHz, so one bit lasts 100 ns and the sampling edge is 50 ns after the previous edge. The master changes its data output 25 ns after the previous edge and holds it for the rest of the bit. Is the timing met?",
      steps: [
        "Clock period T = 1 / 10 MHz = 100 ns. The sampling edge comes 50 ns after the previous edge.",
        "The master changes data 25 ns after the previous edge, so the data has been stable for 50 - 25 = 25 ns when the sampling edge arrives. That is the available setup time.",
        "Setup margin = 25 ns - 12 ns = 13 ns, which is positive, so setup is met.",
        "The data stays valid until the next change, 100 ns after the previous edge, which is 100 - 50 = 50 ns after the sampling edge. Hold margin = 50 ns - 4 ns = 46 ns, also positive.",
      ],
      answer: "Yes. Setup has 13 ns of margin and hold has 46 ns, so the link is guaranteed at 10 MHz. At 25 MHz the period falls to 40 ns and the same master would fail setup.",
    },
    {
      type: "callout",
      tone: "info",
      title: "The clock is a signal too",
      text: "On a fast bus the clock's own rise time and the delay of the wire matter as much as the numbers in the table. Above a few tens of megahertz, treat the trace as a transmission line: keep it short, keep its return path close, and series-terminate it if the datasheet asks.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Reading a diagram in a hurry",
      text: "Find the sampling edge first, because every other arrow is measured from it. Then read only the arrows that involve the signal you are checking. Finally, look up those names in the table and note whether each is a minimum or a maximum before comparing anything.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A timing diagram is a contract whose numbers live in the parameter table.",
        "Setup and hold times are minimums the sender must respect around the sampling edge.",
        "Use worst-case values at the actual supply voltage and temperature.",
        "The available setup and hold windows come from the clock period and the sender's output delay.",
      ],
    },
  ],
  resources: [ref.harrisDigital, ref.sparkfunSpi, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: timing diagrams",
    passingPercent: 67,
    questions: [
      {
        id: "period",
        type: "numeric",
        prompt: "What is the period of a 10 MHz clock, in nanoseconds?",
        unit: "ns",
        answer: 100,
        relativeTolerance: 0,
        explanation: "1 / 10 MHz = 100 ns.",
      },
      {
        id: "setup-meaning",
        type: "single-choice",
        prompt: "What does a setup time of 12 ns mean?",
        options: [
          { id: "a", text: "Data must be stable at least 12 ns before the sampling edge" },
          { id: "b", text: "Data must stay stable 12 ns after the sampling edge" },
          { id: "c", text: "The clock must rise in 12 ns" },
        ],
        correctOptionId: "a",
        explanation: "Setup time is the interval before the edge during which data must already be valid.",
      },
      {
        id: "margin",
        type: "numeric",
        prompt: "A receiver needs 15 ns of setup. The sender's data is stable 22 ns before the sampling edge. How much setup margin is there, in nanoseconds?",
        unit: "ns",
        answer: 7,
        relativeTolerance: 0,
        explanation: "Available minus required = 22 - 15 = 7 ns.",
      },
      {
        id: "worst-case",
        type: "single-choice",
        prompt: "Why should a timing check use the datasheet's guaranteed worst case instead of a typical value?",
        options: [
          { id: "a", text: "Typical values are not guaranteed over supply voltage, temperature and part variation" },
          { id: "b", text: "Typical values are always too pessimistic" },
          { id: "c", text: "Worst-case values are easier to measure" },
        ],
        correctOptionId: "a",
        explanation: "Only the guaranteed limits hold for every part under all rated conditions; typical numbers describe one part at one condition.",
      },
    ],
  },
};
