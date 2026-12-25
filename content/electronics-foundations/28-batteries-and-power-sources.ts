import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const batteriesAndPowerSources: LessonContent = {
  slug: "batteries-and-power-sources",
  title: "Batteries and power sources",
  summary: "Why a battery's voltage sags under load, how cells combine, and how to handle lithium cells safely.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Explain EMF and internal resistance, and why terminal voltage drops under load.",
    "Work out the voltage and capacity of cells in series and in parallel.",
    "Handle lithium-ion cells safely.",
  ],
  prerequisites: ["rlc-circuits-and-resonance"],
  blocks: [
    {
      type: "paragraph",
      text: "Every circuit needs power from somewhere: a battery, a USB port or a wall adapter. Real sources are not the perfect fixed voltages of our earlier diagrams. Their voltage sags as you draw more current, and batteries change voltage as they empty. This lesson explains why, and it sets up the regulators in the next two lessons.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Cell", meaning: "A single electrochemical unit that produces a voltage. A battery is one or more cells." },
        { term: "EMF", meaning: "Electromotive force: the voltage a source produces with no current flowing. Despite the name, it is a voltage, not a force." },
        { term: "Internal resistance (r)", meaning: "The small resistance inside every real source, which wastes some voltage whenever current flows." },
        { term: "Terminal voltage", meaning: "The voltage you actually measure at the source's terminals while it supplies current." },
      ],
    },
    {
      type: "paragraph",
      text: "You can picture a real battery as a perfect voltage source in series with a small resistor hidden inside the case. With nothing connected, no current flows, nothing is lost in that hidden resistor, and you measure the full EMF. Draw current and some voltage is dropped inside the battery, so less reaches your circuit.",
    },
    {
      type: "equation",
      expression: "V_terminal = ε − I × r",
      description: "Terminal voltage of a source with internal resistance.",
      variables: [
        { symbol: "V_terminal", meaning: "voltage at the terminals", unit: "volt (V)" },
        { symbol: "ε", meaning: "EMF, the no-load voltage", unit: "volt (V)" },
        { symbol: "I", meaning: "current drawn", unit: "ampere (A)" },
        { symbol: "r", meaning: "internal resistance", unit: "ohm (Ω)" },
      ],
      inWords: "The voltage you get equals the battery's no-load voltage minus the voltage lost inside it. The loss is the current times the internal resistance, so the more current you draw, the lower the voltage at the terminals.",
    },
    {
      type: "reasoning",
      title: "Why the voltage drops under load",
      points: [
        { claim: "The internal resistance is in series with your circuit.", explanation: "So the same current flows through it as through the load." },
        { claim: "Ohm's law applies to it too.", explanation: "Current through r drops I × r volts inside the battery, which never reaches the terminals." },
      ],
    },
    {
      type: "worked-example",
      title: "A 9 V battery under load",
      problem: "A 9 V battery has an internal resistance of 2 Ω (an example value; it varies with type, age and temperature). What is its terminal voltage when supplying 0.5 A?",
      steps: ["Voltage lost inside: I × r = 0.5 × 2 = 1 V", "V_terminal = 9 − 1 = 8 V"],
      answer: "8 V. As the battery ages its internal resistance rises and the sag gets worse.",
    },
    {
      type: "paragraph",
      text: "Cells in series add their voltages, so three lithium-ion cells of 3.7 V nominal make a pack of about 11.1 V with the same capacity in mAh. Cells in parallel keep the same voltage but add their capacities. Different chemistries have different voltages: an alkaline AA cell is 1.5 V nominal, and a lithium-ion cell is usually quoted as 3.6 or 3.7 V nominal and charged to about 4.2 V. Always take the exact figures from the cell's datasheet.",
    },
    {
      type: "callout",
      tone: "safety",
      title: "Lithium cells deserve respect",
      text: "Lithium-ion cells store a lot of energy and have a very low internal resistance, so a short circuit can deliver an enormous current, overheat the cell and start a fire. Never short, puncture, crush or overcharge them, use a proper charger with protection, and treat swollen or damaged cells as hazardous. A pack of lithium cells in series needs a protection and balancing circuit (a battery management system, or BMS), and cells must be at matching voltages before you ever connect them in parallel, or a large current rushes between them. As a beginner, buy ready-made protected packs rather than building your own.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Batteries inside devices",
      text: "Many devices keep a small coin cell or supercapacitor connected to a real-time clock or a small memory even when unplugged. That is worth knowing when you open a device: some settings and secrets survive a power cycle, and removing the battery can reset tamper flags or clear data.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.emf, refs.power, tutorials.sf_battery_technologies, topicVideos.yt_a8d22YQ2qEw, topicVideos.yt_8GNKgFB2T30],
  assessment: {
    title: "Checkpoint: batteries",
    passingPercent: 75,
    questions: [
      {
        id: "terminal",
        type: "numeric",
        prompt: "A 1.5 V cell with 0.5 Ω internal resistance supplies 1 A. What is its terminal voltage, in volts?",
        unit: "V",
        answer: 1,
        relativeTolerance: 0.01,
        explanation: "V = 1.5 − 1 × 0.5 = 1.0 V.",
      },
      {
        id: "series",
        type: "single-choice",
        prompt: "Three identical 3.7 V cells are connected in series. What is the pack voltage?",
        options: [
          { id: "11", text: "About 11.1 V, with the same capacity in mAh as one cell" },
          { id: "single-cell", text: "3.7 V, with three times the capacity" },
          { id: "one-point-two", text: "About 1.2 V" },
        ],
        correctOptionId: "11",
        explanation: "Series cells add voltages; parallel cells add capacity.",
      },
      {
        id: "no-load",
        type: "single-choice",
        prompt: "When does a battery's terminal voltage equal its EMF?",
        options: [
          { id: "no-current", text: "When no current is flowing" },
          { id: "max-current", text: "When it supplies its maximum current" },
          { id: "always", text: "Always" },
        ],
        correctOptionId: "no-current",
        explanation: "With no current, nothing is dropped across the internal resistance.",
      },
    ],
  },
};
