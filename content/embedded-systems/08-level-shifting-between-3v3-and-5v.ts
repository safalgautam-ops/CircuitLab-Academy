import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs as ef } from "../electronics-foundations/shared";
import { ref } from "./shared";

export const levelShifting: LessonContent = {
  slug: "level-shifting-between-3v3-and-5v",
  title: "Level shifting between 3.3 V and 5 V",
  summary: "Older sensors and modules often run at 5 V while the RP2350 and ESP32-S3 use 3.3 V. Learn why connecting them directly can fail or damage a pin, and the three safe ways to translate between the two: a resistor divider, a MOSFET shifter and a dedicated level-shifter chip.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Explain why a 3.3 V output may not reliably drive a 5 V input, and why a 5 V output can damage a 3.3 V input.",
    "Choose a resistor divider or a MOSFET level shifter for a signal, and calculate the divider values.",
    "Recognise when a signal needs a fast, dedicated shifter instead of a simple divider.",
  ],
  prerequisites: ["gpio-electrical-limits-and-drive-strength", "mosfet-switching-and-level-shifting"],
  blocks: [
    { type: "heading", text: "Two chips, two voltage worlds" },
    { type: "paragraph", text: "A logic signal is not just a number, it is a voltage. A 5 V chip calls anything above about 3.5 V a high, while a 3.3 V chip produces at most 3.3 V. Connecting a 3.3 V output straight into a 5 V input is therefore marginal: sometimes it works, sometimes it does not, depending on the parts and the temperature. Connecting a 5 V output into a 3.3 V input is worse: the input is pushed above its supply and current can flow into the chip through its protection diodes." },
    { type: "key-terms", terms: [
      { term: "Logic level", meaning: "The voltage range that a digital input or output treats as high or low." },
      { term: "VOH and VOL", meaning: "The guaranteed output high and low voltages of a driver." },
      { term: "VIH and VIL", meaning: "The input voltages above and below which a receiver is guaranteed to see high and low." },
      { term: "Level shifter", meaning: "A circuit that translates a signal from one voltage range to another." },
      { term: "Open-drain", meaning: "An output that can only pull low or let go. It needs a pull-up resistor to make a high." },
      { term: "5 V tolerant", meaning: "An input that may be driven to 5 V while the chip is powered, without damage. Not all pins are." },
      { term: "Series resistor", meaning: "A resistor in line with a signal that limits current, often used with a clamp." },
    ] },
    { type: "heading", text: "Which direction is the problem?" },
    { type: "table", caption: "The two directions and what each needs", headers: ["Direction", "Problem", "Safe approach"], rows: [
      ["3.3 V output to 5 V input", "3.3 V may be below the 5 V input's VIH, typically 0.7 x 5 V = 3.5 V", "A level shifter that produces a real 5 V high"],
      ["5 V output to 3.3 V input", "5 V is above the 3.3 V supply and can inject current", "A divider, a shifter, or a pin rated as 5 V tolerant"],
      ["5 V open-drain bus such as I2C", "Both sides must pull low, and each needs its own pull-up", "A dedicated bidirectional shifter, or a MOSFET shifter"],
      ["Analogue signal", "A divider changes the value, and a digital shifter cannot pass it", "A divider with an op-amp buffer, or an ADC with a wider range"],
    ] },
    { type: "callout", tone: "warning", title: "Check the pin, not just the chip", text: "On the RP2350, pins marked FT (fault tolerant) can be taken to 5.5 V when IOVDD is 3.3 V. That tolerance only applies while the chip is powered: with IOVDD at 0 V the limit falls to 3.63 V. ADC pins are not 5 V tolerant at all, and many pins on the ESP32-S3 are not either. Read the pin table for the exact pin you are using." },
    { type: "heading", text: "A resistor divider for 5 V to 3.3 V" },
    { type: "paragraph", text: "When a 5 V output only needs to be read by a 3.3 V input, two resistors can scale it down. The divider wastes a little current and slows the signal, but it is cheap and easy to understand. Choose the resistors so the divided voltage stays below 3.3 V even when the 5 V side is at its highest, and keep the total resistance low enough that the input's leakage current does not spoil the result." },
    { type: "equation", expression: "V_out = V_in × R2 / (R1 + R2)", description: "Voltage divider for reducing a 5 V signal.", inWords: "The output is the input times the lower resistor divided by the sum of both resistors.", variables: [
      { symbol: "V_in", meaning: "the 5 V signal, up to 5.25 V on a real supply", unit: "volts (V)" },
      { symbol: "R1", meaning: "the resistor from the signal to the output node", unit: "ohms (Ω)" },
      { symbol: "R2", meaning: "the resistor from the output node to ground", unit: "ohms (Ω)" },
      { symbol: "V_out", meaning: "the scaled voltage seen by the 3.3 V pin", unit: "volts (V)" },
    ] },
    { type: "reasoning", title: "How to pick divider resistors", points: [
      { claim: "Decide the highest input voltage.", explanation: "Use the supply's maximum, not its nominal value, so a 5.25 V supply still divides safely." },
      { claim: "Choose a ratio that lands near 3.0 V.", explanation: "A little margin below 3.3 V protects the pin and still leaves a clear high level." },
      { claim: "Keep the current sensible.", explanation: "10 kΩ and 20 kΩ draw about 0.17 mA from the 5 V side, which is small but not zero." },
    ] },
    { type: "worked-example", title: "Dividing 5 V down for a 3.3 V input", problem: "A 5 V sensor output must drive an RP2350 input. Choose R1 and R2 so the pin sees about 3.0 V at 5.0 V in, and check the result at 5.25 V.", steps: [
      "Target ratio = 3.0 / 5.0 = 0.6, so R2 / (R1 + R2) = 0.6.",
      "Pick R2 = 20 kΩ. Then 20 / (R1 + 20) = 0.6, so R1 + 20 = 33.3, giving R1 = 13.3 kΩ.",
      "Use standard values: R1 = 13 kΩ and R2 = 20 kΩ gives 5 x 20 / 33 = 3.03 V.",
      "At 5.25 V: 5.25 x 20 / 33 = 3.18 V, still below 3.3 V.",
      "Current from the sensor is 5 / 33 kΩ = 0.15 mA, and the divider's output resistance is 13 kΩ in parallel with 20 kΩ, about 7.9 kΩ.",
    ], answer: "R1 = 13 kΩ and R2 = 20 kΩ. The pin sees 3.03 V at 5 V and 3.18 V at 5.25 V. The 7.9 kΩ source resistance limits how fast the signal can be." },
    { type: "paragraph", text: "That source resistance matters. The pin's input capacitance and the divider form a low-pass filter, so a fast signal becomes rounded. If the signal is a 1 MHz clock, a divider is the wrong tool; use a dedicated shifter. If it is a button or a slow sensor reading, a divider is fine." },
    { type: "heading", text: "The MOSFET shifter" },
    { type: "paragraph", text: "A single small N-channel MOSFET plus two pull-up resistors makes a bidirectional shifter for open-drain signals such as I2C. The gate is tied to the low supply (3.3 V), the source to the low side and the drain to the high side. When either side pulls low, the MOSFET's body diode conducts, then the channel turns on and pulls the other side low. When both sides are released, the pull-ups bring each side to its own supply and the MOSFET is off." },
    { type: "paragraph", text: "The circuit is described in Philips application note AN97055. It is cheap and works well for I2C at standard speeds. Its limits are that it only works for open-drain signals (not a push-pull output that actively drives high), and the pull-up values and the MOSFET's capacitance set the maximum speed. For fast push-pull signals, use a dedicated level-translator IC with direction control or auto-direction sensing." },
    { type: "heading", text: "Practical rules" },
    { type: "list", style: "bullet", items: [
      "Never rely on a pin's protection diode as a level shifter. It is there for brief ESD events, not continuous current.",
      "Check both the voltage and the direction: a shifter that is happy with 5 V to 3.3 V may not work the other way.",
      "For I2C, use one pull-up per side and a bidirectional shifter; do not fit a single pull-up to 5 V across the whole bus.",
      "Keep the shifter close to the lower-voltage chip so the high-voltage track is short.",
      "Label the voltage on every connector. Most damaged boards come from a cable plugged into the wrong rail.",
    ] },
    { type: "callout", tone: "application", title: "Where you meet this" , text: "A 5 V ultrasonic sensor, a 5 V relay module with an optocoupler, an old 5 V LCD and a 5 V I2C OLED are all common in beginner kits. Each needs its signal checked before it meets a 3.3 V pin. A module labelled '5 V tolerant input' usually means its input has its own shifter, not that the microcontroller pin is safe." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "3.3 V may be too low for a 5 V input, and 5 V is too high for a 3.3 V input.",
      "A resistor divider safely scales 5 V down: V_out = V_in x R2 / (R1 + R2).",
      "Dividers slow signals; use a dedicated shifter for fast or bidirectional lines.",
      "A MOSFET plus two pull-ups shifts open-drain buses such as I2C.",
      "5 V tolerance is per pin and only applies while the chip is powered.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ref.esp32s3Datasheet, ef.an97055, ref.knr],
  assessment: {
    title: "Checkpoint: level shifting",
    passingPercent: 67,
    questions: [
      { id: "ratio", type: "numeric", prompt: "R1 = 10 kΩ and R2 = 20 kΩ. What is V_out for V_in = 5 V, in volts?", unit: "V", answer: 3.33, relativeTolerance: 0.02, explanation: "5 x 20 / 30 = 3.33 V, which is at the edge of a 3.3 V supply. Use a smaller ratio for margin." },
      { id: "safe", type: "single-choice", prompt: "Which connection is safe without any shifter?", options: [
        { id: "a", text: "A 3.3 V push-pull output driving another 3.3 V input" },
        { id: "b", text: "A 5 V push-pull output driving a 3.3 V input" },
        { id: "c", text: "A 3.3 V output driving a 5 V input that needs 3.5 V for a high" },
      ], correctOptionId: "a", explanation: "Matching supply voltages are safe. The other two need shifting." },
      { id: "i2c", type: "single-choice", prompt: "Why does a simple resistor divider not suit an I2C line?", options: [
        { id: "a", text: "I2C is bidirectional and open-drain, so a one-way divider cannot pull the other side low" },
        { id: "b", text: "I2C uses no voltage" },
        { id: "c", text: "I2C is always 12 V" },
      ], correctOptionId: "a", explanation: "Both sides must be able to pull the bus low, which is what the MOSFET shifter provides." },
      { id: "ft", type: "single-choice", prompt: "An RP2350 FT pin is limited to 5.5 V while IOVDD is 3.3 V. What happens to that limit when IOVDD is 0 V?", options: [
        { id: "a", text: "It falls to 3.63 V, so the pin is only 5 V tolerant while the chip is powered" },
        { id: "b", text: "It stays at 5.5 V" },
        { id: "c", text: "It rises to 12 V" },
      ], correctOptionId: "a", explanation: "The datasheet gives 3.63 V with IOVDD at 0 V. Never drive a powered-down board from a live signal." },
    ],
  },
};
