import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const schematicCaptureInKicad: LessonContent = {
  slug: "schematic-capture-in-kicad",
  title: "Schematic capture in KiCad",
  summary: "How a schematic becomes a board: symbols, nets, footprints, annotation and electrical rules checks, with a small LED circuit worked through.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Place symbols and connect them with nets in a schematic editor.",
    "Assign footprints and run an electrical rules check.",
    "Calculate a series resistor for an LED and record it correctly.",
  ],
  prerequisites: ["redrawing-a-schematic-from-a-board"],
  blocks: [
    { type: "heading", text: "From idea to a checked drawing" },
    {
      type: "key-terms",
      terms: [
        { term: "Symbol", meaning: "The schematic drawing of a component, with pins that connect to nets." },
        { term: "Footprint", meaning: "The copper pads and outline that the symbol is mapped to on the board." },
        { term: "Net label", meaning: "A name attached to a net so connections can be made without drawing a wire." },
        { term: "Annotation", meaning: "Assigning unique reference designators to every symbol." },
        { term: "ERC", meaning: "Electrical rules check: software that flags unconnected pins, conflicting outputs and missing power." },
        { term: "Bill of materials", meaning: "The list of parts, values, footprints and designators for assembly." },
        { term: "Hierarchical sheet", meaning: "A sub-sheet that keeps a large design organised into blocks." },
      ],
    },
    {
      type: "paragraph",
      text: "A schematic editor stores three things: symbols and their pins, the nets that connect those pins, and the footprint assigned to each symbol. Drawing a wire creates a net. A net label does the same thing without a wire, which is how a 3.3 V rail can appear in ten places without ten lines crossing the page. The design is complete when every pin is either connected or deliberately marked as unused, and when the electrical rules check has nothing left to report.",
    },
    {
      type: "table",
      caption: "A small design's workflow",
      headers: ["Step", "Action", "Check"],
      rows: [
        ["1", "Create the project and add a schematic sheet", "Project saved in a folder under version control"],
        ["2", "Place symbols and set values", "Every symbol has a value, not a placeholder"],
        ["3", "Connect with wires and net labels", "Power and ground use power symbols"],
        ["4", "Annotate the design", "Every symbol has a unique designator"],
        ["5", "Assign footprints", "Each footprint matches the part's datasheet"],
        ["6", "Run ERC", "No unconnected pins or conflicting outputs"],
        ["7", "Export the netlist or update the board", "The board receives every part and net"],
      ],
    },
    {
      type: "paragraph",
      text: "Good schematics are read left to right: inputs on the left, processing in the middle, outputs on the right, with power at the top and ground at the bottom. Signals flow in one direction, and nets are named where they cross a sheet boundary. These conventions are not decoration. A schematic that follows them can be reviewed quickly, and mistakes such as a signal entering a power pin stand out because they break the visual pattern.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "A symbol is not a footprint",
      text: "A resistor symbol and a resistor footprint are separate objects, and the link between them is a mapping you choose. A 0603 symbol can be mapped to an 0805 footprint by mistake, and the board will look fine until assembly. Check the footprint field on every part, especially connectors and polarized components.",
    },
    { type: "heading", text: "A worked circuit" },
    {
      type: "paragraph",
      text: "An LED needs a series resistor to set its current. The resistor drops the supply voltage minus the LED's forward voltage, and the current is that difference divided by the resistance. The LED's forward voltage is not a fixed constant; it depends on the part, the current and the temperature, so the datasheet's value at the intended current is the right number to use. A resistor chosen for the nominal case should also be checked at the extremes.",
    },
    {
      type: "equation",
      expression: "R = (V_supply - V_f) / I",
      description: "The series resistor for an LED.",
      inWords: "The resistance equals the supply voltage minus the LED's forward voltage, divided by the desired current.",
      variables: [
        { symbol: "R", meaning: "Series resistance", unit: "ohm" },
        { symbol: "V_supply", meaning: "Supply voltage", unit: "V" },
        { symbol: "V_f", meaning: "LED forward voltage at the chosen current", unit: "V" },
        { symbol: "I", meaning: "Desired LED current", unit: "A" },
      ],
    },
    {
      type: "paragraph",
      text: "Choose the nearest standard value above the calculated one, then check the resistor's power rating. The resistor dissipates the voltage across it times the current, and a part run near its rating will drift and discolour. A 0.25 W resistor is usually ample for an indicator LED, but the calculation is quick and removes the guess. Also check the LED's maximum current and the microcontroller pin's drive limit if the LED is driven directly from a GPIO.",
    },
    {
      type: "reasoning",
      title: "Choosing an indicator resistor",
      points: [
        { claim: "Subtract the LED's forward voltage from the supply.", explanation: "The resistor only sees the difference, because the LED drops its own voltage." },
        { claim: "Divide by the desired current.", explanation: "Ohm's law gives the resistance that sets that current." },
        { claim: "Round up to a standard value and check the power.", explanation: "A slightly larger resistor gives a slightly dimmer LED and less heat." },
      ],
    },
    {
      type: "worked-example",
      title: "A 3.3 V indicator LED",
      problem: "A green LED has a forward voltage of 2.0 V at 10 mA. It is driven from a 3.3 V rail through a series resistor. What resistance is needed, and what is the nearest common value?",
      steps: [
        "Voltage across the resistor = 3.3 V - 2.0 V = 1.3 V.",
        "R = 1.3 V / 0.010 A = 130 ohm.",
        "The nearest E24 value is 130 ohm; if that is unavailable, 150 ohm gives about 8.7 mA.",
        "Power in the resistor = 1.3 V x 0.010 A = 0.013 W, so any common resistor rating is far more than enough.",
      ],
      answer: "130 ohm, giving 10 mA, or 150 ohm for a slightly dimmer LED at about 8.7 mA. Either is far below a 0.25 W rating.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Name nets for the reader",
      text: "Names such as LED_K, BOOT0 and VBAT explain a design; names such as Net-(R1-Pad2) do not. A reviewer should be able to follow a signal by its label, and the board's copper should use the same names so a probe can be matched to the schematic.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A schematic stores symbols, nets and footprint assignments, and the ERC checks them.",
        "Net labels replace long wires and keep a design readable.",
        "Assign and check footprints for every part before starting the board.",
        "An LED resistor is set by the supply minus the forward voltage, divided by the current.",
      ],
    },
  ],
  resources: [ref.kicadDocs, ref.kicadDiscover, ref.malvino],
  assessment: {
    title: "Checkpoint: schematic capture",
    passingPercent: 67,
    questions: [
      {
        id: "erc",
        type: "single-choice",
        prompt: "What does the electrical rules check report?",
        options: [
          { id: "a", text: "Unconnected pins and conflicting connections" },
          { id: "b", text: "The board's manufacturing price" },
          { id: "c", text: "The copper thickness" },
        ],
        correctOptionId: "a",
        explanation: "ERC checks the schematic's electrical consistency, such as unconnected or conflicting pins.",
      },
      {
        id: "resistor",
        type: "numeric",
        prompt: "An LED has a 2.1 V forward voltage at 5 mA and runs from 5 V. What series resistance is needed, in ohms?",
        unit: "ohm",
        answer: 580,
        relativeTolerance: 0.01,
        explanation: "(5 - 2.1) / 0.005 = 2.9 / 0.005 = 580 ohm, so 560 or 620 ohm is a standard choice.",
      },
      {
        id: "net",
        type: "single-choice",
        prompt: "What does a net label do?",
        options: [
          { id: "a", text: "Names a net so it can be connected without drawing a wire" },
          { id: "b", text: "Assigns a footprint" },
          { id: "c", text: "Sets the board thickness" },
        ],
        correctOptionId: "a",
        explanation: "Labels create logical connections between points that share the same name.",
      },
      {
        id: "footprint",
        type: "single-choice",
        prompt: "Why must the footprint field be checked on every symbol?",
        options: [
          { id: "a", text: "A symbol mapped to the wrong package produces a board that cannot be assembled" },
          { id: "b", text: "It changes the schematic's colour" },
          { id: "c", text: "It sets the simulation speed" },
        ],
        correctOptionId: "a",
        explanation: "The footprint determines the physical pads, so a mismatch makes the part unfittable.",
      },
    ],
  },
};
