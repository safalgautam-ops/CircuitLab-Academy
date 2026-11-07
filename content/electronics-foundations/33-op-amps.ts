import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const opAmps: LessonContent = {
  slug: "op-amps",
  title: "Operational amplifiers",
  summary: "The two golden rules of the op-amp, and how a pair of resistors sets an amplifier's gain.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "State the ideal op-amp rules and explain what negative feedback does.",
    "Derive the gain of the inverting and non-inverting amplifiers.",
    "Explain real op-amp limits such as supply rails and gain-bandwidth.",
  ],
  prerequisites: ["analog-signals"],
  blocks: [
    {
      type: "paragraph",
      text: "An operational amplifier, or op-amp, is a chip that amplifies the difference between its two inputs by an enormous amount. On its own that gain is too large to be useful, but with two resistors and negative feedback it becomes a precise, predictable amplifier. Op-amps are in sensor circuits, audio gear and measurement instruments everywhere.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Op-amp", meaning: "An amplifier chip with two inputs, marked + (non-inverting) and − (inverting), and one output." },
        { term: "Gain", meaning: "How many times bigger the output signal is than the input." },
        { term: "Negative feedback", meaning: "Connecting part of the output back to the − input, so the op-amp corrects its own output." },
        { term: "Virtual short", meaning: "With negative feedback, an op-amp drives its output so its two inputs end up at almost exactly the same voltage." },
      ],
    },
    {
      type: "paragraph",
      text: "With negative feedback, two simple rules describe an ideal op-amp. First, no current flows into either input. Second, the output does whatever it takes to make the two inputs equal. If the − input is slightly too low, the huge gain pushes the output up, which through the feedback raises the − input, until the two match. Almost every op-amp circuit can be worked out from these two rules and Ohm's law.",
    },
    {
      type: "diagram",
      diagram: "op-amp-inverting",
      alt: "An inverting amplifier: the input V_in goes through resistor R_in to the minus input of an op-amp. Resistor R_f connects from the output back to the minus input. The plus input is connected to ground. The output is V_out.",
      caption: "The inverting amplifier. R_f feeds part of the output back to the − input; the + input sits at ground.",
    },
    {
      type: "derivation",
      title: "Gain of the inverting amplifier",
      steps: [
        { expression: "V₋ = V₊ = 0 V", reason: "Rule 2: the + input is grounded, so the − input is also held at 0 V (a virtual ground)." },
        { expression: "I = V_in / R_in", reason: "The current through R_in, from V_in to the 0 V input." },
        { expression: "I flows on through R_f", reason: "Rule 1: none of it can go into the op-amp's input." },
        { expression: "V_out = 0 − I · R_f = −V_in · R_f / R_in", reason: "The voltage drops across R_f from the 0 V point to the output." },
      ],
      result: "Inverting: V_out = −(R_f / R_in) · V_in    Non-inverting: V_out = (1 + R_f / R_g) · V_in",
    },
    {
      type: "paragraph",
      text: "The minus sign means the output is upside down: a positive input gives a negative output. If you want gain without the inversion, the non-inverting amplifier feeds the signal into the + input and puts a divider from the output to ground, with R_f between the output and the − input and R_g between the − input and ground, giving a gain of 1 + R_f/R_g. With no resistors at all, just the output wired straight to the − input, the gain is exactly 1. This voltage follower, or buffer, does not amplify, but it can drive a load without drawing current from the signal, which fixes the loading problem from the dividers lesson.",
    },
    {
      type: "reasoning",
      title: "Why the gain depends only on the resistors",
      points: [
        { claim: "The op-amp's own gain is huge and unreliable.", explanation: "It varies between parts and with temperature, so we never rely on it directly." },
        { claim: "Feedback takes control.", explanation: "Because the output always moves until the inputs match, the result is set entirely by the resistor values." },
        { claim: "So resistors set the gain precisely.", explanation: "Use accurate resistors and you get an accurate amplifier, whatever the op-amp's internal gain." },
      ],
    },
    {
      type: "worked-example",
      title: "Setting a gain",
      problem: "An inverting amplifier has R_in = 10 kΩ and R_f = 100 kΩ. What is its gain, and what is the output for a 0.2 V input?",
      steps: ["Gain = −R_f / R_in = −100 / 10 = −10", "V_out = −10 × 0.2 V = −2 V"],
      answer: "A gain of −10, giving −2 V. The op-amp must be powered from supplies that allow a negative output for this to work.",
    },
    {
      type: "paragraph",
      text: "Real op-amps have limits. The output cannot go beyond the supply voltages, and many cannot even get close to them; rail-to-rail op-amps are designed to swing nearly all the way. The gain also falls at high frequencies: the gain-bandwidth product, from the datasheet, is roughly constant, so an op-amp with a 1 MHz gain-bandwidth used at a gain of 10 has a bandwidth of roughly 100 kHz, the frequency where its gain has already fallen by 3 dB. Strictly, the gain to use here is 1 + R_f/R_in, so an inverting amplifier with a gain of −10 reaches about 91 kHz. For accurate gain, stay well below that frequency.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Op-amps on target boards",
      text: "On a device, op-amps usually condition sensor signals before an ADC reads them, or sit in current-measurement circuits. In hardware security work you will often build one yourself: a small amplifier across a shunt resistor makes the tiny voltage changes caused by a chip's power consumption large enough to capture for power analysis.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.malvino, refs.sedraSmith, topicVideos.yt_7FYHt5XviKc],
  assessment: {
    title: "Checkpoint: op-amps",
    passingPercent: 75,
    questions: [
      {
        id: "inverting",
        type: "numeric",
        prompt: "An inverting amplifier has R_in = 2.2 kΩ and R_f = 22 kΩ. What is the output for a 0.2 V input, in volts?",
        unit: "V",
        answer: -2,
        relativeTolerance: 0.01,
        explanation: "Gain = −22 / 2.2 = −10, so V_out = −10 × 0.2 = −2 V.",
      },
      {
        id: "noninverting",
        type: "numeric",
        prompt: "A non-inverting amplifier has R_f = 47 kΩ and R_g = 4.7 kΩ. What is its gain?",
        unit: "",
        answer: 11,
        relativeTolerance: 0.01,
        explanation: "Gain = 1 + 47 / 4.7 = 1 + 10 = 11.",
      },
      {
        id: "rules",
        type: "single-choice",
        prompt: "With negative feedback, an ideal op-amp adjusts its output so that…",
        options: [
          { id: "equal", text: "Its two inputs are at the same voltage" },
          { id: "zero", text: "Its output is always zero" },
          { id: "max", text: "Its output is always at the supply rail" },
        ],
        correctOptionId: "equal",
        explanation: "This is the virtual short rule, which together with “no input current” solves most op-amp circuits.",
      },
      {
        id: "gbw",
        type: "numeric",
        prompt: "An op-amp has a gain-bandwidth product of 1 MHz. Up to roughly what frequency can it provide a gain of 10, in kilohertz?",
        unit: "kHz",
        answer: 100,
        relativeTolerance: 0.01,
        explanation: "Bandwidth ≈ GBW / gain = 1 MHz / 10 = 100 kHz.",
      },
    ],
  },
};
