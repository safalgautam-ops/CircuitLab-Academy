import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const voltageAndCurrentDividers: LessonContent = {
  slug: "voltage-and-current-dividers",
  title: "Voltage and current dividers",
  summary: "The two most reused circuits in electronics, their formulas, the loading trap and where you will meet them.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Derive the voltage divider and current divider formulas.",
    "Explain the loading effect and calculate how a load changes a divider's output.",
    "Use dividers for logic-level shifting, potentiometers and resistive sensors.",
  ],
  prerequisites: ["series-and-parallel-resistors"],
  blocks: [
    {
      type: "paragraph",
      text: "Two resistors in series split a voltage, and two resistors in parallel split a current. Those two small circuits, the voltage divider and the current divider, appear in almost every electronic design, so they are worth knowing well.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Voltage divider", meaning: "Two resistors in series that give an output voltage that is a fixed fraction of the input." },
        { term: "Load", meaning: "Whatever you connect to an output to use it, such as a chip input, an LED or a meter." },
        { term: "‖ (parallel symbol)", meaning: "R₂‖R_L is short for “R₂ in parallel with R_L”, the combined resistance of the two." },
        { term: "Potentiometer", meaning: "A resistor with a sliding contact, used as an adjustable voltage divider, for example in a volume knob." },
      ],
    },
    { type: "heading", text: "The voltage divider" },
    {
      type: "paragraph",
      text: "Put R₁ and R₂ in series across an input voltage and take the output across R₂. The output is a fixed fraction of the input, set only by the ratio of the resistors.",
    },
    {
      type: "diagram",
      diagram: "voltage-divider",
      alt: "A source Vin connected across R1 and R2 in series, with the output voltage Vout taken across R2 and the bottom rail connected to ground.",
      caption: "A voltage divider. With nothing connected to the output, Vout = Vin × R2 / (R1 + R2).",
    },
    {
      type: "derivation",
      title: "Voltage divider",
      steps: [
        { expression: "I = V_in / (R₁ + R₂)", reason: "R₁ and R₂ are in series, so the current is the input voltage over their sum." },
        { expression: "V_out = I · R₂", reason: "Ohm's law across R₂, assuming nothing else draws current from the output." },
        { expression: "V_out = V_in · R₂ / (R₁ + R₂)", reason: "Substitute the current." },
      ],
      result: "V_out = V_in · R₂ / (R₁ + R₂)",
    },
    {
      type: "reasoning",
      title: "Why the output is a fixed fraction",
      points: [
        { claim: "The same current flows through R₁ and R₂.", explanation: "They are in series and, for now, nothing draws current from the middle." },
        { claim: "The voltage splits in proportion to resistance.", explanation: "The bigger resistor takes the bigger share, so R₂ gets R₂/(R₁ + R₂) of the input." },
        { claim: "Only the ratio matters.", explanation: "1 kΩ with 2 kΩ gives the same output as 10 kΩ with 20 kΩ. The larger pair just draws less current." },
      ],
    },
    {
      type: "worked-example",
      title: "Reading a 5 V signal with a 3.3 V microcontroller",
      problem: "A sensor outputs 5 V logic, but your microcontroller's input is only safe up to 3.3 V. Use R₁ = 2.2 kΩ and R₂ = 3.3 kΩ. What does the input see when the sensor outputs 5 V?",
      steps: ["V_out = 5 × 3300 / (2200 + 3300)", "V_out = 5 × 3.3 / 5.5 = 3.0 V"],
      answer: "3.0 V, safely below the 3.3 V limit. Check that it is also above the input-high voltage (V_IH) in the microcontroller's datasheet, so the pin still reads it as a 1. The tempting pair 1 kΩ and 2 kΩ gives 3.33 V, a little over the limit. 22 kΩ and 33 kΩ give the same 3.0 V and draw ten times less current from the sensor.",
    },
    { type: "heading", text: "The loading trap" },
    {
      type: "paragraph",
      text: "The formula assumed nothing draws current from the output. As soon as you connect a load, the load sits in parallel with R₂, which lowers the bottom resistance and pulls the output down. This catches out a lot of beginners, and it is the reason a voltage divider is not a power supply.",
    },
    {
      type: "derivation",
      title: "Divider with a load R_L",
      steps: [
        { expression: "R₂‖R_L = R₂ · R_L / (R₂ + R_L)", reason: "The load is in parallel with R₂." },
        { expression: "V_out = V_in · (R₂‖R_L) / (R₁ + R₂‖R_L)", reason: "Use the divider formula with the combined bottom resistance." },
        { expression: "R₂‖R_L ≈ R₂ when R_L ≫ R₂", reason: "A load much larger than R₂ barely changes anything." },
      ],
      result: "Keep R_L at least about ten times R₂ if you need the output to stay close to the unloaded value.",
    },
    {
      type: "reasoning",
      title: "Why a load drags the output down",
      points: [
        { claim: "The load sits in parallel with R₂.", explanation: "A parallel combination is always smaller than either part, so the bottom of the divider shrinks." },
        { claim: "A smaller bottom resistor gets a smaller share.", explanation: "The divider ratio drops, and the output drops with it." },
        { claim: "A large load barely matters.", explanation: "If the load is much bigger than R₂, the parallel combination stays close to R₂ and so does the output." },
      ],
    },
    {
      type: "worked-example",
      title: "How much does a load pull the output down?",
      problem: "A divider has R₁ = R₂ = 10 kΩ and V_in = 10 V, so it gives 5 V unloaded. What is the output with a 10 kΩ load, and with a 1 MΩ load?",
      steps: [
        "10 kΩ load: R₂‖R_L = 5 kΩ, so V_out = 10 × 5 / (10 + 5) ≈ 3.33 V",
        "1 MΩ load: R₂‖R_L ≈ 9.90 kΩ, so V_out ≈ 4.98 V",
      ],
      answer: "3.33 V with the heavy load and 4.98 V with the light one. A light load barely matters; a heavy one ruins the divider.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Potentiometers and resistive sensors",
      text: "A potentiometer is a voltage divider you can adjust: the wiper slides along a resistive track and picks off any fraction of the voltage across it, which is how many volume knobs and joysticks work. Swap one divider resistor for a light-dependent resistor or a thermistor and the output voltage now follows light or temperature. A microcontroller's analogue input reads that voltage, which is how many simple sensors are wired.",
    },
    { type: "heading", text: "The current divider" },
    {
      type: "paragraph",
      text: "When a current enters two resistors in parallel, it splits between them. More of it goes through the smaller resistor, because both have the same voltage and I = V/R.",
    },
    {
      type: "derivation",
      title: "Current divider",
      steps: [
        { expression: "V = I · (R₁R₂ / (R₁ + R₂))", reason: "The voltage across the pair is the total current times their parallel resistance." },
        { expression: "I₁ = V / R₁ = I · R₂ / (R₁ + R₂)", reason: "Ohm's law for branch 1." },
        { expression: "I₂ = V / R₂ = I · R₁ / (R₁ + R₂)", reason: "Ohm's law for branch 2." },
      ],
      result: "I₁ = I · R₂ / (R₁ + R₂)  (each branch gets the other resistor on top)",
    },
    {
      type: "reasoning",
      title: "Why the smaller resistor takes more current",
      points: [
        { claim: "Both branches have the same voltage.", explanation: "They connect between the same two nodes." },
        { claim: "Less resistance means more current at the same voltage.", explanation: "From I = V/R, halving R doubles I." },
        { claim: "The shares must add up to the total.", explanation: "KCL makes the two branch currents sum to the current going in." },
      ],
    },
    {
      type: "worked-example",
      title: "Splitting 10 mA",
      problem: "10 mA flows into 1 kΩ and 4 kΩ in parallel. How does it split?",
      steps: ["I(1 kΩ) = 10 × 4 / (1 + 4) = 8 mA", "I(4 kΩ) = 10 × 1 / (1 + 4) = 2 mA", "Check with KCL: 8 + 2 = 10 mA"],
      answer: "8 mA through the 1 kΩ and 2 mA through the 4 kΩ.",
    },
    {
      type: "paragraph",
      text: "Notice the swap in the current divider formula: the other branch's resistor goes on top. Getting that backwards is the most common error. The other one is forgetting the loading effect and expecting a divider to hold its voltage while it powers something.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.seriesParallel, refs.kirchhoff, refs.ohm, tutorials.sf_voltage_dividers, topicVideos.yt_t_hPrz7rs34, topicVideos.yt_dRfs8l_uTUY],
  assessment: {
    title: "Checkpoint: dividers",
    passingPercent: 75,
    questions: [
      {
        id: "divider-9v",
        type: "numeric",
        prompt: "A voltage divider has V_in = 9 V, R₁ = 6 kΩ and R₂ = 3 kΩ, with the output taken across R₂. What is V_out, in volts?",
        unit: "V",
        answer: 3,
        relativeTolerance: 0.01,
        explanation: "V_out = 9 × 3 / (6 + 3) = 3 V.",
      },
      {
        id: "loaded-divider",
        type: "numeric",
        prompt: "A divider with V_in = 12 V and R₁ = R₂ = 1 kΩ has a 1 kΩ load connected across R₂. What is V_out, in volts?",
        unit: "V",
        answer: 4,
        relativeTolerance: 0.01,
        explanation: "R₂ in parallel with the load is 500 Ω, so V_out = 12 × 500 / (1000 + 500) = 4 V instead of the unloaded 6 V.",
      },
      {
        id: "current-split",
        type: "numeric",
        prompt: "20 mA enters a 2 kΩ and a 3 kΩ resistor in parallel. How much current flows through the 2 kΩ resistor, in milliamperes?",
        unit: "mA",
        answer: 12,
        relativeTolerance: 0.01,
        explanation: "I = 20 × 3 / (2 + 3) = 12 mA. The smaller resistor takes the larger share.",
      },
      {
        id: "loading-rule",
        type: "single-choice",
        prompt: "When does a load barely change a voltage divider's output?",
        options: [
          { id: "much-larger", text: "When the load resistance is much larger than R₂" },
          { id: "equal", text: "When the load resistance equals R₂" },
          { id: "much-smaller", text: "When the load resistance is much smaller than R₂" },
        ],
        correctOptionId: "much-larger",
        explanation: "A large load in parallel with R₂ hardly changes the combined resistance, so the output stays close to its unloaded value.",
      },
    ],
  },
};
