import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const synchronousAndAsynchronousLinks: LessonContent = {
  slug: "synchronous-and-asynchronous-links",
  title: "Synchronous and asynchronous serial links",
  summary: "How serial links send bits one after another, why some carry their own clock and some rely on agreed timing, and what that choice costs in wires, pins and tolerance.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain the difference between a serial and a parallel link.",
    "Describe how a synchronous link differs from an asynchronous one.",
    "Count the wires a set of point-to-point links needs and compare it with a shared bus.",
  ],
  prerequisites: ["digital-signals-and-timing"],
  blocks: [
    { type: "heading", text: "One bit at a time" },
    {
      type: "key-terms",
      terms: [
        { term: "Serial link", meaning: "A connection that sends the bits of a value one after another on a small number of wires." },
        { term: "Parallel link", meaning: "A connection that sends several bits at the same time, one bit per wire." },
        { term: "Synchronous", meaning: "The receiver is told when to sample by a separate clock line sent with the data." },
        { term: "Asynchronous", meaning: "There is no clock line; both ends agree on the bit rate in advance and the receiver re-synchronises on every frame." },
        { term: "Controller and target", meaning: "The device that starts a transfer and the device that answers it. Older texts call them master and slave." },
        { term: "Point-to-point", meaning: "A link with exactly two devices on it, so every wire belongs to that pair alone." },
      ],
    },
    {
      type: "paragraph",
      text: "A serial link sends one bit at a time. A parallel link sends eight or sixteen bits side by side. Parallel sounds faster, and for a short link inside one chip it is, but it needs one wire per bit and every wire must arrive at the same moment. On a cable, the wires have slightly different lengths and capacitances, so the bits start to arrive at different times (skew). Serial links avoid that problem: there is only one data path, so there is nothing to skew against, and fewer wires mean cheaper cables and more room on a connector.",
    },
    {
      type: "table",
      caption: "The two kinds of serial link compared",
      headers: ["Property", "Asynchronous", "Synchronous"],
      rows: [
        ["Clock wire", "None", "One, or the clock is encoded in the data"],
        ["Typical wires", "Data out, data in, ground", "Clock, data out, data in, ground"],
        ["How the receiver times bits", "Restarts on the start edge of each frame", "Samples on clock edges"],
        ["Tolerance to a rate mismatch", "A few percent, because errors build within one short frame", "Much smaller, because every bit is retimed"],
        ["Typical speed", "Up to a few Mbit/s", "Tens to hundreds of Mbit/s"],
        ["Examples", "UART, RS-232, RS-485, LIN", "SPI, I2C, USB, Ethernet, CAN (bit-stuffed)"],
      ],
    },
    { type: "heading", text: "Why a clock changes everything" },
    {
      type: "paragraph",
      text: "An asynchronous receiver has no idea when the next bit will arrive. It watches for the falling edge that marks the start of a frame, waits one and a half bit times to reach the middle of the first data bit, and then samples once per bit time. If the sender's clock is slightly fast or slow, each sample drifts further from the middle of its bit. After ten bits the error has grown ten times, which is why an asynchronous link only tolerates a mismatch of a few percent and why frames are kept short.",
    },
    {
      type: "paragraph",
      text: "A synchronous link sends a clock alongside the data. The receiver samples when the clock says so, so a small frequency difference does not accumulate: the sender and receiver can even run from unrelated oscillators as long as the receiver's sampling point stays inside the data window for one bit. The price is an extra wire and, on a bus, a more careful design because the clock has to reach every device with an acceptable delay.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Encoded clocks are still synchronous",
      text: "USB, Ethernet and CAN have no visible clock wire, yet they are synchronous in the electrical sense: the receiver recovers the timing from the transitions in the data itself. The distinction that matters is whether the receiver retimes every bit from the signal, not whether a separate clock line exists.",
    },
    { type: "heading", text: "Point-to-point links and shared buses" },
    {
      type: "paragraph",
      text: "A UART link joins exactly two devices: one transmits while the other receives, and the pair can also talk in both directions at once using two data wires. That is simple and tolerant, but it does not scale. Ten devices that must all talk to one controller need ten UARTs, or a bus with addresses or chip-select lines. I2C and SPI are bus designs: several devices share the clock line and the data lines, and the controller chooses a target by sending its address (I2C) or by pulling its chip-select line low (SPI).",
    },
    {
      type: "reasoning",
      title: "Counting wires before choosing a bus",
      points: [
        { claim: "A point-to-point asynchronous link needs one wire in each direction, plus a ground return.", explanation: "TX of one device goes to RX of the other, RX goes back to TX, and both ends must share a ground reference." },
        { claim: "A shared bus needs one set of wires regardless of how many devices join it.", explanation: "The wires run past every device and each device taps onto them." },
        { claim: "The comparison is not only wire count.", explanation: "A bus adds addressing, arbitration and the risk that one faulty device holds the bus low, so a point-to-point link can still be the better engineering choice for two devices." },
      ],
    },
    {
      type: "worked-example",
      title: "Wiring four sensors",
      problem: "A controller must read four sensors. Each sensor has a UART that can send and receive. Compare the signal wires needed for four separate UART links with a single two-wire I2C bus.",
      steps: [
        "One UART link uses two signal wires: controller TX to sensor RX, and controller RX to sensor TX.",
        "Four separate links therefore use 4 x 2 = 8 signal wires, and every link also needs a ground return, although all four can share one ground wire.",
        "A two-wire I2C bus uses SCL and SDA for all four sensors, plus the same shared ground.",
        "So the bus saves 6 signal wires and 6 controller pins, at the cost of addressing and of sharing one bus bandwidth between the four sensors.",
      ],
      answer: "Four UART links need 8 signal wires; one I2C bus needs 2. The bus wins on wiring, the UARTs win on simplicity and on bandwidth per sensor.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "A ground wire is part of the link",
      text: "Two devices that exchange signals must share a ground reference. Without it, the receiver measures against an unknown voltage and the bits become unreliable, sometimes only when a motor or a relay switches nearby. Keep these experiments in low-voltage, current-limited territory, and never connect a bench circuit to mains wiring.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Serial links trade speed for fewer wires and better tolerance of cable length.",
        "Asynchronous links re-synchronise on every frame, so their clock mismatch must stay within a few percent.",
        "Synchronous links carry or recover a clock, so they can run much faster.",
        "Point-to-point links are simple; buses share wires but add addressing and arbitration.",
      ],
    },
  ],
  resources: [ref.sparkfunSerial, ref.kernelSerial, ref.harrisDigital],
  assessment: {
    title: "Checkpoint: serial link basics",
    passingPercent: 67,
    questions: [
      {
        id: "clock",
        type: "single-choice",
        prompt: "Which kind of link sends a separate clock signal alongside the data?",
        options: [
          { id: "a", text: "A synchronous link" },
          { id: "b", text: "An asynchronous link" },
          { id: "c", text: "Both always send a clock" },
        ],
        correctOptionId: "a",
        explanation: "Synchronous links carry a clock (or recover it from the data); asynchronous links agree on a rate and re-synchronise on each frame.",
      },
      {
        id: "wires",
        type: "numeric",
        prompt: "Five sensors are each wired to a controller by a separate UART link. How many signal wires (TX and RX only, not ground) does that need?",
        unit: "wires",
        answer: 10,
        relativeTolerance: 0,
        explanation: "Each link needs 2 signal wires, so 5 x 2 = 10.",
      },
      {
        id: "sample",
        type: "single-choice",
        prompt: "Where does an asynchronous UART receiver sample each data bit?",
        options: [
          { id: "a", text: "At the middle of the bit" },
          { id: "b", text: "At the rising edge that starts the bit" },
          { id: "c", text: "At the end of the stop bit" },
        ],
        correctOptionId: "a",
        explanation: "Sampling in the middle gives the most margin against a small clock mismatch and against noise on the edges.",
      },
      {
        id: "advantages",
        type: "multiple-choice",
        prompt: "Which of these are advantages of a serial link over a parallel one?",
        options: [
          { id: "a", text: "Fewer wires and connector pins" },
          { id: "b", text: "No skew between bit lanes" },
          { id: "c", text: "It always transfers a byte in less time" },
        ],
        correctOptionIds: ["a", "b"],
        explanation: "Serial links use fewer wires and have only one data path, so there is no lane-to-lane skew. They usually take longer per byte, not less.",
      },
    ],
  },
};
