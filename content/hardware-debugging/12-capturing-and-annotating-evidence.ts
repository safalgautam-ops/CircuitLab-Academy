import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const capturingAndAnnotatingEvidence: LessonContent = {
  slug: "capturing-and-annotating-evidence",
  title: "Capturing and annotating evidence",
  summary: "How to record a measurement so someone else can check it: raw data, settings, annotations, naming, redaction and storage size.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Record a capture with everything needed to reproduce it.",
    "Annotate a capture without destroying the raw data.",
    "Estimate capture storage and choose what to keep.",
  ],
  prerequisites: ["protocol-decoders-in-practice", "keeping-a-lab-notebook"],
  blocks: [
    { type: "heading", text: "A picture is not evidence on its own" },
    {
      type: "key-terms",
      terms: [
        { term: "Raw capture", meaning: "The original samples and channel settings, from which any view can be recreated." },
        { term: "Annotation", meaning: "Labels, cursors and notes added to explain a capture." },
        { term: "Metadata", meaning: "The settings and context stored with a capture: rate, threshold, probe, firmware, date." },
        { term: "Export", meaning: "Saving a capture in a format another tool can read." },
        { term: "Hash", meaning: "A short fingerprint of a file, used to show that it has not changed." },
        { term: "Redaction", meaning: "Removing sensitive values from a capture before sharing it." },
      ],
    },
    {
      type: "paragraph",
      text: "A screenshot of a decoder window is a claim. A raw capture with its settings is evidence. The difference matters when a colleague, a reviewer or a future version of you needs to check the conclusion. Most analyser software can save the raw samples along with the channel configuration, and that file can be reopened and re-decoded with different settings. A screenshot cannot.",
    },
    {
      type: "table",
      caption: "What to keep with every capture",
      headers: ["Item", "Example", "Why"],
      rows: [
        ["Instrument and settings", "8 channels, 10 MS/s, 3.3 V threshold, 2 s window", "Without them the capture cannot be interpreted"],
        ["Probe and ground", "Spring ground on J4 pin 2", "Ground path changes high-speed results"],
        ["Target and firmware", "Pico 2 W, commit a1b2c3d, 3.3 V supply", "The same code and board must be identified"],
        ["Trigger", "Timeout on SCL low for more than 5 ms", "The trigger defines what the capture proves"],
        ["Raw file", "boot-failure-2026-12-24.sal", "Allows re-decoding and re-measurement"],
        ["Annotation", "Cursors at the stall and the recovery", "Makes the point without altering the data"],
      ],
    },
    {
      type: "paragraph",
      text: "Annotate a copy, not the original. Cursors, labels and highlights are interpretations, and an original with no marks is the reference that settles disagreements. Keep the raw file, export a decoded view and a screenshot for the report, and state in the report which one is the source. If a sensitive value, such as a key or a serial number, appears in the capture, redact it in the shared copy and say that it was redacted, rather than editing the original.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Captures can contain secrets",
      text: "A bus capture of a device booting may include keys, passwords or identifiers written to flash or sent over a debug console. Treat captures as sensitive by default, store them with the same care as the device's firmware, and redact before sharing outside the team.",
    },
    { type: "heading", text: "Storage adds up" },
    {
      type: "paragraph",
      text: "Logic captures are large because they store a sample per channel per time step. The size is the sample rate times the duration times the channels times the bytes per sample, before any compression. A capture that seemed short at design time can turn out to be hundreds of megabytes, which is why deep captures are usually narrowed by a trigger rather than recorded continuously.",
    },
    {
      type: "paragraph",
      text: "Compression helps when the bus is idle most of the time, which is common. It helps much less on a busy bus with random data. If storage is a problem, the first lever is the window, the second is the channel count, and the third is the sample rate. Reducing the sample rate below the point where the event is visible is not an option, so a trigger plus a shorter window is almost always better than a slow, long capture.",
    },
    {
      type: "reasoning",
      title: "Sizing the evidence file",
      points: [
        { claim: "Multiply rate by duration.", explanation: "That gives samples per channel." },
        { claim: "Multiply by channels and bytes per sample.", explanation: "One byte per sample per channel is typical for an 8-channel capture." },
        { claim: "Compare with what you can store and share.", explanation: "If the file is too large, shorten the window or trigger instead of lowering the rate blindly." },
      ],
    },
    {
      type: "worked-example",
      title: "A two-channel, 30 second capture",
      problem: "You record 2 channels at 10 MS/s for 30 seconds, with one byte per sample. How large is the raw file before compression?",
      steps: [
        "Samples per channel = 10,000,000 x 30 = 300,000,000.",
        "For 2 channels: 2 x 300,000,000 = 600,000,000 samples.",
        "At one byte per sample that is 600,000,000 bytes.",
        "Convert: 600 MB, or about 0.6 GB, before any compression.",
      ],
      answer: "About 600 MB. A trigger that captures only the failing transaction would reduce this to a few megabytes and be easier to review.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Name files so they sort and explain",
      text: "Use a name that includes the date, the board, the symptom and the settings, such as 2026-12-24-pico2w-boot-stall-10msps.sal. A folder of captures named capture1, capture2 and capture3 is a folder of questions.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Keep the raw capture and its settings; a screenshot alone is a claim, not evidence.",
        "Record instrument, probe, target, firmware and trigger with every capture.",
        "Annotate a copy and preserve the unmarked original.",
        "Captures can contain secrets, so store and redact them carefully.",
      ],
    },
  ],
  resources: [ref.sigrok, ref.saleaeSupport, ref.armDebug],
  assessment: {
    title: "Checkpoint: capture evidence",
    passingPercent: 67,
    questions: [
      {
        id: "raw",
        type: "single-choice",
        prompt: "Why keep the raw capture instead of only a screenshot?",
        options: [
          { id: "a", text: "It can be reopened, re-decoded and re-measured later" },
          { id: "b", text: "It is always smaller" },
          { id: "c", text: "It hides sensitive data" },
        ],
        correctOptionId: "a",
        explanation: "Raw samples plus settings let another person check the conclusion independently.",
      },
      {
        id: "size",
        type: "numeric",
        prompt: "Two channels at 5 MS/s for 20 seconds, one byte per sample. How many megabytes is the raw file?",
        unit: "MB",
        answer: 200,
        relativeTolerance: 0.01,
        explanation: "5,000,000 x 20 = 100,000,000 samples per channel; times 2 channels is 200,000,000 bytes, or 200 MB.",
      },
      {
        id: "annotate",
        type: "single-choice",
        prompt: "How should annotations be applied?",
        options: [
          { id: "a", text: "To a copy, leaving the original unmarked" },
          { id: "b", text: "To the original, so there is one file" },
          { id: "c", text: "Only after deleting the raw data" },
        ],
        correctOptionId: "a",
        explanation: "The original stays as the reference; annotations are an interpretation on a copy.",
      },
      {
        id: "secrets",
        type: "single-choice",
        prompt: "A capture contains a key written to flash. What should you do before sharing it?",
        options: [
          { id: "a", text: "Redact the value in the shared copy and note that it was redacted" },
          { id: "b", text: "Share it unchanged because captures are public" },
          { id: "c", text: "Delete the whole capture" },
        ],
        correctOptionId: "a",
        explanation: "Captures can contain secrets; redact the shared copy while preserving the original securely.",
      },
    ],
  },
};
