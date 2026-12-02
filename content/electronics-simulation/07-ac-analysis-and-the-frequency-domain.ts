import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const acAnalysisAndTheFrequencyDomain: LessonContent = {
  slug: "ac-analysis-and-the-frequency-domain",
  title: "AC analysis and the frequency domain",
  summary: "Gain, phase and the Bode plot: how a linearised run answers stability questions that a transient cannot.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Read a Bode plot for cutoff frequency and gain margin.",
    "Explain why phase matters as much as gain in a feedback loop.",
  ],
  prerequisites: ["the-spice-family-and-its-analyses"],
  blocks: [
    { type: "heading", text: "The circuit at one operating point, across frequency" },
    {
      type: "key-terms",
      terms: [
        { term: "Small-signal model", meaning: "The linear approximation of a device around one operating point, used by the AC run." },
        { term: "Bode plot", meaning: "Two graphs of the same sweep: gain against frequency and phase against frequency." },
        { term: "dB", meaning: "A logarithmic ratio, where 20 dB is a factor of ten in voltage and 3 dB is about half the power." },
        { term: "Phase", meaning: "How far the output lags or leads the input at each frequency, in degrees." },
        { term: "Cutoff frequency", meaning: "The frequency where a filter's output falls to 0.707 of its passband value, or 3 dB down." },
        { term: "Gain margin", meaning: "How much the loop gain could rise before the loop becomes unstable at the frequency where phase reaches 180 degrees." },
      ],
    },
    {
      type: "paragraph",
      text: "An AC run replaces every nonlinear part with a linear model at its operating point, then sweeps a small sine through the circuit and reports gain and phase at each frequency. That makes it the right tool for filters, for amplifier bandwidth and for feedback stability. Gain alone is not enough: feedback rotates the phase, and when the lag reaches 180 degrees at a frequency where the gain is still above one, the loop reinforces its own error and oscillates. The Bode plot shows both curves against the same axis, which is why it is read as a pair.",
    },
    {
      type: "reasoning",
      title: "Reading the pair, not the curve",
      points: [
        { claim: "Find the crossing, then read the margin.", explanation: "Locate where the phase reaches 180 degrees and read how far the gain is below 0 dB there." },
        { claim: "A cutoff is a definition, not a cliff.", explanation: "At the cutoff the output is still 0.707 of its passband value, falling at 20 dB per decade for a first-order section." },
      ],
    },
    {
      type: "worked-example",
      title: "A filter's corner and its stopband",
      problem:
        "A first-order RC low-pass has a 1 kΩ resistor and a 100 nF capacitor. What is its cutoff frequency, and what is the gain one decade above it?",
      steps: [
        "The cutoff is 1 / (2π R C) = 1 / (2π x 1000 x 100 x 10^-9) = 1.59 kHz.",
        "One decade above, a first-order section is 20 dB down, which is a gain of 0.1.",
      ],
      answer:
        "About 1.6 kHz, with a gain of 0.1 at 16 kHz. The slope continues at 20 dB per decade, which is why a single RC section is a gentle filter.",
    },
  ],
  resources: [ref.ngspice, ref.sedraSmith],
  assessment: {
    title: "Checkpoint: AC analysis",
    passingPercent: 67,
    questions: [
      {
        id: "cutoff",
        type: "single-choice",
        prompt: "What is true at a first-order filter's cutoff frequency?",
        options: [
          { id: "a", text: "The output is 0.707 of its passband value, 3 dB down" },
          { id: "b", text: "The output is zero" },
          { id: "c", text: "The phase is zero" },
        ],
        correctOptionId: "a",
        explanation: "The cutoff is defined at the 3 dB point, and the phase there is about 45 degrees.",
      },
      {
        id: "phase",
        type: "single-choice",
        prompt: "Why can a loop with gain below 1 still oscillate?",
        options: [
          { id: "a", text: "Feedback adds phase lag, and at 180 degrees a gain above 1 in the loop reinforces the error" },
          { id: "b", text: "Gain below 1 always oscillates" },
          { id: "c", text: "Phase never affects stability" },
        ],
        correctOptionId: "a",
        explanation: "Stability depends on both curves; the dangerous point is 180 degrees of lag with loop gain still above one.",
      },
    ],
  },
};
