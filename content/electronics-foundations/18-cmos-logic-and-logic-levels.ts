import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const cmosLogicAndLogicLevels: LessonContent = {
  slug: "cmos-logic-and-logic-levels",
  title: "CMOS logic, logic levels and pull-ups",
  summary: "How gates are built from MOSFETs, what voltages count as 0 and 1, and why pull-ups, open-drain and floating pins matter.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Explain how a CMOS inverter works and why it uses almost no static power.",
    "Derive the dynamic power P = C·V²·f.",
    "Use V_IL, V_IH, V_OL and V_OH to work out noise margins.",
    "Explain push-pull, open-drain and tri-state outputs, and why inputs must not float.",
  ],
  prerequisites: ["boolean-algebra", "how-a-mosfet-works"],
  blocks: [
    {
      type: "paragraph",
      text: "Almost every digital chip is built from CMOS: complementary pairs of n-channel and p-channel MOSFETs. The simplest CMOS circuit is the inverter, and once you understand it, the other gates follow the same pattern.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "CMOS", meaning: "Complementary metal-oxide-semiconductor: logic built from matched pairs of n-channel and p-channel MOSFETs." },
        { term: "Logic level", meaning: "The voltage that counts as a 0 or a 1 for a particular chip." },
        { term: "Noise margin", meaning: "How much unwanted voltage a signal can pick up and still be read correctly." },
        { term: "Open-drain", meaning: "An output that can only pull a wire low or let go of it. A pull-up resistor supplies the high level." },
        { term: "Floating", meaning: "A wire or input that nothing is driving, so its voltage is undefined and can drift." },
      ],
    },
    {
      type: "diagram",
      diagram: "cmos-inverter",
      alt: "A CMOS inverter. A p-channel MOSFET connects the supply V_DD to the output and an n-channel MOSFET connects the output to ground. Both gates are tied together to the input.",
      caption: "A CMOS inverter. The input drives both gates, and exactly one transistor is on at a time.",
    },
    {
      type: "paragraph",
      text: "When the input is high, the nMOS turns on and connects the output to ground, while the pMOS turns off. When the input is low, the opposite happens and the output connects to the supply. In either steady state one transistor is off, so there is no path from supply to ground and almost no current flows. That is why CMOS chips use so little power when idle.",
    },
    {
      type: "derivation",
      title: "Dynamic power, P = C·V²·f",
      steps: [
        { expression: "Q = C · V_DD", reason: "Charging the output's load capacitance C to V_DD takes this much charge from the supply." },
        { expression: "E_supply = Q · V_DD = C · V_DD²", reason: "The supply delivers that charge at voltage V_DD." },
        { expression: "Stored: ½ C V_DD², lost in the pMOS: ½ C V_DD²", reason: "Half ends up in the capacitor, half is dissipated charging it." },
        { expression: "Discharge: the stored ½ C V_DD² is lost in the nMOS", reason: "When the output falls, the capacitor empties to ground." },
        { expression: "P = C · V_DD² · f", reason: "Each full charge-and-discharge cycle costs C·V_DD², repeated f times per second. This assumes the node makes one full cycle every clock period; real logic multiplies by an activity factor below 1, and it ignores leakage and short-circuit current." },
      ],
      result: "P = C V_DD² f",
    },
    {
      type: "paragraph",
      text: "This formula explains a lot about modern chips. Power grows with clock frequency, which is why chips slow their clocks when idle, and with the square of the supply voltage, which is why core voltages have fallen from 5 V to around 1 V. NAND and NOR gates follow the same idea as the inverter: a network of pMOS transistors pulls the output up, a matching network of nMOS pulls it down, and for a two-input NAND that means two pMOS in parallel and two nMOS in series.",
    },
    { type: "heading", text: "Logic levels" },
    {
      type: "paragraph",
      text: "A real input does not just test whether a voltage is above or below half the supply. The datasheet gives four numbers. V_IH is the lowest voltage guaranteed to be read as 1, and V_IL the highest guaranteed to be read as 0. Between them is a forbidden zone where the result is undefined. On the output side, V_OH is the lowest voltage a high output is guaranteed to produce and V_OL the highest voltage of a low output. The noise margins are the gaps: NM_H = V_OH − V_IH and NM_L = V_IL − V_OL. They show how much noise a signal can pick up and still be read correctly.",
    },
    {
      type: "diagram",
      diagram: "logic-levels",
      alt: "Two voltage bars from 0 volts to the supply. The left bar shows what an output gives: high above V_OH and low below V_OL. The right bar shows how an input reads: as 1 above V_IH, as 0 below V_IL, and undefined in between. Dashed lines connect them, and the gaps are labelled noise margins NM_H and NM_L.",
      caption: "Logic levels. An output promises to stay above V_OH or below V_OL; an input promises to read anything above V_IH as 1 and below V_IL as 0. The gaps between them are the noise margins.",
    },
    {
      type: "reasoning",
      title: "Why you compare output and input specs",
      points: [
        { claim: "Outputs guarantee a worst case.", explanation: "A high output is at least V_OH and a low output is at most V_OL." },
        { claim: "Inputs need a guaranteed range.", explanation: "Anything above V_IH reads as 1 and anything below V_IL reads as 0." },
        { claim: "The gap is the room for noise.", explanation: "If noise moves the signal by less than the margin, it is still read correctly." },
      ],
    },
    {
      type: "worked-example",
      title: "Can this output drive that input?",
      problem: "An output guarantees V_OH = 2.9 V and V_OL = 0.4 V. The input it drives needs V_IH = 2.3 V and V_IL = 1.0 V. What are the noise margins? (Example figures; use the datasheets for your parts.)",
      steps: ["NM_H = 2.9 − 2.3 = 0.6 V", "NM_L = 1.0 − 0.4 = 0.6 V"],
      answer: "0.6 V on both sides, so the connection works with some room for noise. A negative margin would mean the input might misread the signal.",
    },
    { type: "heading", text: "Output types and floating inputs" },
    {
      type: "paragraph",
      text: "A normal push-pull output actively drives both high and low, as in the inverter. An open-drain output only has the nMOS: it can pull the line low or let go, and a pull-up resistor supplies the high level. Several open-drain outputs can share one wire safely, because the worst that happens is that two of them pull low together. That is how I²C and many interrupt and reset lines work. A tri-state output adds a third state, high impedance, where it lets go of the line entirely so another device can drive it, which is how shared data buses work.",
    },
    {
      type: "paragraph",
      text: "A CMOS input is just the gates of a pair of MOSFETs, so if nothing drives it, it floats. It can drift into the forbidden zone, pick up noise from nearby signals, read random values, and even sit half on and waste current. Every unused input should be tied high or low, often through a pull-up or pull-down resistor. Microcontrollers usually have internal pull-ups you can enable in software.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Pull-ups tell you a lot",
      text: "When you find a test pad held high through a resistor, it is often an active-low reset, a boot-mode pin or an open-drain bus. Measuring which pins are pulled up or down, and to what voltage, is one of the fastest ways to guess what an unlabelled debug header does: JTAG and SWD lines often have pull-ups, and a UART transmit line idles high. Boot-mode pins are especially interesting, because changing their level at reset can make a chip enter a bootloader. Always check the logic voltage first and match your tools to it.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.sedraSmith, refs.semiconductorDevices, tutorials.sf_logic_levels, tutorials.sf_pull_up_resistors, topicVideos.yt_W40l_Kvzb1A],
  assessment: {
    title: "Checkpoint: CMOS and logic levels",
    passingPercent: 75,
    questions: [
      {
        id: "static",
        type: "single-choice",
        prompt: "Why does a CMOS inverter draw almost no current when its input is steady?",
        options: [
          { id: "one-off", text: "One of its two transistors is always off, so there is no path from supply to ground" },
          { id: "small", text: "Its transistors are very small" },
          { id: "resistor", text: "It has a large series resistor" },
        ],
        correctOptionId: "one-off",
        explanation: "In either steady state, either the pMOS or the nMOS is off, which breaks the supply-to-ground path.",
      },
      {
        id: "dynamic-power",
        type: "numeric",
        prompt: "A node with 1 pF of capacitance completes 10 million full charge-and-discharge cycles per second on a 3.3 V supply. What is its dynamic power, in microwatts?",
        unit: "µW",
        answer: 108.9,
        relativeTolerance: 0.01,
        explanation: "P = C·V²·f = 1 × 10⁻¹² × 3.3² × 10 × 10⁶ ≈ 108.9 µW.",
      },
      {
        id: "open-drain",
        type: "single-choice",
        prompt: "What supplies the high level on an open-drain line such as I²C?",
        options: [
          { id: "pullup", text: "A pull-up resistor" },
          { id: "pmos", text: "The output's pMOS transistor" },
          { id: "nothing", text: "Nothing, the line floats high by itself" },
        ],
        correctOptionId: "pullup",
        explanation: "Open-drain outputs can only pull low; a pull-up resistor provides the high level.",
      },
      {
        id: "noise-margin",
        type: "numeric",
        prompt: "An output guarantees V_OL = 0.4 V and the input needs V_IL = 0.8 V. What is the low noise margin, in volts?",
        unit: "V",
        answer: 0.4,
        relativeTolerance: 0.01,
        explanation: "NM_L = V_IL − V_OL = 0.8 − 0.4 = 0.4 V.",
      },
    ],
  },
};
