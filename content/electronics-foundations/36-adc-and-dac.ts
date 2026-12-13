import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const adcAndDac: LessonContent = {
  slug: "adc-and-dac",
  title: "ADCs and DACs",
  summary: "How analog voltages become numbers and back again: resolution, LSB size, sampling rate and aliasing.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Calculate an ADC's step size (LSB) and the code for a given input.",
    "Explain sampling and the Nyquist rule.",
    "Calculate a DAC's output voltage for a given code.",
  ],
  prerequisites: ["filters"],
  blocks: [
    {
      type: "paragraph",
      text: "Microcontrollers only understand numbers, but the world is analog. An analog-to-digital converter (ADC) measures a voltage and turns it into a number; a digital-to-analog converter (DAC) does the reverse. Every sensor reading a microcontroller takes goes through an ADC, so you will revisit these in the Embedded Systems path.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "ADC", meaning: "Analog-to-digital converter: turns a voltage into a binary number, called a code." },
        { term: "DAC", meaning: "Digital-to-analog converter: turns a binary number into a voltage." },
        { term: "Resolution", meaning: "How many bits the converter uses. An n-bit converter has 2ⁿ possible codes." },
        { term: "Reference voltage (V_ref)", meaning: "The voltage that corresponds to the top of the converter's range." },
        { term: "LSB", meaning: "Least significant bit: the voltage step between one code and the next, the smallest change the converter can see." },
        { term: "Sampling rate", meaning: "How many measurements per second the ADC takes." },
      ],
    },
    {
      type: "paragraph",
      text: "An ADC divides its input range into equal steps and reports which step the input falls in. A 10-bit ADC has 2¹⁰ = 1024 codes, so with a 3.3 V reference each step is about 3.22 mV. Any voltage within one step gets the same code; in the ideal model used here the ADC rounds down to the step below. That small, unavoidable rounding error is called quantization error.",
    },
    {
      type: "diagram",
      diagram: "adc-quantization",
      alt: "A graph of ADC output code against input voltage for a 3-bit ADC. The output rises in eight flat steps, like a staircase, from code 0 to code 7, while a dashed straight line shows the ideal continuous value.",
      caption: "A 3-bit ADC turns a smooth input into a staircase of eight codes. More bits make the steps smaller and the staircase closer to the straight line.",
    },
    {
      type: "equation",
      expression: "LSB ≈ V_ref / 2ⁿ      code = ⌊ V_in / V_ref × 2ⁿ ⌋, at most 2ⁿ − 1",
      description: "Step size and output code of an ideal n-bit ADC.",
      variables: [
        { symbol: "n", meaning: "number of bits", unit: "no unit" },
        { symbol: "V_ref", meaning: "reference voltage, the top of the range", unit: "volt (V)" },
        { symbol: "V_in", meaning: "input voltage", unit: "volt (V)" },
        { symbol: "⌊ ⌋", meaning: "round down to a whole number", unit: "none" },
      ],
      inWords: "One step is the reference voltage shared out among all the codes. To find the code, work out what fraction of the reference the input is, multiply by the number of codes and round down. An input at or above the reference gives the top code, 2ⁿ − 1, because there is no higher code. Some datasheets define one LSB as the range divided by 2ⁿ − 1 instead; for 10 bits or more the difference is tiny.",
    },
    {
      type: "reasoning",
      title: "Why more bits mean finer steps",
      points: [
        { claim: "Every extra bit doubles the number of codes.", explanation: "The same range is split into twice as many steps, so each step is half as big." },
        { claim: "Smaller steps mean less rounding.", explanation: "A 12-bit ADC has steps four times smaller than a 10-bit one, so it can see four times smaller changes." },
      ],
    },
    {
      type: "worked-example",
      title: "Reading an ADC",
      problem: "A 10-bit ADC with a 3.3 V reference measures 1.65 V. What is the step size and what code does it report? What step size would a 12-bit ADC have?",
      steps: ["LSB = 3.3 / 1024 ≈ 3.22 mV", "code = ⌊ 1.65 / 3.3 × 1024 ⌋ = ⌊ 512 ⌋ = 512", "12-bit LSB = 3.3 / 4096 ≈ 0.81 mV"],
      answer: "3.22 mV steps and code 512, exactly half way. A 12-bit ADC would resolve steps of about 0.81 mV.",
    },
    { type: "heading", text: "Sampling and aliasing" },
    {
      type: "paragraph",
      text: "An ADC does not watch the input continuously; it takes snapshots at a fixed rate. To capture a signal faithfully, you must sample more than twice as fast as the highest frequency in it. This is Nyquist's sampling theorem, as stated in TI's data converter guide. Sample too slowly and fast signals masquerade as slower ones that are not really there, an effect called aliasing. That is why an ADC input usually has a low-pass filter in front of it, removing frequencies too high to sample properly.",
    },
    {
      type: "paragraph",
      text: "A DAC runs the other way. An n-bit DAC divides its reference into 2ⁿ steps and outputs the voltage for the code you give it: V_out = code / 2ⁿ × V_ref. An 8-bit DAC with a 5 V reference outputs 2.5 V for code 128. The highest code, 255, gives 255/256 × 5 V ≈ 4.98 V, one step short of the reference, because there is no code 256. Microcontrollers without a DAC often fake one with PWM and an RC low-pass filter, which averages the pulses into a steady voltage.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Sampling on the attacker's side",
      text: "Oscilloscopes and logic analysers are ADCs too, and the Nyquist rule decides whether they capture what you need. A power-analysis capture or a glitch timing measurement taken at too low a sampling rate will miss short events or show aliases that are not really there. Always check that your instrument samples several times faster than the fastest thing you want to see.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.tiDataConverters, refs.sedraSmith, tutorials.sf_analog_to_digital_conversion, topicVideos.yt_mG8td8mqF3Y, topicVideos.yt_a8pPQdaNc3I],
  assessment: {
    title: "Checkpoint: ADC and DAC",
    passingPercent: 75,
    questions: [
      {
        id: "code",
        type: "numeric",
        prompt: "A 10-bit ADC with a 5 V reference measures 1 V. What code does it report?",
        unit: "",
        answer: 204,
        relativeTolerance: 0,
        explanation: "⌊ 1 / 5 × 1024 ⌋ = ⌊ 204.8 ⌋ = 204.",
      },
      {
        id: "lsb",
        type: "numeric",
        prompt: "What is the step size (LSB) of a 12-bit ADC with a 3.3 V reference, in millivolts?",
        unit: "mV",
        answer: 0.806,
        relativeTolerance: 0.01,
        explanation: "3.3 / 4096 ≈ 0.806 mV.",
      },
      {
        id: "nyquist",
        type: "numeric",
        prompt: "An audio signal contains frequencies up to 20 kHz. Above what sampling rate must you sample it, in kilohertz?",
        unit: "kHz",
        answer: 40,
        relativeTolerance: 0.01,
        explanation: "More than twice the highest frequency: 2 × 20 kHz = 40 kHz.",
      },
      {
        id: "dac",
        type: "numeric",
        prompt: "An 8-bit DAC with a 5 V reference is given code 128. What voltage does it output?",
        unit: "V",
        answer: 2.5,
        relativeTolerance: 0.01,
        explanation: "128 / 256 × 5 V = 2.5 V.",
      },
    ],
  },
};
