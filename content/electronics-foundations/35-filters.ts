import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const filters: LessonContent = {
  slug: "filters",
  title: "Filters",
  summary: "How a resistor and capacitor let low frequencies through and block high ones, and where the cutoff sits.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain how an RC low-pass filter works using the capacitor's reactance.",
    "Calculate the cutoff frequency f_c = 1/(2πRC).",
    "Describe high-pass filters and common uses of filters.",
  ],
  prerequisites: ["comparators"],
  blocks: [
    {
      type: "paragraph",
      text: "A filter lets some frequencies through and blocks others. The simplest is just a resistor and a capacitor, and it does a surprising amount of work: smoothing noisy sensor readings, cleaning up a signal before an ADC samples it, and removing hum from audio.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Filter", meaning: "A circuit that passes some frequencies and reduces others." },
        { term: "Low-pass filter", meaning: "Passes low frequencies and blocks high ones." },
        { term: "High-pass filter", meaning: "Passes high frequencies and blocks low ones, including steady DC." },
        { term: "Cutoff frequency (f_c)", meaning: "The frequency where the filter starts to block, defined as where the output has fallen to about 70.7 % of the input." },
      ],
    },
    {
      type: "paragraph",
      text: "Make a voltage divider from a resistor on top and a capacitor on the bottom, and take the output across the capacitor. You saw in the RLC lesson that a capacitor's reactance is huge at low frequencies and small at high ones. So at low frequencies the capacitor is like a large resistor and gets almost all the voltage; at high frequencies it is like a small one and gets almost none. Low frequencies pass, high frequencies are blocked: a low-pass filter.",
    },
    {
      type: "equation",
      expression: "f_c = 1 / (2πRC)      V_out / V_in = 1 / √(1 + (f / f_c)²)",
      description: "Cutoff frequency and response of an RC low-pass filter.",
      variables: [
        { symbol: "f_c", meaning: "cutoff frequency", unit: "hertz (Hz)" },
        { symbol: "R, C", meaning: "the resistor and capacitor", unit: "ohm (Ω), farad (F)" },
        { symbol: "f", meaning: "the signal's frequency", unit: "hertz (Hz)" },
      ],
      inWords: "The cutoff is where the capacitor's reactance equals the resistance. Well below it, almost all of the signal gets through. At the cutoff about 70.7 % gets through, which is −3 dB. Well above it, every time the frequency goes up ten times, the output drops to about a tenth. The formula assumes the source driving the filter has negligible resistance and nothing heavy is connected to its output; a source resistance adds to R, and a load changes both the cutoff and the level.",
    },
    {
      type: "diagram",
      diagram: "rc-lowpass-response",
      alt: "A graph of the percentage of the input that reaches the output against frequency, with each step on the frequency axis ten times higher than the last, from one hundredth of the cutoff to a hundred times the cutoff. The curve is flat near 100 percent at low frequencies, passes 70.7 percent at the cutoff, and falls towards zero at high frequencies.",
      caption: "An RC low-pass filter's response, plotted from the formula above. Each step to the right is ten times higher in frequency.",
    },
    {
      type: "reasoning",
      title: "Why the cutoff is at 1/(2πRC)",
      points: [
        { claim: "The cutoff is where R and X_C are equal.", explanation: "Below it the capacitor's reactance is bigger and takes most of the voltage; above it, the resistor does." },
        { claim: "Setting R = 1/(2πfC) gives the frequency.", explanation: "Solve for f and you get f_c = 1/(2πRC)." },
      ],
    },
    {
      type: "worked-example",
      title: "Designing a 1 kHz low-pass filter",
      problem: "A low-pass filter uses R = 1.6 kΩ and C = 100 nF. What is its cutoff frequency, and how much of a signal at ten times that frequency gets through?",
      steps: [
        "f_c = 1 / (2π × 1600 × 100 × 10⁻⁹) ≈ 995 Hz",
        "At 10 f_c: V_out/V_in = 1 / √(1 + 10²) ≈ 0.0995",
        "In decibels: 20 × log₁₀(0.0995) ≈ −20 dB",
      ],
      answer: "About 1 kHz cutoff. A 10 kHz signal is reduced to about a tenth, −20 dB.",
    },
    {
      type: "paragraph",
      text: "Swap the resistor and capacitor and you get a high-pass filter: the capacitor now blocks low frequencies and DC, while high frequencies pass. A capacitor in series with a signal used just to block its DC part is called a coupling capacitor. Filters with op-amps, called active filters, can have steeper cutoffs and gain, but the RC filter is where every design starts.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Filters in hardware security",
      text: "An RC low-pass filter on an ADC input is often called an anti-aliasing filter, and you will see why in the next lesson. Filters also matter when attacking: the decoupling capacitors on a chip's supply are a low-pass filter that smooths out glitches, and power-analysis setups filter their measurements to remove noise from switching regulators.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.rlcAc, refs.malvino, topicVideos.yt_OBM5T5_kgdI],
  assessment: {
    title: "Checkpoint: filters",
    passingPercent: 75,
    questions: [
      {
        id: "fc",
        type: "numeric",
        prompt: "What is the cutoff frequency of an RC low-pass filter with R = 10 kΩ and C = 10 nF, in hertz?",
        unit: "Hz",
        answer: 1592,
        relativeTolerance: 0.01,
        explanation: "f_c = 1 / (2π × 10 000 × 10 × 10⁻⁹) ≈ 1592 Hz.",
      },
      {
        id: "at-fc",
        type: "single-choice",
        prompt: "At the cutoff frequency, how much of the input reaches the output of an RC low-pass filter?",
        options: [
          { id: "707", text: "About 70.7 %, which is −3 dB" },
          { id: "50", text: "Exactly 50 %" },
          { id: "zero", text: "None of it" },
        ],
        correctOptionId: "707",
        explanation: "V_out/V_in = 1/√2 ≈ 0.707 at f = f_c.",
      },
      {
        id: "highpass",
        type: "single-choice",
        prompt: "Which kind of filter blocks steady DC?",
        options: [
          { id: "high", text: "High-pass" },
          { id: "low", text: "Low-pass" },
          { id: "neither", text: "Neither" },
        ],
        correctOptionId: "high",
        explanation: "DC is zero frequency, so a high-pass filter blocks it. That is how coupling capacitors work.",
      },
    ],
  },
};
