import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const analogSignals: LessonContent = {
  slug: "analog-signals",
  title: "Analog signals",
  summary: "Sine waves, amplitude, RMS and decibels: the language for signals that can take any value.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Describe a sine wave by its amplitude, frequency and DC offset.",
    "Derive and use V_rms = V_peak / √2.",
    "Express voltage ratios in decibels.",
  ],
  prerequisites: ["power-management"],
  blocks: [
    {
      type: "paragraph",
      text: "A digital signal is either high or low. An analog signal can take any value in between, like the voltage from a microphone, a temperature sensor or a light sensor. To work with analog signals you need a few new words for describing them, which this lesson introduces.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Analog signal", meaning: "A voltage that varies smoothly and can take any value within its range." },
        { term: "Amplitude", meaning: "How big a signal's swing is. The peak voltage V_p is measured from the middle to the top." },
        { term: "Peak-to-peak (V_pp)", meaning: "The full swing from the lowest point to the highest, twice the peak for a symmetrical wave." },
        { term: "DC offset", meaning: "A steady voltage added to a signal, which shifts the whole wave up or down." },
        { term: "RMS", meaning: "Root mean square: the steady DC voltage that would heat a resistor the same amount as the varying signal." },
      ],
    },
    {
      type: "paragraph",
      text: "The most important analog signal is the sine wave, the smooth wave that a rotating generator produces and that mains electricity follows. It is described by its amplitude, how far it swings; its frequency, how often it repeats; and any DC offset. Many real signals, from audio to radio, can be thought of as mixtures of sine waves.",
    },
    {
      type: "derivation",
      title: "Why V_rms = V_peak / √2 for a sine wave",
      steps: [
        { expression: "P(t) = v(t)² / R = V_p² sin²(ωt) / R", reason: "The power in a resistor at each instant, for a sine wave of peak V_p." },
        { expression: "average of sin²(ωt) = ½", reason: "Over a full cycle sin² and cos² have the same average, and sin² + cos² = 1, so each averages ½." },
        { expression: "P_avg = V_p² / (2R)", reason: "Average power over a cycle." },
        { expression: "V_rms² / R = V_p² / (2R)  →  V_rms = V_p / √2", reason: "Find the steady voltage that would give the same average power." },
      ],
      result: "V_rms = V_peak / √2 ≈ 0.707 × V_peak  (for sine waves only)",
    },
    {
      type: "equation",
      expression: "gain (dB) = 20 × log₁₀(V_out / V_in)",
      description: "A voltage ratio expressed in decibels.",
      variables: [
        { symbol: "V_out / V_in", meaning: "ratio of output to input voltage", unit: "no unit" },
        { symbol: "log₁₀", meaning: "the base-10 logarithm: how many times you multiply 10 to get the number", unit: "no unit" },
      ],
      inWords: "Decibels turn ratios into simple numbers that add. Ten times the voltage is +20 dB, a hundred times is +40 dB, double is about +6 dB, and half is about −6 dB. Negative decibels mean the signal got smaller. For power ratios the formula uses 10 instead of 20, because power goes with voltage squared. Half the power is therefore −3 dB, which is the same as the voltage falling to 0.707 of its value; you will meet this −3 dB point again in the filters lesson.",
    },
    {
      type: "reasoning",
      title: "Why engineers use RMS and decibels",
      points: [
        { claim: "RMS compares fairly with DC.", explanation: "A sine wave's RMS value does the same heating work as that DC voltage, so power calculations work the same way." },
        { claim: "Decibels handle huge ranges.", explanation: "Signals can differ by factors of millions; logarithms turn those into numbers like 120 dB that are easy to compare and add." },
      ],
    },
    {
      type: "worked-example",
      title: "RMS and decibels in practice",
      problem: "A sine wave peaks at 12 V. What is its RMS voltage? And if an amplifier turns 0.1 V into 1 V, what is its gain in decibels?",
      steps: ["V_rms = 12 / √2 ≈ 8.49 V", "Ratio = 1 / 0.1 = 10", "Gain = 20 × log₁₀(10) = 20 dB"],
      answer: "About 8.49 V RMS, and a gain of 20 dB.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Mains voltages are RMS",
      text: "When a country's mains is quoted as 230 V, that is the RMS value; the actual peak of the sine wave is about 325 V. Meters usually show RMS too, but cheaper ones assume a pure sine wave and can read wrong on other shapes.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Analog signals on a digital board",
      text: "Even on a purely digital board, the power rails, reset lines and every clock edge are really analog voltages. Power-analysis attacks measure the tiny analog variations in a chip's supply current, and the signals in that work are described with exactly these terms: amplitude, offset, noise and decibels.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.acSources, refs.malvino, tutorials.sf_analog_vs_digital, tutorials.sf_alternating_current_ac_vs_direct_current_dc, topicVideos.yt_ue0wtlrmCJE, topicVideos.yt_SUMecxGfw7E],
  assessment: {
    title: "Checkpoint: analog signals",
    passingPercent: 75,
    questions: [
      {
        id: "rms",
        type: "numeric",
        prompt: "A sine wave has a peak of 10 V. What is its RMS value, in volts?",
        unit: "V",
        answer: 7.07,
        relativeTolerance: 0.01,
        explanation: "V_rms = 10 / √2 ≈ 7.07 V.",
      },
      {
        id: "db",
        type: "numeric",
        prompt: "An amplifier makes a signal 100 times bigger in voltage. What is its gain, in decibels?",
        unit: "dB",
        answer: 40,
        relativeTolerance: 0.01,
        explanation: "20 × log₁₀(100) = 20 × 2 = 40 dB.",
      },
      {
        id: "half",
        type: "single-choice",
        prompt: "A filter halves a signal's voltage. What is that in decibels?",
        options: [
          { id: "minus6", text: "About −6 dB" },
          { id: "minus3", text: "−0.5 dB" },
          { id: "plus6", text: "About +6 dB" },
        ],
        correctOptionId: "minus6",
        explanation: "20 × log₁₀(0.5) ≈ −6 dB. Negative decibels mean the signal got smaller.",
      },
    ],
  },
};
