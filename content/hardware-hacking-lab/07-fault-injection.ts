import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const faultInjection: LessonContent = {
  slug: "fault-injection",
  title: "Fault injection",
  summary: "A short disturbance at the right instant, and how a glitch window and a success rate turn it into a result.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Describe a voltage or clock glitch in terms of timing and amplitude.",
    "Explain why a narrow window with a low success rate is a better finding than a wide one.",
  ],
  prerequisites: ["fault-injection-in-concept"],
  blocks: [
    { type: "heading", text: "One instant, one instruction" },
    {
      type: "key-terms",
      terms: [
        { term: "Fault injection", meaning: "Deliberately disturbing a device's power, clock or environment so it makes a mistake." },
        { term: "Voltage glitch", meaning: "A brief dip or spike on the supply that makes a circuit misbehave." },
        { term: "Clock glitch", meaning: "A shortened or extra clock edge that pushes logic past its timing margin." },
        { term: "Crowbar", meaning: "A transistor that briefly shorts the supply to create a fast, deep dip." },
        { term: "Glitch window", meaning: "The range of delays and widths over which the disturbance produces the target effect." },
        { term: "Success rate", meaning: "How often an attempt produces the effect, measured over many tries." },
      ],
    },
    {
      type: "paragraph",
      text: "A glitch is defined by when it happens and how long it lasts. Too early and the processor has not reached the check; too late and the decision is already made. The window is the set of timings that work, and its width tells you how precisely the effect depends on execution. A narrow window points at one instruction and a real mechanism. A wide window usually means the disturbance is simply crashing the chip and the reset is being mistaken for a bypass.",
    },
    {
      type: "reasoning",
      title: "Read the window, not just the win",
      points: [
        { claim: "Precision is evidence.", explanation: "A 200 ns window implies a specific moment in the code, which can be checked against the disassembly." },
        { claim: "A crash is not a bypass.", explanation: "If the device resets and the check disappears because nothing ran, no security boundary was crossed." },
      ],
    },
    {
      type: "worked-example",
      title: "Three successes in a thousand",
      problem:
        "A sweep from 0 to 10 µs finds the target effect only between 4.20 and 4.40 µs, and it works in 3 of 1000 attempts. What does that suggest, and what must be done before calling it a finding?",
      steps: [
        "The 200 ns window is narrow, so the effect depends on one specific moment in execution.",
        "A 0.3 per cent success rate needs many attempts and a check that the device did not simply reset.",
      ],
      answer:
        "A precise, real effect with a low success rate. Repeat it on a second unit of the same revision and confirm the code path changed rather than the device crashing.",
    },
  ],
  resources: [ref.chipwhisperer, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: fault injection",
    passingPercent: 67,
    questions: [
      {
        id: "window",
        type: "single-choice",
        prompt: "What does a narrow glitch window suggest?",
        options: [
          { id: "a", text: "The effect depends on one precise moment in execution" },
          { id: "b", text: "The device is immune" },
          { id: "c", text: "The supply is too strong" },
        ],
        correctOptionId: "a",
        explanation: "Narrow windows point at a specific instruction and mechanism.",
      },
      {
        id: "crash",
        type: "single-choice",
        prompt: "Why is a device reset not a bypass?",
        options: [
          { id: "a", text: "Nothing ran, so no check was passed" },
          { id: "b", text: "Resets erase the firmware" },
          { id: "c", text: "The debug port stays locked" },
        ],
        correctOptionId: "a",
        explanation: "A crash skips the work rather than defeating the check.",
      },
    ],
  },
};
