import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const measuringAmplitudeTimeAndFrequency: LessonContent = {
  slug: "measuring-amplitude-time-and-frequency",
  title: "Measuring amplitude, time and frequency",
  summary: "Turning a trace into numbers: peak-to-peak and RMS amplitude, period and frequency, duty cycle, and the difference between a cursor measurement and the scope's automatic one.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Measure amplitude, period, frequency and duty cycle from a trace.",
    "Convert between peak, peak-to-peak and RMS values for a sine wave.",
    "Explain when to trust an automatic measurement and when to use cursors.",
  ],
  prerequisites: ["oscilloscope-controls-and-triggering"],
  blocks: [
    { type: "heading", text: "From grid to number" },
    {
      type: "key-terms",
      terms: [
        { term: "Peak-to-peak", meaning: "The difference between the highest and lowest values of a waveform." },
        { term: "Peak", meaning: "The largest magnitude above zero, or the amplitude of a sine wave measured from its centre." },
        { term: "RMS", meaning: "Root mean square: the equivalent DC value that would deliver the same power to a resistor." },
        { term: "Period", meaning: "The time for one complete cycle." },
        { term: "Frequency", meaning: "Cycles per second, the reciprocal of the period." },
        { term: "Duty cycle", meaning: "The fraction of a period that a pulse is high." },
        { term: "Cursor", meaning: "A movable marker on the screen used to read a time or voltage difference." },
      ],
    },
    {
      type: "paragraph",
      text: "A scope screen is a grid. The vertical scale says how many volts each division represents and the timebase says how many seconds each horizontal division represents. Reading a trace by hand means counting divisions and multiplying, which is slower but always available. Cursors do the same job with two movable markers, and automatic measurements run an algorithm over the captured samples. All three answer the same questions, and they disagree most often when the signal is noisy or the trace is clipped.",
    },
    {
      type: "table",
      caption: "Which amplitude to quote",
      headers: ["Measure", "Definition", "Use it for"],
      rows: [
        ["Peak", "Maximum value measured from the waveform's centre", "Component voltage ratings and signal swing"],
        ["Peak-to-peak", "Maximum minus minimum", "Digital signal levels and ripple on a rail"],
        ["RMS", "Square root of the mean of the squared samples", "Power, heating and AC voltage specifications"],
        ["Average", "Mean value over a whole number of cycles", "A DC level with ripple on top"],
      ],
    },
    {
      type: "paragraph",
      text: "For a sine wave the three amplitude measures are related by fixed factors. Peak-to-peak is twice the peak, and RMS is the peak divided by the square root of two, about 0.707. Those factors apply only to a pure sine wave. A square wave has an RMS equal to its peak, and a pulse has an RMS that depends on its duty cycle, which is why a meter that assumes a sine wave can be badly wrong on a digital rail.",
    },
    {
      type: "paragraph",
      text: "The RMS value is the one that matches heating. A resistor fed a sine wave of 2.12 V RMS gets as hot as it would from a steady 2.12 V DC, even though the sine reaches 3 V and swings to -3 V. The factor of 1.414 comes from averaging the square of a sine over a cycle: the square spends its time between zero and the peak squared, and its average is half the peak squared, so the square root of that average is the peak divided by 1.414. A multimeter set to AC volts displays this value, which is why its reading on a distorted waveform can differ from what a scope's RMS measurement reports.",
    },
    {
      type: "equation",
      expression: "f = 1 / T",
      description: "Frequency is the reciprocal of the period.",
      inWords: "The number of cycles per second is one divided by the number of seconds in one cycle.",
      variables: [
        { symbol: "f", meaning: "Frequency", unit: "Hz" },
        { symbol: "T", meaning: "Period", unit: "s" },
      ],
    },
    {
      type: "equation",
      expression: "V_rms = V_peak / sqrt(2)",
      description: "The RMS value of a sine wave in terms of its peak value.",
      inWords: "For a sine wave, the RMS voltage is the peak divided by about 1.414.",
      variables: [
        { symbol: "V_rms", meaning: "Root mean square voltage", unit: "V" },
        { symbol: "V_peak", meaning: "Peak voltage from the centre", unit: "V" },
      ],
    },
    {
      type: "paragraph",
      text: "Duty cycle needs a consistent definition. For a positive pulse, it is the high time divided by the period; an inverted signal has the same duty cycle measured on its low time, so state which you mean. On a switching regulator or a PWM output, the duty cycle carries the information, and a scope's automatic duty measurement is usually reliable as long as the thresholds are set sensibly.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Automatic measurements have settings too",
      text: "A scope decides where a pulse starts and ends using a threshold, often 50 percent of the signal's amplitude. Hysteresis, noise and a slow edge can make it count extra transitions. If an automatic frequency reading looks wrong, check the threshold and the measurement window before doubting the circuit.",
    },
    {
      type: "reasoning",
      title: "Reading a sine wave from the grid",
      points: [
        { claim: "Read the peak-to-peak height in divisions.", explanation: "Multiply by volts per division to get the peak-to-peak voltage." },
        { claim: "Halve it for the peak, then divide by the square root of two for RMS.", explanation: "These factors are exact for a sine wave and wrong for other shapes." },
        { claim: "Read the period in divisions and invert it.", explanation: "Multiply the horizontal divisions by the timebase to get the period, then take the reciprocal for frequency." },
      ],
    },
    {
      type: "worked-example",
      title: "A 6 V peak-to-peak sine wave",
      problem: "A sine wave is 6 V peak to peak and has a period of 20 microseconds. What are its peak, RMS and frequency?",
      steps: [
        "Peak = peak-to-peak / 2 = 6 V / 2 = 3 V.",
        "RMS = peak / sqrt(2) = 3 V / 1.414 = 2.12 V.",
        "Period T = 20 us = 20 x 10^-6 s.",
        "Frequency f = 1 / T = 1 / (20 x 10^-6 s) = 50000 Hz = 50 kHz.",
      ],
      answer: "Peak 3 V, RMS about 2.12 V, frequency 50 kHz. These factors hold because the waveform is a sine; a square wave of the same peak would have an RMS of 3 V.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Measure the thing that matters",
      text: "For a digital bus, measure the high and low levels and the edge positions, not the RMS. For a power rail, measure the DC average and the peak-to-peak ripple separately. For an audio signal, RMS is the number that relates to loudness and heating. Choosing the wrong measure is a common source of arguments that are really definition problems.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Multiply divisions by the scale to read volts and time from the grid.",
        "Peak-to-peak, peak and RMS are related by fixed factors only for a sine wave.",
        "Frequency is the reciprocal of the period.",
        "Automatic measurements depend on thresholds and window settings, so check them when a reading looks wrong.",
      ],
    },
  ],
  resources: [ref.sigrok, ref.flukeDmm, ref.harrisDigital],
  assessment: {
    title: "Checkpoint: scope measurements",
    passingPercent: 67,
    questions: [
      {
        id: "rms",
        type: "numeric",
        prompt: "A sine wave has a peak of 10 V. What is its RMS voltage? Give your answer to one decimal place.",
        unit: "V",
        answer: 7.1,
        relativeTolerance: 0.01,
        explanation: "10 / sqrt(2) = 7.07 V, which rounds to 7.1 V.",
      },
      {
        id: "frequency",
        type: "numeric",
        prompt: "A waveform has a period of 4 microseconds. What is its frequency in kHz?",
        unit: "kHz",
        answer: 250,
        relativeTolerance: 0.01,
        explanation: "1 / 4e-6 = 250000 Hz = 250 kHz.",
      },
      {
        id: "square-rms",
        type: "single-choice",
        prompt: "A square wave switches between 0 V and 5 V with a 50 percent duty cycle. What is its RMS voltage?",
        options: [
          { id: "a", text: "2.5 V" },
          { id: "b", text: "3.54 V" },
          { id: "c", text: "5 V" },
        ],
        correctOptionId: "b",
        explanation: "Equal time at 0 V and 5 V gives a mean square of (0 + 25) / 2 = 12.5 V squared, so the RMS is the square root of 12.5, about 3.54 V.",
      },
      {
        id: "duty",
        type: "numeric",
        prompt: "A pulse is high for 1.5 ms in a 5 ms period. What is its duty cycle, in percent?",
        unit: "%",
        answer: 30,
        relativeTolerance: 0,
        explanation: "1.5 / 5 = 0.3, or 30 percent.",
      },
    ],
  },
};
