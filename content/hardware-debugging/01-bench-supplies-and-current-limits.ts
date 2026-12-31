import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const benchSuppliesAndCurrentLimits: LessonContent = {
  slug: "bench-supplies-and-current-limits",
  title: "Bench supplies and current limits",
  summary: "How a bench power supply's constant-voltage and constant-current modes protect a new board, how to set them before connecting, and how to read what the supply is telling you.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Set a supply's voltage and current limit safely before powering a board.",
    "Explain what constant-current mode means and what it tells you about a circuit.",
    "Choose a load resistor and its power rating for a simple test.",
  ],
  prerequisites: ["bench-power-supplies"],
  blocks: [
    { type: "heading", text: "A supply with a safety net" },
    {
      type: "key-terms",
      terms: [
        { term: "Constant voltage (CV)", meaning: "The normal mode: the supply holds the set voltage and delivers whatever current the load draws, up to the limit." },
        { term: "Constant current (CC)", meaning: "The protection mode: when the load would draw more than the limit, the supply lowers its voltage to hold that current." },
        { term: "Current limit", meaning: "The maximum current the supply will deliver before entering constant-current mode." },
        { term: "Tracking supply", meaning: "A two- or three-output supply whose outputs move together, used for op-amp rails." },
        { term: "Remote sense", meaning: "A pair of thin wires that measure the voltage at the load, so the supply can correct for cable drop." },
        { term: "Inrush current", meaning: "The brief high current when a board's capacitors charge at power-up." },
      ],
    },
    {
      type: "paragraph",
      text: "A bench supply is the first instrument a new board meets, and its current limit is the only thing standing between a wiring mistake and a burnt component. The rule is simple: set the voltage, set the current limit to a value just above what the board should need, and only then connect the board. If the board has a short, the supply enters constant-current mode and the voltage collapses instead of the track vaporising.",
    },
    {
      type: "table",
      caption: "Reading the two modes",
      headers: ["Mode", "Display shows", "What it means", "What to do"],
      rows: [
        ["CV", "Set voltage, current below the limit", "The load is drawing less than the limit", "Normal operation"],
        ["CC", "Voltage lower than set, current at the limit", "Something is drawing too much or the limit is too low", "Disconnect and investigate"],
        ["CC at zero volts", "Current at the limit, nearly no voltage", "A short or a reversed supply", "Remove power and check the wiring"],
        ["Flickering CV/CC", "Both lights blinking", "The load is pulsing, often inrush or a reset loop", "Check capacitors and start-up current"],
      ],
    },
    {
      type: "paragraph",
      text: "Constant-current mode is not a failure by itself. A board that draws 20 mA at idle and 300 mA for a moment when a radio transmits will enter CC if the limit is set at 250 mA, and the radio may brown out and reset. The limit must cover the real peak, not the idle current, while still being low enough to protect the board. A board's datasheet, or a careful measurement on a known-good unit, gives that number.",
    },
    {
      type: "callout",
      tone: "safety",
      title: "Low voltage only",
      text: "A bench supply is safe to learn with because it delivers a few volts at a limited current. It is not a licence to work on mains-powered equipment. Keep every experiment in this course below about 24 V and below an amp, and never open a mains device.",
    },
    { type: "heading", text: "Setting up before the first power-on" },
    {
      type: "list",
      style: "numbered",
      items: [
        "With the output off, set the voltage to the board's specified supply, for example 3.3 V.",
        "Set the current limit to roughly 1.5 to 2 times the expected maximum current. If the board should draw 100 mA, start at 200 mA.",
        "Check the polarity and the voltage with a multimeter before connecting the board.",
        "Connect ground first, then the supply, and watch the current display as the output turns on.",
        "If the supply enters CC immediately, switch off and look for a short or a reversed connection before trying again.",
      ],
    },
    {
      type: "paragraph",
      text: "Power sequencing matters on boards with several rails. A chip may specify that its core rail comes up before its input and output rails, or that a reset line is held low until both are stable. Feeding the rails in the wrong order can forward-bias protection diodes between them and latch up the chip. When a board has a published sequence, follow it; when it does not, bring up the lowest voltage rail first and watch the current at every step.",
    },
    {
      type: "equation",
      expression: "P = V x I",
      description: "Electrical power is the product of voltage and current.",
      inWords: "Power in watts equals volts times amps, which tells you how much heat a component or resistor must handle.",
      variables: [
        { symbol: "P", meaning: "Power", unit: "W" },
        { symbol: "V", meaning: "Voltage across the component", unit: "V" },
        { symbol: "I", meaning: "Current through it", unit: "A" },
      ],
    },
    {
      type: "paragraph",
      text: "A load resistor is the simplest way to test a supply or a rail without risking a board. Its value follows from Ohm's law, and its power rating must be comfortably above the calculated dissipation. A resistor rated for exactly the power it will dissipate runs at its maximum temperature, which is not a margin; choose at least twice the calculated value, and check that the resistor's voltage rating is not exceeded.",
    },
    {
      type: "reasoning",
      title: "Choosing a test load",
      points: [
        { claim: "Choose the current you want to test at.", explanation: "Pick a value the rail is expected to supply, not the maximum the supply can deliver." },
        { claim: "Divide the rail voltage by that current to get the resistance.", explanation: "Ohm's law gives the resistor that draws the chosen current at that voltage." },
        { claim: "Multiply voltage by current for the power, then double it.", explanation: "A resistor should not run at its rated power; a factor of two keeps it cool and reliable." },
      ],
    },
    {
      type: "worked-example",
      title: "A 3.3 V rail at 100 mA",
      problem: "You want to load a 3.3 V rail with 100 mA to check that it holds up. What resistor do you need, and what power rating should it have?",
      steps: [
        "R = V / I = 3.3 V / 0.1 A = 33 ohm.",
        "P = V x I = 3.3 V x 0.1 A = 0.33 W.",
        "Double the power for margin: choose at least 0.66 W, so a 1 W resistor is suitable.",
        "Check the resistor's voltage rating as well; a small 1 W part is usually rated for well over 3.3 V, but very small surface-mount parts may not be.",
      ],
      answer: "A 33 ohm resistor rated at 1 W. It will dissipate 0.33 W, about a third of its rating, and the rail should stay at 3.3 V if it can supply 100 mA.",
    },
    {
      type: "callout",
      tone: "application",
      title: "The current display is a diagnostic",
      text: "Before a board does anything visible, its current tells you whether it is alive. A board that draws almost nothing may have a broken supply connection; one that draws the full limit may have a short; one that draws a few milliamps and then jumps is probably booting. Write the number down, because the next board will be compared with it.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Set voltage and current limit before connecting a board, not after.",
        "Constant-current mode limits damage but also lowers the voltage, so treat it as a warning.",
        "Set the limit above the real peak current, not the idle current.",
        "Size test loads with Ohm's law and give resistors at least twice the calculated power rating.",
      ],
    },
  ],
  resources: [ref.sf_how_to_power_a_project, ref.malvino, ref.flukeDmm],
  assessment: {
    title: "Checkpoint: bench supplies",
    passingPercent: 67,
    questions: [
      {
        id: "cc",
        type: "single-choice",
        prompt: "What does a supply do when the load tries to draw more than the current limit?",
        options: [
          { id: "a", text: "It lowers the output voltage to hold the current at the limit" },
          { id: "b", text: "It raises the voltage to push the current through" },
          { id: "c", text: "It turns off and stays off until reset" },
        ],
        correctOptionId: "a",
        explanation: "Constant-current mode reduces the voltage so the current cannot exceed the limit.",
      },
      {
        id: "limit",
        type: "single-choice",
        prompt: "A board draws 40 mA idle and 250 mA in short bursts. Which current limit is the sensible starting point?",
        options: [
          { id: "a", text: "About 400 mA" },
          { id: "b", text: "About 40 mA" },
          { id: "c", text: "The supply's maximum" },
        ],
        correctOptionId: "a",
        explanation: "The limit must cover the burst current with some margin, otherwise the board browns out during a burst.",
      },
      {
        id: "resistor",
        type: "numeric",
        prompt: "What resistor draws 50 mA from a 5 V rail? Give your answer in ohms.",
        unit: "ohm",
        answer: 100,
        relativeTolerance: 0.01,
        explanation: "R = V / I = 5 / 0.05 = 100 ohm.",
      },
      {
        id: "power",
        type: "numeric",
        prompt: "A 100 ohm resistor has 5 V across it. How much power does it dissipate, in watts?",
        unit: "W",
        answer: 0.25,
        relativeTolerance: 0.01,
        explanation: "P = V x I, and I = 5 / 100 = 0.05 A, so P = 5 x 0.05 = 0.25 W.",
      },
    ],
  },
};
