import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const silkscreenReferenceDesignatorsAndTestPoints: LessonContent = {
  slug: "silkscreen-reference-designators-and-test-points",
  title: "Silkscreen, reference designators and test points",
  summary: "How to read the labels on a board, what each designator letter means, and how test points and fiducials make a board easier to inspect and measure.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Identify a component from its reference designator.",
    "Read polarity marks and pin-one indicators on common packages.",
    "Use test points, fiducials and assembly marks when inspecting a board.",
  ],
  prerequisites: ["pcb-layers-traces-and-vias"],
  blocks: [
    { type: "heading", text: "The board's own labels" },
    {
      type: "key-terms",
      terms: [
        { term: "Reference designator", meaning: "The short label that identifies one component, such as R12, C4 or U3." },
        { term: "Silkscreen", meaning: "The printed legend on the board: designators, outlines and warnings." },
        { term: "Footprint", meaning: "The copper pads and outline that a component is soldered to." },
        { term: "Test point", meaning: "A pad or loop provided for a probe, often labelled TP followed by a number." },
        { term: "Fiducial", meaning: "A small copper dot used by assembly machines to align the board." },
        { term: "Pin one marker", meaning: "A dot, notch or chamfer that shows which end of a package is pin one." },
        { term: "Assembly drawing", meaning: "A drawing that shows where each component goes, separate from the electrical schematic." },
      ],
    },
    {
      type: "paragraph",
      text: "A board's silkscreen is a map. The letters before the number tell you what kind of part it is, and the number makes it unique. R is a resistor, C a capacitor, L an inductor, D a diode, Q a transistor, U an integrated circuit, J a connector, SW a switch, Y or X a crystal, TP a test point and F a fuse. Once you know the letters, a board with a hundred parts becomes a list you can work through instead of a puzzle.",
    },
    {
      type: "table",
      caption: "Common reference designators",
      headers: ["Prefix", "Component", "Notes"],
      rows: [
        ["R", "Resistor", "Includes resistor networks, sometimes RN"],
        ["C", "Capacitor", "Polarised parts may have a plus mark on the silkscreen"],
        ["L", "Inductor", "Often near a switching regulator"],
        ["D", "Diode", "Includes LEDs, sometimes LED or D"],
        ["Q", "Transistor", "BJT or MOSFET"],
        ["U", "Integrated circuit", "Any chip, from a logic gate to a microcontroller"],
        ["J", "Connector or jumper", "Headers, USB sockets, wire pads"],
        ["Y or X", "Crystal or oscillator", "Y is common for crystals, X for oscillators"],
        ["TP", "Test point", "A probe target, not a component"],
      ],
    },
    {
      type: "paragraph",
      text: "Polarity matters. An electrolytic capacitor has a stripe marking its negative terminal, and a tantalum has a stripe marking its positive terminal, which is a trap because the conventions are opposite. A diode has a band at its cathode. An IC has a dot, a notch or a chamfer at pin one, and the pins are numbered counter-clockwise from there when seen from above. Getting one of these backwards can destroy a part the first time power is applied, so check the marking against the footprint before soldering.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Silkscreen can be wrong",
      text: "A board can be assembled with a component rotated or a label placed incorrectly. When a board behaves strangely, compare the physical part with the schematic and with the datasheet's pinout instead of trusting the printed legend alone. Prototype boards and repaired boards are especially likely to differ from their labels.",
    },
    { type: "heading", text: "Test points and fiducials" },
    {
      type: "paragraph",
      text: "A test point is a deliberate place to put a probe. It may be a labelled pad, a plated hole, a small loop of wire or a dedicated pin. Test points exist because probing a 0.4 mm pin with a scope is difficult and risky, while a 1 mm pad is easy and safe. When a board has TP labels, write down what each one connects to; that list is the fastest possible guide to bringing the board up.",
    },
    {
      type: "paragraph",
      text: "Fiducials are small copper dots with no solder mask, placed so a pick-and-place machine can find the board's exact position and rotation. They are not test points and should not be probed or covered. Some boards also carry tooling holes and panel break-off tabs; those are manufacturing features, and cutting or drilling them can damage the board.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Imperial and metric package sizes",
      text: "Small passive packages are named in hundredths of an inch in the imperial system and in tenths of a millimetre in the metric system. An imperial 0603 is 0.06 by 0.03 inch, about 1.6 by 0.8 mm, which is the metric 1608. The same board can mix both conventions in its documentation, so check the units before ordering parts.",
    },
    {
      type: "reasoning",
      title: "Reading a board from its labels",
      points: [
        { claim: "Start with the power entry and the largest parts.", explanation: "Connectors, regulators and inductors show where energy enters and how it is converted." },
        { claim: "Group parts by designator prefix.", explanation: "All the R parts form one list, all the C parts another, which makes the board easier to map." },
        { claim: "Match each label to its footprint and marking.", explanation: "The designator says what the part should be; the package and top mark confirm what is actually fitted." },
      ],
    },
    {
      type: "worked-example",
      title: "Converting a package size",
      problem: "A bill of materials lists a 0603 resistor. What are its dimensions in millimetres, and what metric size name corresponds to it?",
      steps: [
        "Imperial sizes are in hundredths of an inch: 0603 means 0.06 inch by 0.03 inch.",
        "1 inch = 25.4 mm, so 0.06 inch = 1.524 mm and 0.03 inch = 0.762 mm.",
        "The nearest common metric name is 1608, meaning 1.6 mm by 0.8 mm.",
        "The part is therefore about 1.6 mm long and 0.8 mm wide, not 0.6 mm by 0.3 mm.",
      ],
      answer: "About 1.6 mm by 0.8 mm, the metric 1608 package. Ordering a metric 0603 by mistake gives a part roughly half the intended size.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Write the test-point map",
      text: "Before probing an unfamiliar board, list every TP label and what it connects to. A sheet with TP1 = 3.3 V, TP2 = ground, TP3 = UART TX and TP4 = reset turns a confusing board into a guided tour, and it is a useful artefact to keep with the device.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Reference designators identify component type and instance, such as R12 or U3.",
        "Polarity and pin-one marks differ by part type, so check the datasheet before soldering.",
        "Test points are deliberate probe targets; fiducials are for assembly machines.",
        "Imperial package names are hundredths of an inch, so 0603 is about 1.6 by 0.8 mm.",
      ],
    },
  ],
  resources: [ref.kicadDocs, ref.sparkfunResistors, ref.oshwa],
  assessment: {
    title: "Checkpoint: reading board labels",
    passingPercent: 67,
    questions: [
      {
        id: "designator",
        type: "single-choice",
        prompt: "What does the designator U3 identify?",
        options: [
          { id: "a", text: "An integrated circuit" },
          { id: "b", text: "A connector" },
          { id: "c", text: "A test point" },
        ],
        correctOptionId: "a",
        explanation: "U is the prefix for integrated circuits; J is used for connectors and TP for test points.",
      },
      {
        id: "size",
        type: "numeric",
        prompt: "An imperial 0805 package is 0.08 inch long. What is that in millimetres?",
        unit: "mm",
        answer: 2.032,
        relativeTolerance: 0.01,
        explanation: "0.08 x 25.4 = 2.032 mm, commonly rounded to 2.0 mm.",
      },
      {
        id: "fiducial",
        type: "single-choice",
        prompt: "What is a fiducial for?",
        options: [
          { id: "a", text: "Aligning the board in an assembly machine" },
          { id: "b", text: "Measuring the supply voltage" },
          { id: "c", text: "Marking pin one of a chip" },
        ],
        correctOptionId: "a",
        explanation: "Fiducials are optical reference marks for pick-and-place equipment.",
      },
      {
        id: "polarity",
        type: "single-choice",
        prompt: "Which mark shows the cathode of a diode?",
        options: [
          { id: "a", text: "A band at one end of the body" },
          { id: "b", text: "A dot at pin one" },
          { id: "c", text: "A plus sign" },
        ],
        correctOptionId: "a",
        explanation: "The band marks the cathode, the side that points in the direction of conventional current.",
      },
    ],
  },
};
