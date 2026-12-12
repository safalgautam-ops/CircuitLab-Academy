import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const howAMosfetWorks: LessonContent = {
  slug: "how-a-mosfet-works",
  title: "How a MOSFET works",
  summary: "The transistor inside every modern chip: gate, threshold voltage, channel, and the square-law equations.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Describe the structure of an n-channel enhancement MOSFET and why its gate draws no DC current.",
    "Explain threshold voltage and overdrive voltage.",
    "Use the triode and saturation equations, and derive where one turns into the other.",
  ],
  prerequisites: ["bjt-as-a-switch"],
  blocks: [
    {
      type: "paragraph",
      text: "The metal-oxide-semiconductor field-effect transistor, or MOSFET, is the most manufactured device in history. A modern processor contains billions of them. Where a BJT is controlled by a base current, a MOSFET is controlled by the voltage on its gate, and that gate is insulated from everything else.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "MOSFET", meaning: "Metal-oxide-semiconductor field-effect transistor: a transistor controlled by voltage instead of current." },
        { term: "Gate, source and drain", meaning: "The MOSFET's terminals. The voltage on the gate controls current flowing between source and drain." },
        { term: "Oxide", meaning: "A very thin layer of glass-like insulator (silicon dioxide) between the gate and the silicon. No current can flow through it." },
        { term: "Threshold voltage (V_t)", meaning: "The gate-to-source voltage at which the MOSFET starts to conduct. Datasheets call it V_GS(th) and measure it at a small drain current such as 250 µA, so the MOSFET is far from fully on there." },
        { term: "Channel", meaning: "The thin conducting path that forms under the gate and connects source to drain." },
      ],
    },
    {
      type: "paragraph",
      text: "An n-channel MOSFET has a source and a drain, both n-type regions, sitting in a p-type body. Above the gap between them is a very thin layer of silicon dioxide, and on top of that the gate electrode. Because the oxide is an insulator, no DC current flows into the gate. The gate and the silicon under it form a small capacitor.",
    },
    {
      type: "diagram",
      diagram: "mosfet-channel",
      alt: "Two cross-sections of an n-channel MOSFET. Each shows a p-type body with an n-type source and drain at the top corners, and a gate sitting on a thin oxide layer between them. In the top picture, with the gate below threshold, there is no channel. In the bottom picture, with the gate above threshold, a thin channel of electrons connects source and drain under the oxide.",
      caption: "A MOSFET seen from the side. A positive gate voltage pulls electrons up under the oxide. Above the threshold voltage they form a channel that connects source and drain.",
    },
    {
      type: "paragraph",
      text: "Put a positive voltage on the gate relative to the source and it attracts electrons to the surface just under the oxide. Once the gate-source voltage V_GS passes the threshold voltage V_t, enough electrons gather to form a thin n-type channel connecting source and drain, and current can flow. The amount by which V_GS exceeds the threshold is called the overdrive voltage, V_OV = V_GS − V_t. More overdrive means a stronger channel.",
    },
    {
      type: "table",
      caption: "Operating regions of an n-channel enhancement MOSFET",
      headers: ["Region", "Condition", "Behaviour"],
      rows: [
        ["Cutoff", "V_GS < V_t", "no channel, almost no current"],
        ["Triode", "V_GS > V_t and V_DS < V_OV", "acts like a voltage-controlled resistor"],
        ["Saturation", "V_GS > V_t and V_DS ≥ V_OV", "current set by V_GS, nearly independent of V_DS"],
      ],
    },
    {
      type: "paragraph",
      text: "Notice that “saturation” means opposite things for the two transistor types. A saturated BJT is a switch that is fully on, while a saturated MOSFET is in its constant-current region, used for amplifiers. A MOSFET switch that is fully on is operating in the triode region. Some datasheets and application notes use “saturated” loosely to mean a MOSFET that is fully on, so check which meaning a document intends.",
    },
    { type: "heading", text: "The square-law equations" },
    {
      type: "paragraph",
      text: "A simple model of the channel gives two equations used throughout textbooks such as Sedra and Smith. The constant k_n′(W/L) bundles the process and the transistor's width-to-length ratio and is measured in A/V². In the triode region, i_D = k_n′(W/L)[V_OV·v_DS − ½v_DS²]. For small v_DS this is roughly i_D ≈ k_n′(W/L)V_OV·v_DS, a resistor whose value is set by the gate.",
    },
    {
      type: "derivation",
      title: "Where triode becomes saturation",
      steps: [
        { expression: "i_D = k_n′(W/L) [V_OV · v_DS − ½ v_DS²]", reason: "Triode equation." },
        { expression: "di_D/dv_DS = k_n′(W/L) (V_OV − v_DS) = 0", reason: "The current stops rising when the slope reaches zero." },
        { expression: "v_DS = V_OV", reason: "This is the edge of saturation, where the channel pinches off at the drain end." },
        { expression: "i_D = ½ k_n′(W/L) V_OV²", reason: "Substitute v_DS = V_OV back into the triode equation." },
      ],
      result: "Saturation: i_D = ½ k_n′(W/L)(V_GS − V_t)², for v_DS ≥ V_OV",
    },
    {
      type: "reasoning",
      title: "Why the current depends on V_OV squared",
      points: [
        { claim: "Only the voltage above threshold builds the channel.", explanation: "Below V_t nothing conducts, so what counts is the overdrive, V_GS − V_t." },
        { claim: "More overdrive gives more charge and a stronger push.", explanation: "Both effects grow with V_OV, which is why the current grows with its square." },
        { claim: "Past pinch-off, V_DS stops mattering.", explanation: "Once V_DS is at least V_OV, extra drain voltage hardly raises the current." },
      ],
    },
    {
      type: "worked-example",
      title: "Drain current in saturation",
      problem: "An n-channel MOSFET has k_n′(W/L) = 2 mA/V² and V_t = 1 V. With V_GS = 3 V and V_DS large enough for saturation, find i_D and the minimum V_DS.",
      steps: ["V_OV = 3 − 1 = 2 V", "i_D = ½ × 2 mA/V² × (2 V)² = 4 mA", "Saturation needs V_DS ≥ V_OV = 2 V"],
      answer: "4 mA, as long as V_DS is at least 2 V.",
    },
    {
      type: "paragraph",
      text: "A p-channel MOSFET is the mirror image: n-type body, p-type source and drain, and it turns on when the gate is pulled sufficiently below the source. Pairing n-channel and p-channel devices gives CMOS, which you will meet in the digital logic course.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Why the gate matters",
      text: "Because the gate is an insulated capacitor, a floating MOSFET gate can drift to any voltage and turn the transistor half on, so circuits tie the gate of a discrete MOSFET to a defined level through a resistor whenever it could otherwise float. The same insulation makes MOSFETs sensitive to static: the thin oxide can be punctured by a discharge you would not even feel. Ground yourself before handling boards, especially when probing exposed chip pins.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.semiconductorDevices, refs.sedraSmith, refs.malvino, tutorials.sf_transistors, topicVideos.yt_Bfvyj88Hs_o],
  assessment: {
    title: "Checkpoint: MOSFET operation",
    passingPercent: 75,
    questions: [
      {
        id: "gate-current",
        type: "single-choice",
        prompt: "Why does a MOSFET's gate draw essentially no DC current?",
        options: [
          { id: "oxide", text: "It is insulated from the channel by a thin oxide layer" },
          { id: "small", text: "It is very small" },
          { id: "reverse", text: "It is always reverse biased" },
        ],
        correctOptionId: "oxide",
        explanation: "The gate sits on silicon dioxide, an insulator, so it behaves like a capacitor.",
      },
      {
        id: "sat-current",
        type: "numeric",
        prompt: "A MOSFET has k_n′(W/L) = 4 mA/V² and V_t = 0.5 V. In saturation with V_GS = 1.5 V, what is i_D, in milliamperes?",
        unit: "mA",
        answer: 2,
        relativeTolerance: 0.01,
        explanation: "V_OV = 1 V, so i_D = ½ × 4 × 1² = 2 mA.",
      },
      {
        id: "region",
        type: "single-choice",
        prompt: "A MOSFET used as a fully-on switch operates in which region?",
        options: [
          { id: "triode", text: "Triode" },
          { id: "saturation", text: "Saturation" },
          { id: "cutoff", text: "Cutoff" },
        ],
        correctOptionId: "triode",
        explanation: "With a small V_DS the MOSFET acts like a low resistance, which is the triode region. Saturation is the constant-current region used for amplifiers.",
      },
      {
        id: "overdrive",
        type: "numeric",
        prompt: "What is the overdrive voltage when V_GS = 2.5 V and V_t = 0.7 V, in volts?",
        unit: "V",
        answer: 1.8,
        relativeTolerance: 0.01,
        explanation: "V_OV = V_GS − V_t = 2.5 − 0.7 = 1.8 V.",
      },
    ],
  },
};
