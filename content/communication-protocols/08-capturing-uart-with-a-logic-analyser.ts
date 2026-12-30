import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const capturingUartWithALogicAnalyser: LessonContent = {
  slug: "capturing-uart-with-a-logic-analyser",
  title: "Capturing UART with a logic analyser",
  summary: "Choosing a sample rate, setting a trigger, decoding frames and checking a capture against the UART rules, with the mistakes that make a good capture look like noise.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Choose a sample rate for a given baud rate and explain the rule behind it.",
    "Set up a capture on a UART line and trigger on the start of a frame.",
    "Check a decoded capture and explain common decoding errors.",
  ],
  prerequisites: ["uart-frame-format-and-settings", "reading-timing-diagrams"],
  blocks: [
    { type: "heading", text: "Sampling a signal you cannot see" },
    {
      type: "key-terms",
      terms: [
        { term: "Logic analyser", meaning: "An instrument that samples digital lines at a chosen rate and stores the levels over time." },
        { term: "Sample rate", meaning: "How many times per second the analyser measures each line." },
        { term: "Threshold", meaning: "The voltage above which the analyser records a 1 and below which it records a 0." },
        { term: "Trigger", meaning: "The condition that starts a capture, such as a falling edge on the RX line." },
        { term: "Protocol decoder", meaning: "Software that turns sampled levels into bytes, frames and fields." },
        { term: "Capture depth", meaning: "How many samples the analyser can store, which limits the capture length at a given rate." },
      ],
    },
    {
      type: "paragraph",
      text: "A logic analyser does not understand a UART; it records voltages as 0s and 1s at fixed intervals and lets software work out the rest. The sample rate must be several times the bit rate, otherwise the analyser can miss a narrow pulse entirely or place an edge in the wrong bit. A common rule is at least ten samples per bit for comfortable decoding, and eight as a practical minimum. Some tools accept four, but the decoded edges and the measured bit width become unreliable.",
    },
    {
      type: "table",
      caption: "Minimum sample rates for common baud rates",
      headers: ["Baud rate", "Bit time", "8 samples per bit", "10 samples per bit"],
      rows: [
        ["9600", "104.17 us", "76.8 kS/s", "96 kS/s"],
        ["115200", "8.68 us", "921.6 kS/s", "1.152 MS/s"],
        ["921600", "1.09 us", "7.37 MS/s", "9.22 MS/s"],
        ["3 Mbaud", "0.33 us", "24 MS/s", "30 MS/s"],
      ],
    },
    {
      type: "paragraph",
      text: "The threshold matters as much as the rate. A 3.3 V signal recorded with a 1.8 V threshold will read as a constant 1; a 1.8 V signal with a 3.3 V threshold will read as a constant 0. Set the threshold near the middle of the logic swing, or use the analyser's TTL or CMOS preset that matches the target. Check the ground clip: a missing ground gives a floating reference and a capture full of noise.",
    },
    { type: "heading", text: "Triggering on the right moment" },
    {
      type: "paragraph",
      text: "A console that prints at boot and then stays quiet is hard to capture by starting the analyser and hoping. Trigger on the falling edge of the line, which is the start bit, and set a pre-trigger buffer so the samples just before the edge are kept as well. If the analyser supports it, trigger on a pattern or on a timeout after activity, so a burst is captured as one block rather than thousands of tiny ones.",
    },
    {
      type: "paragraph",
      text: "Once decoded, check the capture against the frame rules. The line should idle high between frames. Each frame should begin with a low start bit, contain the expected number of data bits, and end with a high stop bit. A stop bit that reads low is a framing error, which usually means the decoder's baud rate does not match the signal or the target is not using the settings you assumed. A gap in the middle of a byte points to an overrun or a transmitter that was reset.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Decode, then verify by eye",
      text: "A decoder is a convenience, not an authority. Zoom in on one frame and count the bits between the start edge and the stop bit, and compare the measured bit width with 1 / baud. When the decoder and the waveform disagree, the waveform is right and a setting is wrong.",
    },
    {
      type: "reasoning",
      title: "Sizing a capture",
      points: [
        { claim: "Multiply the sample rate by the capture time.", explanation: "At 1 MS/s, ten seconds of capture needs ten million samples per channel." },
        { claim: "Multiply by the number of channels and the bytes per sample.", explanation: "A one-byte-per-sample analyser stores 10 MB for that capture; two channels double it." },
        { claim: "Check the depth limit before choosing the rate.", explanation: "A deep capture at a high rate may exceed the analyser's memory, so shorten the window or trigger on the event." },
      ],
    },
    {
      type: "worked-example",
      title: "Sizing a 115200 baud capture",
      problem: "A console runs at 115200 baud. You want ten samples per bit for two seconds on one channel, with one byte per sample. What sample rate and memory depth do you need?",
      steps: [
        "Ten samples per bit requires 10 x 115200 = 1,152,000 samples per second, so choose the next standard rate, 2 MS/s.",
        "At 2 MS/s the analyser takes 2,000,000 samples per second.",
        "For two seconds: 2,000,000 x 2 = 4,000,000 samples.",
        "With one byte per sample that is 4 MB of memory for one channel.",
      ],
      answer: "Use at least 1.152 MS/s, in practice 2 MS/s, and allow 4 MB of capture memory for two seconds on one channel.",
    },
    {
      type: "callout",
      tone: "application",
      title: "When the capture looks like noise",
      text: "Check, in this order: the ground clip is connected, the threshold matches the logic family, the sample rate is high enough, and the probe is on the pin you think it is on. Most bad captures are one of those four, not a fault in the target.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Sample at least eight to ten times faster than the bit rate.",
        "Set the threshold to the middle of the logic swing and always connect ground.",
        "Trigger on the start-bit edge with a pre-trigger buffer.",
        "Verify decoded frames by measuring a bit width and counting bits by eye.",
      ],
    },
  ],
  resources: [ref.sparkfunSerial, ref.kernelSerial, ref.harrisDigital],
  assessment: {
    title: "Checkpoint: capturing UART",
    passingPercent: 67,
    questions: [
      {
        id: "rate",
        type: "numeric",
        prompt: "What is the minimum sample rate for ten samples per bit at 115200 baud? Give your answer in samples per second.",
        unit: "S/s",
        answer: 1152000,
        relativeTolerance: 0.01,
        explanation: "10 x 115200 = 1,152,000 samples per second.",
      },
      {
        id: "threshold",
        type: "single-choice",
        prompt: "A 3.3 V signal is captured with a 3.3 V threshold. What does the capture show?",
        options: [
          { id: "a", text: "A line that never goes low, because the threshold sits at the top of the swing" },
          { id: "b", text: "A perfect frame" },
          { id: "c", text: "Twice the baud rate" },
        ],
        correctOptionId: "a",
        explanation: "With the threshold at the high level, low pulses may not cross it and the line reads as a constant 1.",
      },
      {
        id: "trigger",
        type: "single-choice",
        prompt: "Which edge marks the start of a UART frame?",
        options: [
          { id: "a", text: "The falling edge into the start bit" },
          { id: "b", text: "The rising edge of the stop bit" },
          { id: "c", text: "Any edge in the data bits" },
        ],
        correctOptionId: "a",
        explanation: "The line idles high, so the start bit is entered on a falling edge.",
      },
      {
        id: "memory",
        type: "numeric",
        prompt: "At 2 MS/s, one byte per sample, how many megabytes are needed for a four-second single-channel capture?",
        unit: "MB",
        answer: 8,
        relativeTolerance: 0.01,
        explanation: "2,000,000 x 4 = 8,000,000 samples, which is 8 MB at one byte per sample.",
      },
    ],
  },
};
