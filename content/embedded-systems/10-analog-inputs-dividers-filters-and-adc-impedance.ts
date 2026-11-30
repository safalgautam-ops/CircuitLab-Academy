import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs as ef } from "../electronics-foundations/shared";
import { ref } from "./shared";

export const analogInputs: LessonContent = {
  slug: "analog-inputs-dividers-filters-and-adc-impedance",
  title: "Analog inputs: dividers, filters and ADC impedance",
  summary: "Sensors produce voltages, and the ADC turns them into numbers. Learn how a divider scales a voltage into the ADC's range, why the source impedance and sampling time decide accuracy, how an RC filter removes noise, and how to convert a reading back into volts.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Scale a sensor voltage into the ADC's input range with a divider.",
    "Explain why a high source impedance causes inaccurate ADC readings.",
    "Convert an ADC code to volts and choose an RC filter for a sensor signal.",
  ],
  prerequisites: ["adc-light-sensor-lab", "adc-and-dac", "filters"],
  blocks: [
    { type: "heading", text: "From a voltage to a number" },
    { type: "paragraph", text: "An ADC (analog-to-digital converter) measures a voltage and returns a number called a code. On the RP2350 the ADC is 12 bits, so the code runs from 0 to 4095, and it measures against a reference voltage, usually the 3.3 V supply. The ESP32-S3 also has 12-bit ADCs. A code of 0 means the input is at ground; a code of 4095 means it is at the reference. Everything in between is proportional." },
    { type: "key-terms", terms: [
      { term: "ADC", meaning: "Analog-to-digital converter: a block that measures a voltage and returns a number." },
      { term: "Reference voltage", meaning: "The voltage that corresponds to the largest code. It sets the measurement range." },
      { term: "Resolution", meaning: "The number of bits in the code. 12 bits gives 4096 steps." },
      { term: "LSB", meaning: "Least significant bit: the voltage change represented by one step of the code." },
      { term: "Sample-and-hold", meaning: "A small capacitor inside the ADC that stores the input voltage while it is measured." },
      { term: "Source impedance", meaning: "The effective resistance of the circuit feeding the ADC. It must be low enough to charge the sample capacitor in time." },
      { term: "Anti-alias filter", meaning: "A low-pass filter before the ADC that removes frequencies too high for the sampling rate." },
      { term: "Oversampling", meaning: "Taking many samples and averaging them to reduce noise or gain resolution." },
    ] },
    { type: "heading", text: "Scaling the input" },
    { type: "paragraph", text: "The ADC can only measure between ground and its reference. A 12 V battery, a 5 V sensor or a signal that swings negative must be scaled or shifted first. A resistor divider is the simplest way to scale a positive voltage down. The divider's output must stay inside the ADC's range at the highest input, and its resistors must be small enough that the ADC can sample the result accurately." },
    { type: "equation", expression: "code = V_in / V_ref × 4096", description: "Ideal 12-bit ADC code for an input voltage.", inWords: "Divide the input voltage by the reference voltage, then multiply by 4096. Round down to the nearest whole number.", variables: [
      { symbol: "V_in", meaning: "the voltage at the ADC pin", unit: "volts (V)" },
      { symbol: "V_ref", meaning: "the ADC reference, about 3.3 V", unit: "volts (V)" },
      { symbol: "code", meaning: "the integer result, 0 to 4095", unit: "no unit" },
    ] },
    { type: "equation", expression: "V_in = code / 4096 × V_ref", description: "Converting an ADC code back to volts.", inWords: "Divide the code by 4096 and multiply by the reference voltage.", variables: [
      { symbol: "code", meaning: "the reading from the ADC", unit: "no unit" },
      { symbol: "V_ref", meaning: "the reference voltage", unit: "volts (V)" },
      { symbol: "V_in", meaning: "the measured voltage", unit: "volts (V)" },
    ] },
    { type: "reasoning", title: "How to plan an analog input", points: [
      { claim: "Work out the highest voltage the sensor can produce.", explanation: "Include the sensor's maximum output, not just its typical value." },
      { claim: "Scale it to just below the reference.", explanation: "Use a divider so the highest signal gives a code near 4095, without going over." },
      { claim: "Check the source impedance against the sampling time.", explanation: "The ADC's sample capacitor needs time to charge through the source resistance." },
    ] },
    { type: "worked-example", title: "Reading a 12 V battery" , problem: "A 12 V lead-acid battery can reach 14.4 V while charging. Scale it for a 3.3 V ADC so that 15 V gives about 3.1 V. Choose divider resistors and find the voltage per code.", steps: [
      "Target ratio = 3.1 / 15 = 0.207.",
      "Choose R2 = 20 kΩ. Then 20 / (R1 + 20) = 0.207, so R1 + 20 = 96.6, giving R1 = 76.6 kΩ.",
      "Use R1 = 75 kΩ and R2 = 20 kΩ: ratio = 20 / 95 = 0.2105, so 15 V gives 3.16 V.",
      "One code = 3.3 / 4096 = 0.000806 V at the pin. At the battery, one code = 0.000806 / 0.2105 = 0.00383 V, about 3.8 mV.",
      "The divider draws 15 / 95 kΩ = 0.158 mA at full scale, and its output resistance is 75 kΩ in parallel with 20 kΩ, about 15.8 kΩ.",
    ], answer: "R1 = 75 kΩ and R2 = 20 kΩ give 3.16 V at 15 V. Each code is about 3.8 mV at the battery. The 15.8 kΩ source resistance gives about 16 ns of settling against the ADC's 1 pF, comfortably inside the sampling window, so no buffer is needed for a battery voltage that changes slowly." },
    { type: "heading", text: "Why source impedance matters" },
    { type: "paragraph", text: "Inside the ADC, a small capacitor is connected to the pin for a short sampling window. On the RP2350 that capacitor is about 1 pF, so a 100 kΩ source charges it in about 100 ns and settles long before the sample is taken; the datasheet states that a DC input needs no buffer. A much higher resistance is where it starts to hurt: a 1 MΩ source has a one microsecond time constant, and the pin's leakage current, up to 1 µA, adds an error of about 1 V through that resistance. The cure is to lower the resistance, increase the sampling time in the ADC configuration, or put an op-amp buffer between the sensor and the pin." },
    { type: "callout", tone: "warning", title: "Do not exceed the ADC range", text: "An ADC pin is not a 5 V tolerant input. Driving it above the reference, or below ground, can damage the pin and give nonsense readings. Scale first, then measure. If the sensor can swing negative, add a bias offset and a clamp." },
    { type: "heading", text: "Filtering the signal" },
    { type: "paragraph", text: "A resistor and capacitor form a low-pass filter that smooths a signal and removes high-frequency noise. Place the resistor between the source and the ADC pin, and the capacitor from the pin to ground. The cutoff frequency is where the filter starts to reduce the signal. Choose it above the fastest change you need to follow, but well below the ADC's sampling rate so that noise and aliases are removed." },
    { type: "equation", expression: "f_c = 1 / (2 × π × R × C)", description: "Cutoff frequency of an RC low-pass filter.", inWords: "One divided by two times pi times the resistance times the capacitance.", variables: [
      { symbol: "R", meaning: "the series resistor", unit: "ohms (Ω)" },
      { symbol: "C", meaning: "the capacitor from the ADC pin to ground", unit: "farads (F)" },
      { symbol: "f_c", meaning: "the cutoff frequency, where the output is about 70 percent of the input", unit: "hertz (Hz)" },
    ] },
    { type: "reasoning", title: "Choosing a filter", points: [
      { claim: "Find the fastest real change in the signal.", explanation: "A temperature sensor changes slowly; a vibration sensor does not." },
      { claim: "Set the cutoff a few times above that rate.", explanation: "This passes the signal while rejecting much faster noise." },
      { claim: "Keep the resistor compatible with the ADC's source impedance.", explanation: "A large filter resistor slows the sampling as well as the signal." },
    ] },
    { type: "worked-example", title: "An RC filter for a light sensor", problem: "A light sensor's signal changes no faster than about 20 Hz. Choose R and C for a cutoff of 100 Hz using a 10 kΩ resistor.", steps: [
      "f_c = 1 / (2 x π x R x C), so C = 1 / (2 x π x R x f_c).",
      "C = 1 / (2 x 3.1416 x 10000 x 100) = 1.59 x 10^-7 F.",
      "That is 159 nF, so use the standard value 150 nF or 220 nF.",
      "With 150 nF the cutoff is 1 / (2 x 3.1416 x 10000 x 150 x 10^-9) = 106 Hz, close enough.",
      "The 10 kΩ resistor also limits the sampling, so allow a longer acquisition time or buffer the signal.",
    ], answer: "Use 10 kΩ and 150 nF for a cutoff near 106 Hz. Check the ADC's sampling time for a 10 kΩ source, or lower the resistor to 1 kΩ and use 1.5 µF." },
    { type: "heading", text: "Getting better readings" },
    { type: "list", style: "bullet", items: [
      "Average many samples. Noise falls as the square root of the number of samples.",
      "Keep the sensor's ground return close to the ADC's ground, and avoid sharing it with a motor current.",
      "Use the ADC's own reference if it has one, and check what the reference actually is on your board.",
      "Calibrate with a multimeter: measure a known voltage, read the code, and correct the scale and offset in firmware.",
      "Do not sample faster than you need. A slow sensor read once a second is easier to filter than thousands of readings.",
    ] },
    { type: "callout", tone: "application", title: "From code to a real quantity", text: "Once the voltage is known, convert it to the physical quantity with the sensor's transfer function. A linear sensor might give 10 mV per degree Celsius with a 0.5 V offset at 0 °C, so temperature = (V - 0.5) / 0.010. Always take that function from the sensor's datasheet." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Scale every input into the ADC's 0 to V_ref range before measuring.",
      "One 12-bit code is V_ref / 4096, about 0.8 mV with a 3.3 V reference.",
      "High source impedance makes readings low; lower it, extend the sample time or buffer it.",
      "An RC low-pass filter removes noise: f_c = 1 / (2πRC).",
      "Average samples and calibrate against a trusted meter.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, ef.malvino, ef.harrisDigital, ef.tiDataConverters],
  assessment: {
    title: "Checkpoint: analog inputs",
    passingPercent: 67,
    questions: [
      { id: "lsb", type: "numeric", prompt: "A 12-bit ADC has a 3.3 V reference. What is one code in millivolts?", unit: "mV", answer: 0.806, relativeTolerance: 0.02, explanation: "3.3 / 4096 = 0.0008057 V, about 0.806 mV." },
      { id: "code", type: "numeric", prompt: "What code does a 12-bit ADC with a 3.3 V reference return for 1.65 V?", unit: "", answer: 2048, relativeTolerance: 0, explanation: "1.65 / 3.3 = 0.5, and 0.5 x 4096 = 2048." },
      { id: "divider", type: "numeric", prompt: "R1 = 30 kΩ and R2 = 10 kΩ. What is V_out for V_in = 12 V, in volts?", unit: "V", answer: 3, relativeTolerance: 0.02, explanation: "12 x 10 / 40 = 3 V." },
      { id: "impedance", type: "single-choice", prompt: "Why can a 1 MΩ sensor divider give low ADC readings?", options: [
        { id: "a", text: "The ADC's sample capacitor cannot charge through the high resistance in the sampling time" },
        { id: "b", text: "The ADC adds 1 MΩ to every reading" },
        { id: "c", text: "High resistance makes the reference voltage fall" },
      ], correctOptionId: "a", explanation: "The sample-and-hold capacitor needs a low-impedance source to reach the true voltage quickly." },
    ],
  },
};
