import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const digitalSignalsAndTiming: LessonContent = {
  slug: "digital-signals-and-timing",
  title: "Digital signals and timing",
  summary: "Frequency, period, duty cycle and rise time: the vocabulary you need to read a logic analyser or oscilloscope.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Relate frequency, period and duty cycle of a square wave.",
    "Explain rise time and why a pull-up resistor and wire capacitance limit signal speed.",
    "Work out bit times for serial signals such as UART.",
  ],
  prerequisites: ["capacitors-and-rc-circuits"],
  blocks: [
    {
      type: "paragraph",
      text: "A digital signal switches between two voltages that stand for 0 and 1. On paper it is a perfect square wave. On a real board it takes time to rise and fall, it can ring, and it can pick up noise. Knowing a few timing terms lets you read what your instruments show and work out what a signal is doing.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Frequency (f)", meaning: "How many times a signal repeats each second. Measured in hertz (Hz): 1 kHz is 1000 times a second." },
        { term: "Period (T)", meaning: "The time one full cycle takes. T = 1/f." },
        { term: "Duty cycle", meaning: "The fraction of each period a signal spends high, as a percentage." },
        { term: "Oscilloscope and logic analyser", meaning: "Test instruments. An oscilloscope draws the real voltage over time; a logic analyser shows only whether each signal is high or low." },
        { term: "Baud rate", meaning: "How many symbols a serial link sends per second. For simple serial links such as UART, one symbol is one bit." },
      ],
    },
    {
      type: "paragraph",
      text: "A repeating signal has a period T, the time for one full cycle, and a frequency f = 1/T, measured in hertz (Hz). A clock with a 100 µs period runs at 10 kHz. The duty cycle is the fraction of each period the signal spends high. A signal high for 25 µs of every 100 µs has a 25 % duty cycle. Changing the duty cycle while keeping the frequency fixed is called pulse-width modulation (PWM), and it is how microcontrollers dim LEDs and control motor speed.",
    },
    {
      type: "diagram",
      diagram: "pwm-duty-cycle",
      alt: "A square wave that is high for two time steps out of every eight. The high time and the full period are marked under the first cycle.",
      caption: "Duty cycle = high time / period. This signal is high for a quarter of each period, a 25 % duty cycle.",
    },
    { type: "heading", text: "Rise time" },
    {
      type: "paragraph",
      text: "Every wire and input has some capacitance, and whatever drives the signal has some resistance, so each edge is really an RC charging curve. Rise time is usually measured from 10 % to 90 % of the final voltage, and for an RC circuit it works out to about 2.2τ. That number comes straight from the charging equation: the curve passes 10 % at t = 0.105τ and 90 % at t = 2.303τ.",
    },
    {
      type: "reasoning",
      title: "Why pull-ups make rising edges slow",
      points: [
        { claim: "The line has capacitance.", explanation: "The wiring and every connected input store a little charge that has to be filled before the voltage can rise." },
        { claim: "Only the pull-up resistor fills it.", explanation: "On an open-drain bus nothing actively drives the line high, so each rising edge is an RC charging curve." },
        { claim: "Rise time is about 2.2τ.", explanation: "That is the time the RC curve takes to go from 10 % to 90 % of its final value." },
      ],
    },
    {
      type: "worked-example",
      title: "A slow open-drain bus",
      problem: "A bus line is pulled up through 4.7 kΩ and has about 200 pF of capacitance from its wiring and connected inputs. How long does a rising edge take?",
      steps: ["τ = RC = 4700 × 200 × 10⁻¹² ≈ 0.94 µs", "Rise time ≈ 2.2τ ≈ 2.1 µs"],
      answer: "About 2 µs. A clock trying to toggle every microsecond would never reach a clean high, so either the pull-up must be smaller or the bus slower.",
    },
    {
      type: "paragraph",
      text: "Serial protocols are defined in terms of bit time. A UART running at 115 200 baud sends one bit every 1/115 200 s, about 8.68 µs. If you capture an unknown serial line and measure the width of the shortest pulse, you can work out its baud rate this way.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Reading signals on a target",
      text: "When you probe an unknown header, these numbers tell you what you are looking at. A steady square wave suggests a clock. Bursts with pulses that are whole multiples of one bit time suggest UART. A clock line paired with a data line that changes on its edges suggests SPI or I²C. Make sure your logic analyser samples at least four to ten times faster than the fastest signal, or short pulses will be missed or misread.",
    },
    {
      type: "paragraph",
      text: "A common mistake is trusting a logic analyser's clean 0s and 1s for a signal with problems. It only shows thresholds, so a slow or noisy edge still looks perfect. When something behaves strangely, an oscilloscope shows the real analogue shape.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.rcCircuits, refs.acSources, refs.sedraSmith, tutorials.sf_pulse_width_modulation, topicVideos.yt_pFl_swR8BRo],
  assessment: {
    title: "Checkpoint: signals and timing",
    passingPercent: 75,
    questions: [
      {
        id: "frequency",
        type: "numeric",
        prompt: "A clock has a period of 100 µs. What is its frequency, in kilohertz?",
        unit: "kHz",
        answer: 10,
        relativeTolerance: 0.01,
        explanation: "f = 1/T = 1 / (100 × 10⁻⁶ s) = 10 000 Hz = 10 kHz.",
      },
      {
        id: "duty",
        type: "numeric",
        prompt: "A signal is high for 25 µs in every 100 µs period. What is its duty cycle, in percent?",
        unit: "%",
        answer: 25,
        relativeTolerance: 0.01,
        explanation: "Duty cycle = 25 / 100 = 25 %.",
      },
      {
        id: "rise",
        type: "numeric",
        prompt: "A 1 kΩ source drives a 100 pF load. What is the 10 % to 90 % rise time, in nanoseconds?",
        unit: "ns",
        answer: 220,
        relativeTolerance: 0.02,
        explanation: "τ = 1000 × 100 × 10⁻¹² = 100 ns, and rise time ≈ 2.2τ = 220 ns.",
      },
      {
        id: "bit-time",
        type: "numeric",
        prompt: "What is the bit time of a 115 200 baud UART, in microseconds?",
        unit: "µs",
        answer: 8.68,
        relativeTolerance: 0.01,
        explanation: "1 / 115 200 ≈ 8.68 × 10⁻⁶ s.",
      },
    ],
  },
};
