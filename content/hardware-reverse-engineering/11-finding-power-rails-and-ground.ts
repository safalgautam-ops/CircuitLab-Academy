import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const findingPowerRailsAndGround: LessonContent = {
  slug: "finding-power-rails-and-ground",
  title: "Finding power rails and ground",
  summary: "How to identify every supply rail on a board, confirm ground, and read a feedback divider to work out what voltage a regulator is set to produce.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Identify the supply rails and ground on an unknown board.",
    "Use continuity and voltage measurements to confirm a rail.",
    "Calculate a regulator's output from its feedback divider.",
  ],
  prerequisites: ["continuity-tracing-with-a-multimeter"],
  blocks: [
    { type: "heading", text: "Everything needs a reference" },
    {
      type: "key-terms",
      terms: [
        { term: "Rail", meaning: "A supply net distributed around the board, such as 3.3 V or 1.8 V." },
        { term: "Ground", meaning: "The reference net that every other voltage is measured against." },
        { term: "Ground plane", meaning: "A large copper area, usually on an inner layer, that distributes ground." },
        { term: "Ferrite bead", meaning: "A component that passes DC but blocks high frequencies, often used to isolate a rail." },
        { term: "Zero-ohm link", meaning: "A resistor-like part used to join or separate nets." },
        { term: "Feedback divider", meaning: "Two resistors that scale a regulator's output down to its reference voltage." },
        { term: "Power-good signal", meaning: "An output that tells the rest of the board a rail is within specification." },
      ],
    },
    {
      type: "paragraph",
      text: "Ground is the first net to find, because every voltage is measured against it. On most boards it is the largest copper area, continuous with the metal shield, the connector shells and the mounting holes. A continuity check from a known ground point to a candidate pad confirms it. Once ground is known, a rail can be found by measuring voltage with the board powered, or by tracing from a regulator's output when the board is off.",
    },
    {
      type: "table",
      caption: "Clues that identify a rail",
      headers: ["Clue", "What it suggests", "How to confirm"],
      rows: [
        ["Large capacitor near a converter", "A converter output or input rail", "Trace to the converter pin"],
        ["Several small capacitors in a row", "Decoupling for one chip on a rail", "Continuity to the chip's supply pins"],
        ["Ferrite bead between two nets", "A filtered or isolated version of a rail", "Continuity through the bead, voltage on both sides"],
        ["Zero-ohm link", "Two nets joined for configuration", "Continuity and a note to check the build option"],
        ["Wide trace or plane", "A high-current rail, often the main supply", "Width, copper thickness and load current"],
        ["Feedback divider near a regulator", "The output voltage is set by the ratio", "Calculate from the resistor values"],
      ],
    },
    {
      type: "paragraph",
      text: "Voltage measurements confirm a rail but do not explain it. A 1.8 V rail may come from an LDO, a buck converter or a linear regulator inside a power-management chip, and the same voltage can be present in several places. Tracing from the source outward gives the power tree; measuring at the load gives the voltage that the chip actually sees. The difference between the two is the drop in the trace, the ferrite bead or the connector, and it is often the reason a board misbehaves under load.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not inject voltage to find a short",
      text: "A common bench technique is to inject current into a shorted rail and look for the warm component. It can work, but it can also damage good parts, destroy traces and start a fire if the current is not limited. On a board you do not own, or one with unknown faults, use resistance measurements and visual inspection first, and treat current injection as a last resort with strict limits.",
    },
    { type: "heading", text: "Reading a regulator's setting" },
    {
      type: "paragraph",
      text: "Many adjustable regulators use a reference voltage and a divider from the output to ground. The regulator drives its output so that the feedback node sits at the reference, which means the output is the reference times one plus the ratio of the upper resistor to the lower one. Reading the two resistors and knowing the reference from the datasheet gives the intended output, and comparing that with the measured voltage tells you whether the regulator is working.",
    },
    {
      type: "equation",
      expression: "V_out = V_ref x (1 + R1 / R2)",
      description: "The output of an adjustable regulator with a feedback divider.",
      inWords: "The output voltage is the reference voltage multiplied by one plus the upper resistor divided by the lower resistor.",
      variables: [
        { symbol: "V_out", meaning: "Regulated output voltage", unit: "V" },
        { symbol: "V_ref", meaning: "The regulator's internal reference", unit: "V" },
        { symbol: "R1", meaning: "Upper feedback resistor, from output to the feedback node", unit: "ohm" },
        { symbol: "R2", meaning: "Lower feedback resistor, from the feedback node to ground", unit: "ohm" },
      ],
    },
    {
      type: "paragraph",
      text: "The formula assumes the feedback node draws no current, which is a good approximation because the regulator's feedback input is high impedance. It also assumes the reference is exactly its nominal value, which it is not: the datasheet gives a tolerance, often around 1 percent, and the resistors add their own. A calculated 3.30 V can therefore appear as 3.25 V or 3.35 V and still be correct. A reading far outside that band points to a wrong resistor, a faulty regulator or a load pulling the rail down.",
    },
    {
      type: "reasoning",
      title: "Working out what a regulator should output",
      points: [
        { claim: "Find the feedback node and the two resistors.", explanation: "The node connects to the regulator's feedback pin, with one resistor to the output and one to ground." },
        { claim: "Read the reference voltage from the datasheet.", explanation: "It is a fixed value for the part, often 0.8 V or 1.25 V." },
        { claim: "Compute and compare with the measurement.", explanation: "A close match confirms the rail; a large difference points to a fault or a misread value." },
      ],
    },
    {
      type: "worked-example",
      title: "A regulator with a 0.8 V reference",
      problem: "An adjustable regulator has a 0.8 V reference, 10 kOhm from the output to the feedback pin and 3.3 kOhm from the feedback pin to ground. What output voltage is it set for?",
      steps: [
        "R1 = 10 kOhm, R2 = 3.3 kOhm, so R1 / R2 = 3.03.",
        "1 + R1 / R2 = 4.03.",
        "V_out = 0.8 V x 4.03 = 3.22 V.",
        "With 1 percent resistors and a 1 percent reference, the real output may be a few tens of millivolts away, so 3.2 to 3.25 V is expected.",
      ],
      answer: "About 3.22 V, which is a 3.3 V rail within tolerance. A measurement of 1.6 V would suggest the upper resistor is open or the regulator is current-limiting.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Draw the tree, then measure it",
      text: "Sketch each rail, its source and its main loads, then measure at the source and at the load. The sketch explains the board; the two measurements show whether the copper between them is doing its job.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Find ground first; every voltage depends on it.",
        "Bulk capacitors, ferrite beads and wide traces are clues to rails.",
        "Confirm a rail by tracing to its source and measuring at the load.",
        "An adjustable regulator's output is set by its reference and feedback divider.",
      ],
    },
  ],
  resources: [ref.malvino, ref.sparkfunMultimeter, ref.kicadDocs],
  assessment: {
    title: "Checkpoint: rails and ground",
    passingPercent: 67,
    questions: [
      {
        id: "ground",
        type: "single-choice",
        prompt: "How can you confirm a candidate ground pad?",
        options: [
          { id: "a", text: "Check continuity to the connector shell or a known ground point" },
          { id: "b", text: "Check that it reads 3.3 V" },
          { id: "c", text: "Check that it has a capacitor" },
        ],
        correctOptionId: "a",
        explanation: "Ground is continuous with the board's ground plane and shield.",
      },
      {
        id: "feedback",
        type: "numeric",
        prompt: "A regulator has a 1.25 V reference, 10 kOhm upper and 4 kOhm lower feedback resistors. What is its output voltage?",
        unit: "V",
        answer: 4.375,
        relativeTolerance: 0.02,
        explanation: "1.25 x (1 + 10/4) = 1.25 x 3.5 = 4.375 V.",
      },
      {
        id: "bead",
        type: "single-choice",
        prompt: "What does a ferrite bead between two nets usually do?",
        options: [
          { id: "a", text: "Passes DC while blocking high-frequency noise" },
          { id: "b", text: "Converts 5 V to 3.3 V" },
          { id: "c", text: "Stores firmware" },
        ],
        correctOptionId: "a",
        explanation: "A ferrite bead is a frequency-dependent impedance used to filter a rail.",
      },
      {
        id: "load",
        type: "single-choice",
        prompt: "Why measure a rail at the load as well as at the source?",
        options: [
          { id: "a", text: "The difference shows the drop in traces, beads and connectors" },
          { id: "b", text: "The source voltage is always wrong" },
          { id: "c", text: "The load changes the regulator's reference" },
        ],
        correctOptionId: "a",
        explanation: "Copper and series parts drop voltage under current, so the load can see less than the source.",
      },
    ],
  },
};
