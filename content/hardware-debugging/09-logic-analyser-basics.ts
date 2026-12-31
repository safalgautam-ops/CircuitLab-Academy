import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const logicAnalyserBasics: LessonContent = {
  slug: "logic-analyser-basics",
  title: "Logic analysers: thresholds, sample rates and depth",
  summary: "What a logic analyser stores, how its threshold and sample rate decide what it can see, and how capture depth limits the window you can record.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Explain how a logic analyser differs from an oscilloscope.",
    "Choose a sample rate and threshold for a digital bus.",
    "Calculate the capture window from depth, rate and channel count.",
  ],
  prerequisites: ["oscilloscope-controls-and-triggering"],
  blocks: [
    { type: "heading", text: "Digital eyes" },
    {
      type: "key-terms",
      terms: [
        { term: "Logic analyser", meaning: "An instrument that records many digital lines as 1s and 0s over time and decodes the result." },
        { term: "Threshold", meaning: "The voltage that separates a recorded 1 from a recorded 0, often set per channel bank." },
        { term: "Sample rate", meaning: "How many times per second each channel is measured." },
        { term: "Depth", meaning: "The number of samples the analyser can store, which sets the capture window." },
        { term: "Channel", meaning: "One input line being recorded." },
        { term: "Protocol decoder", meaning: "Software that groups samples into bytes and frames according to a bus specification." },
        { term: "Pre-trigger buffer", meaning: "Samples kept from before the trigger event." },
      ],
    },
    {
      type: "paragraph",
      text: "An oscilloscope answers \"what does this voltage look like?\" A logic analyser answers \"what did these twelve lines do, in what order, and what do the bytes mean?\" It makes one decision per sample per channel: above the threshold is a 1, below is a 0. That simplification is what lets it record many channels for a long time at a low cost, and it is also why it cannot show you ringing, slow edges or a marginal logic level.",
    },
    {
      type: "table",
      caption: "What each instrument is for",
      headers: ["Question", "Use a scope", "Use a logic analyser"],
      rows: [
        ["Is the signal reaching a valid logic level?", "Yes", "Only if you also look at the analog view"],
        ["How many bytes were sent, in what order?", "Painful", "Yes"],
        ["Where does this I2C transaction stall?", "Sometimes", "Yes, with a decoder"],
        ["Why does this edge ring?", "Yes", "No"],
        ["What happens over two seconds across six lines?", "Rarely possible", "Yes, within the depth limit"],
      ],
    },
    {
      type: "paragraph",
      text: "The threshold must match the logic family. A 3.3 V signal recorded with a 1.8 V threshold reads high all the time; a 1.8 V signal with a 3.3 V threshold reads low. Set the threshold near the middle of the swing, or use the tool's TTL or CMOS preset that matches the target. A common mistake is to connect only the signal wires and forget ground, which leaves the threshold floating and produces a capture full of noise.",
    },
    { type: "heading", text: "Rate, depth and window" },
    {
      type: "paragraph",
      text: "The sample rate must be several times the fastest edge you need to resolve. For a 400 kHz I2C bus, a few mega-samples per second is plenty; for a 50 MHz SPI clock, you need at least a few hundred mega-samples per second to see individual bits. The depth then limits the window: samples per second times seconds gives the samples needed, and the analyser can only store its depth. Many analysers stream to a computer, which trades depth for USB bandwidth, and some use compression that works well on mostly idle buses.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Depth may be counted per channel or in total",
      text: "Some analysers quote depth as samples per channel, others as a total across all enabled channels, and some compress idle periods so the number is not a simple product. Read the tool's specification before relying on the calculation in this lesson, and confirm the window with a short test capture before trusting a long one.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Threshold is not a measurement",
      text: "The analyser records a decision, not a voltage. If the real high level is only just above the threshold, the capture may be correct while the circuit is marginal, and the same bus may fail on a cold day. When a decoded capture looks impossible, check the levels with a scope or the analyser's analog view.",
    },
    {
      type: "paragraph",
      text: "Triggering is what makes a deep capture useful. Without a trigger, a long capture is mostly idle time and the event you want may be far from the interesting part. With a trigger on the first edge, or on a pattern, the analyser stores a pre-trigger buffer and then the event, so the cause and the effect appear together.",
    },
    {
      type: "reasoning",
      title: "Sizing a capture",
      points: [
        { claim: "Decide the window you need in seconds.", explanation: "A boot sequence may take 2 s; a single I2C transaction takes under a millisecond." },
        { claim: "Multiply by the sample rate to get samples per channel.", explanation: "Ten samples per bit at 1 Mbit/s means 10 MS/s." },
        { claim: "Multiply by the number of channels and check the depth.", explanation: "Eight channels at 10 MS/s for 10 s needs 800 million samples." },
      ],
    },
    {
      type: "worked-example",
      title: "Can the analyser hold the boot log?",
      problem: "An analyser has 8 channels, 1 bit per sample per channel and a depth of 100 million samples. You want to record 8 lines at 10 MS/s for 10 seconds. Is that possible?",
      steps: [
        "Samples needed per channel = 10,000,000 x 10 = 100,000,000.",
        "The depth is 100 million samples, so one channel fits exactly.",
        "For 8 channels, the analyser needs 8 x 100,000,000 = 800,000,000 samples, which is eight times its depth.",
        "Options: reduce the rate to 1.25 MS/s, shorten the window to 1.25 s, use fewer channels, or stream to a computer.",
      ],
      answer: "Not at that rate with 8 channels. The depth is per sample across the enabled channels, so the capture must be shortened or the rate reduced.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Start slow, then speed up",
      text: "Capture a bus at a low rate first to confirm the wiring, the threshold and the decoder settings. A slow capture that decodes correctly proves the setup; only then raise the rate for timing detail. This order turns a confusing capture into a two-step check.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A logic analyser records digital decisions across many channels, not analog shape.",
        "The threshold must sit in the middle of the logic swing, and ground must be connected.",
        "Sample rate sets the timing resolution; depth sets the capture window.",
        "A trigger with pre-trigger data makes a deep capture useful.",
      ],
    },
  ],
  resources: [ref.sigrok, ref.saleaeSupport, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: logic analyser basics",
    passingPercent: 67,
    questions: [
      {
        id: "difference",
        type: "single-choice",
        prompt: "What can a logic analyser not show you?",
        options: [
          { id: "a", text: "The analog shape and ringing of a signal" },
          { id: "b", text: "The order of bytes on a bus" },
          { id: "c", text: "Long captures across many channels" },
        ],
        correctOptionId: "a",
        explanation: "It records each sample as a 1 or 0, so analog detail is lost.",
      },
      {
        id: "storage",
        type: "numeric",
        prompt: "An analyser has 8 channels and a depth of 8 million samples. At 1 MS/s, how many seconds can it record with all 8 channels enabled?",
        unit: "s",
        answer: 1,
        relativeTolerance: 0,
        explanation: "8 million samples divided by 8 channels is 1 million samples per second, which is 1 second at 1 MS/s.",
      },
      {
        id: "threshold",
        type: "single-choice",
        prompt: "A 3.3 V signal is captured with a 3.3 V threshold. What happens?",
        options: [
          { id: "a", text: "The line reads high almost all the time, because low pulses may not cross the threshold" },
          { id: "b", text: "The capture is more accurate" },
          { id: "c", text: "The sample rate doubles" },
        ],
        correctOptionId: "a",
        explanation: "The threshold must be near mid-swing, not at the top of the logic level.",
      },
      {
        id: "pretrigger",
        type: "single-choice",
        prompt: "What does a pre-trigger buffer keep?",
        options: [
          { id: "a", text: "Samples from before the trigger event" },
          { id: "b", text: "Only the trigger edge" },
          { id: "c", text: "The analyser's configuration" },
        ],
        correctOptionId: "a",
        explanation: "Pre-trigger samples show the cause that led to the event.",
      },
    ],
  },
};
