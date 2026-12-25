import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const mosfetSwitchingAndLevelShifting: LessonContent = {
  slug: "mosfet-switching-and-level-shifting",
  title: "MOSFET switches and level shifting",
  summary: "Switch loads with a MOSFET, read R_DS(on) from a datasheet, and connect 3.3 V and 5 V devices safely.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Design a low-side MOSFET switch with gate and pull-down resistors.",
    "Calculate conduction loss from R_DS(on).",
    "Explain how a single-MOSFET bidirectional level shifter works.",
  ],
  prerequisites: ["how-a-mosfet-works"],
  blocks: [
    {
      type: "paragraph",
      text: "Most modern boards switch loads with MOSFETs rather than BJTs. A MOSFET needs no steady gate current, and when it is fully on it behaves like a small resistor, so it wastes very little power even at several amps.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "R_DS(on)", meaning: "The resistance between drain and source when a MOSFET is fully switched on, given in its datasheet." },
        { term: "Pull-down resistor", meaning: "A resistor that holds a wire at 0 V when nothing else is driving it." },
        { term: "Body diode", meaning: "A diode that exists inside every power MOSFET as a side effect of how it is built, pointing from source to drain in an n-channel part." },
        { term: "Level shifter", meaning: "A circuit that lets two devices running at different voltages, such as 3.3 V and 5 V, talk to each other safely." },
      ],
    },
    { type: "heading", text: "The low-side switch" },
    {
      type: "paragraph",
      text: "The standard circuit puts the load between the supply and the drain, with the source to ground. Driving the gate high turns the MOSFET on and the load gets power. Two resistors complete it. A small series gate resistor, often tens to hundreds of ohms, limits the burst of current that charges the gate capacitance and calms ringing. A larger pull-down from gate to source, often 10 kΩ or more, keeps the MOSFET off while the microcontroller is resetting and its pin is floating.",
    },
    {
      type: "paragraph",
      text: "When choosing a MOSFET, check two numbers in the datasheet. The first is how fully it turns on at the gate voltage you have. A “logic-level” MOSFET is specified at lower gate voltages, while others need around 10 V and will only half turn on from a 3.3 V pin. Make sure R_DS(on) is specified at or below the gate voltage you actually have: a part rated at 4.5 V promises nothing at 3.3 V, and a pin's high voltage under load can be a little below its supply. The threshold voltage alone is not enough, because it is only where conduction starts. The second number is R_DS(on), the resistance when fully on at that gate voltage.",
    },
    {
      type: "reasoning",
      title: "Why a MOSFET switch is a resistor problem",
      points: [
        { claim: "Fully on, the channel acts like a small resistor.", explanation: "The datasheet gives its value as R_DS(on) at a stated gate voltage." },
        { claim: "Power in a resistor is I²R.", explanation: "So the heat grows with the square of the load current." },
        { claim: "The same resistance drops a little voltage.", explanation: "V = IR tells you how much the load loses." },
      ],
    },
    {
      type: "worked-example",
      title: "How hot does the switch get?",
      problem: "A MOSFET with R_DS(on) = 0.05 Ω at your gate voltage carries a 2 A load. How much power does it dissipate, and how much voltage does the load lose? (0.05 Ω is an example. Use the datasheet value for your part.)",
      steps: ["P = I² · R_DS(on) = 2² × 0.05 = 0.2 W", "V_DS = I · R_DS(on) = 2 × 0.05 = 0.1 V"],
      answer: "0.2 W of heat and a 0.1 V drop. Datasheet R_DS(on) is usually given at 25 °C and rises as the MOSFET warms up, so check the datasheet's curve of R_DS(on) against temperature and allow some margin.",
    },
    {
      type: "paragraph",
      text: "Inductive loads still need a flyback diode. Every power MOSFET also contains a built-in body diode from source to drain, a side effect of its structure. It means a MOSFET only blocks current in one direction, which matters when you use one for reverse-polarity protection.",
    },
    { type: "heading", text: "Level shifting" },
    {
      type: "paragraph",
      text: "A device powered at 3.3 V should not see 5 V on its inputs unless its datasheet says the pin is 5 V tolerant, and a 5 V device may not reliably read 3.3 V as a high. When two sides of a bus run at different voltages you need a level shifter. For open-drain buses such as I²C, a single n-channel MOSFET does the job in both directions.",
    },
    {
      type: "diagram",
      diagram: "mosfet-level-shifter",
      alt: "A bidirectional level shifter. An n-channel MOSFET has its gate tied to 3.3 V, its source on the low-voltage line LV and its drain on the high-voltage line HV. Each line has a pull-up resistor to its own supply, 3.3 V or 5 V. The MOSFET's body diode points from source to drain.",
      caption: "A single n-channel MOSFET level shifter for open-drain lines. Each side only ever sees its own supply voltage.",
    },
    {
      type: "paragraph",
      text: "When nobody drives the bus, the MOSFET's gate and source are both at 3.3 V, so V_GS is zero and it stays off. Each side is pulled up to its own supply. If the low-voltage side pulls its line low, V_GS rises to 3.3 V, the MOSFET turns on and pulls the high side low too. If the high side pulls low, the body diode pulls the low side down far enough that V_GS exceeds the threshold, the MOSFET turns on, and both sides go low. It needs a MOSFET whose threshold voltage V_GS(th) is well below the low-side supply; the Philips application note AN97055 suggests about 1 V below it, which is why boards use low-threshold parts such as the BSS138. The circuit works for slow and medium-speed open-drain signals. Fast push-pull signals such as SPI usually need a dedicated level-translator chip.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Before you connect your adapter",
      text: "Measure the target's logic voltage before connecting a UART adapter, logic analyser or programmer, and set your tool to match. Many cheap USB serial adapters default to 5 V, which can damage a 3.3 V or 1.8 V chip, partly through the input protection diodes from the diodes lesson. A level shifter, or a tool with a configurable I/O voltage, is the safe way to talk to a target running at a different level.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.semiconductorDevices, refs.sedraSmith, refs.malvino, refs.an97055, tutorials.sf_bi_directional_logic_level_converter_hookup_guide, tutorials.sf_logic_levels, topicVideos.yt_rawUx0WYpDA, topicVideos.yt_FwdwzMTmcsU],
  assessment: {
    title: "Checkpoint: MOSFET switching",
    passingPercent: 75,
    questions: [
      {
        id: "conduction-loss",
        type: "numeric",
        prompt: "A MOSFET with R_DS(on) = 0.02 Ω carries 5 A. How much power does it dissipate, in watts?",
        unit: "W",
        answer: 0.5,
        relativeTolerance: 0.01,
        explanation: "P = I²R = 25 × 0.02 = 0.5 W.",
      },
      {
        id: "pull-down",
        type: "single-choice",
        prompt: "Why is a resistor connected from gate to source in a MOSFET switch?",
        options: [
          { id: "off", text: "To keep the MOSFET off when the driving pin is floating" },
          { id: "faster", text: "To make the MOSFET switch faster" },
          { id: "current", text: "To limit the load current" },
        ],
        correctOptionId: "off",
        explanation: "The gate is a capacitor; without a pull-down it can float to any voltage and turn the MOSFET partly on.",
      },
      {
        id: "logic-level",
        type: "single-choice",
        prompt: "Which datasheet figure best tells you whether a MOSFET will turn fully on from a 3.3 V pin?",
        options: [
          { id: "rdson", text: "R_DS(on) specified at a gate voltage of 3.3 V or lower" },
          { id: "vth", text: "The threshold voltage alone" },
          { id: "vds", text: "The maximum drain-source voltage" },
        ],
        correctOptionId: "rdson",
        explanation: "The threshold is only where conduction starts. You need R_DS(on) guaranteed at your actual gate voltage.",
      },
      {
        id: "shifter",
        type: "single-choice",
        prompt: "In the single-MOSFET level shifter, what happens when both sides release the line?",
        options: [
          { id: "own-rail", text: "Each side is pulled up to its own supply voltage" },
          { id: "five", text: "Both sides go to 5 V" },
          { id: "float", text: "Both sides float at an undefined voltage" },
        ],
        correctOptionId: "own-rail",
        explanation: "The MOSFET is off, so each pull-up holds its side at its own supply.",
      },
    ],
  },
};
