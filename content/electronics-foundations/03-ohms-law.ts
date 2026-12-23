import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const ohmsLaw: LessonContent = {
  slug: "ohms-law",
  title: "Ohm's law",
  summary: "Where V = IR comes from, when it holds, when it fails, and how it is used in real circuits.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "State Ohm's law and use V = IR to find any one quantity from the other two.",
    "Derive V = IR for a conductor from the microscopic relation J = σE.",
    "Tell ohmic from non-ohmic components using a current-voltage graph.",
    "Apply Ohm's law to current-limiting and current-sensing resistors.",
  ],
  prerequisites: ["resistance-and-resistivity"],
  blocks: [
    {
      type: "paragraph",
      text: "Ohm's law says that for many conductors, the current through them is proportional to the voltage across them. Double the voltage and the current doubles. The constant that links them is the resistance, and the relationship is usually written V = IR.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Proportional", meaning: "Two quantities are proportional when doubling one doubles the other. On a graph they make a straight line through zero." },
        { term: "Ohmic", meaning: "A component that follows Ohm's law, such as a resistor at a steady temperature." },
        { term: "Non-ohmic", meaning: "A component whose current is not proportional to its voltage, such as a diode or LED." },
        { term: "Current density (J) and electric field (E)", meaning: "Used in the derivation below: J is current per square metre of wire, and E is the push on charges inside the wire, equal to voltage per metre of length." },
      ],
    },
    {
      type: "equation",
      expression: "V = I × R",
      description: "The voltage across a resistance equals the current through it multiplied by the resistance.",
      inWords: "The voltage across a resistor equals the current through it times its resistance. More current, or more resistance, means more voltage. Turned around, the current equals the voltage divided by the resistance.",
      variables: [
        { symbol: "V", meaning: "voltage across the resistance", unit: "volt (V)" },
        { symbol: "I", meaning: "current through the resistance", unit: "ampere (A)" },
        { symbol: "R", meaning: "resistance", unit: "ohm (Ω)" },
      ],
    },
    {
      type: "paragraph",
      text: "The same law can be rearranged to find whichever quantity you are missing: I = V/R tells you the current a voltage will drive, and R = V/I tells you the resistance from a measurement. Always convert to base units first, so kilohms become ohms and milliamps become amps, or the answer will be off by a factor of a thousand.",
    },
    {
      type: "callout",
      tone: "history",
      title: "Georg Ohm, 1827",
      text: "Georg Simon Ohm published the relationship in 1827 in “Die galvanische Kette, mathematisch bearbeitet” after careful experiments with wires of different lengths and thicknesses. It took years to be widely accepted, and the unit of resistance is now named after him.",
    },
    { type: "heading", text: "Why it works" },
    {
      type: "paragraph",
      text: "In the last lesson we used the microscopic version, J = σE, to derive R = ρL/A. The same steps give Ohm's law itself, and they show what it really assumes: that the material's conductivity σ does not depend on how hard you push. That is true for metals at a steady temperature, which is why resistors behave so predictably.",
    },
    {
      type: "derivation",
      title: "V = IR from J = σE",
      steps: [
        { expression: "J = σ · E", reason: "In an ohmic material, current density is proportional to the field, with σ constant." },
        { expression: "I / A = σ · V / L", reason: "For a uniform conductor, J = I/A and E = V/L." },
        { expression: "V = I · (L / σA)", reason: "Rearrange for V." },
        { expression: "V = I · R, with R = ρL/A", reason: "The bracket is the resistance. It is constant only if σ is constant." },
      ],
      result: "V = I R  (valid while σ does not change with V or I)",
    },
    {
      type: "reasoning",
      title: "Why I = V/R works here",
      points: [
        { claim: "The whole source voltage is across the resistor.", explanation: "With ideal wires there is nowhere else for any voltage to drop." },
        { claim: "Resistance is volts per amp.", explanation: "So dividing the voltage by the resistance gives the current directly." },
        { claim: "Base units keep the answer honest.", explanation: "Writing 1 kΩ as 1000 Ω means the result comes out in amps." },
      ],
    },
    {
      type: "worked-example",
      title: "Current through a resistor",
      problem: "A 9 V source is connected across a 1 kΩ resistor. What current flows?",
      steps: ["R = 1 kΩ = 1000 Ω", "I = V / R = 9 V / 1000 Ω", "I = 0.009 A"],
      answer: "9 mA.",
    },
    {
      type: "diagram",
      diagram: "simple-circuit",
      alt: "A battery connected across a single resistor in a closed loop, with conventional current shown leaving the positive terminal.",
      caption: "With an ideal source and ideal wires, the whole source voltage appears across the resistor, so I = V/R.",
    },
    { type: "heading", text: "Try it" },
    { type: "interactive", widget: "ohms-law-calculator" },
    { type: "heading", text: "When Ohm's law does not apply" },
    {
      type: "paragraph",
      text: "Ohm's law is not a universal law of nature like conservation of charge. It describes a particular kind of material. The easy test is to measure current at several voltages and plot them. An ohmic component gives a straight line through the origin, and the slope tells you 1/R. Anything else is non-ohmic.",
    },
    {
      type: "diagram",
      diagram: "ohmic-vs-diode-curve",
      alt: "A graph of current against voltage with two lines. A 50 ohm resistor gives a straight line rising steadily from zero. A diode gives a dashed line that stays near zero and then bends sharply upwards around 0.6 to 0.7 volts.",
      caption: "An ohmic part (the resistor) gives a straight line: double the voltage, double the current. A diode does not, so it is non-ohmic. Both lines are plotted from their equations.",
    },
    {
      type: "paragraph",
      text: "Diodes and LEDs are the classic example. Below a certain forward voltage they barely conduct, and above it the current rises very steeply, so there is no single resistance that describes them. A filament lamp is in between: its tungsten filament heats up as the current rises, so its resistance climbs and the graph bends. Even an ordinary resistor stops being perfectly ohmic if it gets hot enough, because resistivity depends on temperature.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not use V = IR on an LED by itself",
      text: "Dividing a supply voltage by an LED's “resistance” gives a meaningless answer. Treat the LED as a roughly fixed voltage drop taken from its datasheet, and use Ohm's law on the resistor in series with it, as in the example below.",
    },
    { type: "heading", text: "Ohm's law at work" },
    {
      type: "reasoning",
      title: "Why the resistor only gets part of the supply",
      points: [
        { claim: "The LED takes a roughly fixed voltage.", explanation: "Its forward voltage hardly changes with current, so treat it as a fixed drop taken from the datasheet." },
        { claim: "KVL shares out the supply.", explanation: "Whatever voltage the LED does not take has to appear across the resistor." },
        { claim: "Series parts share one current.", explanation: "The resistor's current is the LED's current, so picking R sets how bright the LED is." },
      ],
    },
    {
      type: "worked-example",
      title: "Choosing a current-limiting resistor",
      problem: "Suppose an LED's datasheet gives a forward voltage of 2.0 V at the 10 mA you want, and you drive it from 5 V through a series resistor. What resistor do you need? (These LED figures are an example. Real values vary by part, so always read the datasheet for yours.)",
      steps: [
        "Voltage left for the resistor: V_R = 5.0 − 2.0 = 3.0 V",
        "The same 10 mA flows through the resistor and the LED",
        "R = V_R / I = 3.0 V / 0.010 A = 300 Ω",
      ],
      answer: "300 Ω. In practice you would pick the nearest standard value, such as 330 Ω, which gives slightly less current.",
    },
    {
      type: "paragraph",
      text: "The same idea works backwards to measure current. Put a small, accurately known resistor in the current's path and measure the voltage across it, and Ohm's law gives you the current. This is called a shunt resistor. For example, 25 mV across a 0.1 Ω shunt means 0.25 A is flowing. Battery chargers, power supplies and many multimeters measure current this way.",
    },
    {
      type: "paragraph",
      text: "Most mistakes with Ohm's law come from using the wrong voltage. V in V = IR is the voltage across that particular resistance, not the supply voltage, unless the resistor is the only thing connected. The other two are forgetting to convert prefixes and applying the law to components like LEDs that do not follow it.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.ohm, refs.resistivity, refs.siBrochure, tutorials.sf_voltage_current_resistance_and_ohms_law, topicVideos.yt_HsLLq6Rm5tU, topicVideos.yt_27AzHe5Qpj4],
  assessment: {
    title: "Checkpoint: Ohm's law",
    passingPercent: 75,
    questions: [
      {
        id: "current-9v-1k",
        type: "numeric",
        prompt: "A 9 V source is connected across a 1 kΩ resistor. What current flows, in milliamperes?",
        unit: "mA",
        answer: 9,
        relativeTolerance: 0.01,
        explanation: "I = V / R = 9 V / 1000 Ω = 0.009 A = 9 mA.",
      },
      {
        id: "voltage-20ma-220",
        type: "numeric",
        prompt: "A current of 20 mA flows through a 220 Ω resistor. What is the voltage across it, in volts?",
        unit: "V",
        answer: 4.4,
        relativeTolerance: 0.01,
        explanation: "V = I × R = 0.02 A × 220 Ω = 4.4 V.",
      },
      {
        id: "resistance-from-measurement",
        type: "numeric",
        prompt: "You measure 3.3 V across an unknown resistor and 1.5 mA through it. What is its resistance, in ohms?",
        unit: "Ω",
        answer: 2200,
        relativeTolerance: 0.01,
        explanation: "R = V / I = 3.3 V / 0.0015 A = 2200 Ω, which is 2.2 kΩ.",
      },
      {
        id: "non-ohmic",
        type: "single-choice",
        prompt: "Which of these is not described by Ohm's law with a fixed resistance?",
        options: [
          { id: "metal-film", text: "A metal-film resistor at constant temperature" },
          { id: "led", text: "A light-emitting diode (LED)" },
          { id: "carbon-film", text: "A carbon-film resistor at constant temperature" },
        ],
        correctOptionId: "led",
        explanation: "An LED is non-linear: its current is not proportional to the voltage across it.",
      },
      {
        id: "shunt",
        type: "numeric",
        prompt: "A 0.1 Ω shunt resistor has 25 mV across it. What current is flowing, in amperes?",
        unit: "A",
        answer: 0.25,
        relativeTolerance: 0.01,
        explanation: "I = V / R = 0.025 V / 0.1 Ω = 0.25 A.",
      },
    ],
  },
};
