import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const bjtAsASwitch: LessonContent = {
  slug: "bjt-as-a-switch",
  title: "The bipolar transistor as a switch",
  summary: "How a small base current controls a large collector current, and how to use a BJT to switch a load from a microcontroller pin.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Describe the three terminals and three operating regions of an NPN transistor.",
    "Use I_C = β·I_B and I_E = I_C + I_B.",
    "Design a saturated BJT switch, including the base resistor and a flyback diode.",
  ],
  prerequisites: ["diodes-in-practice"],
  blocks: [
    {
      type: "paragraph",
      text: "A bipolar junction transistor (BJT) is three layers of doped silicon, either NPN or PNP, with terminals called the emitter, base and collector. The key idea is that a small current into the base controls a much larger current from collector to emitter. That makes it both an amplifier and an electronic switch. This lesson focuses on the switch, because that is how you will meet BJTs on most digital boards.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Transistor", meaning: "A three-terminal part where a small signal on one terminal controls a much larger current through the other two. It can act as a switch or an amplifier." },
        { term: "BJT", meaning: "Bipolar junction transistor, a transistor made of three layers of doped silicon: n-p-n or p-n-p." },
        { term: "Emitter, base and collector", meaning: "The BJT's three terminals. A small current into the base controls a larger current from collector to emitter." },
        { term: "Current gain (β, “beta”)", meaning: "How many times larger the collector current is than the base current." },
      ],
    },
    {
      type: "diagram",
      diagram: "npn-switch",
      alt: "A low-side NPN switch. A GPIO pin drives the base through resistor R_B. The load connects from the supply V_CC to the collector, and the emitter goes to ground. Arrows show base current I_B and collector current I_C.",
      caption: "An NPN transistor as a low-side switch. The arrow on the emitter points away from the base, which marks an NPN transistor.",
    },
    {
      type: "diagram",
      diagram: "npn-layers",
      alt: "Three blocks side by side: a wide emitter of n-type silicon, a thin base of p-type silicon and a wide collector of n-type silicon. A big arrow shows most electrons crossing from the emitter through the base to the collector, and a small arrow shows a few leaving through the base.",
      caption: "Inside an NPN transistor. Because the base is so thin, most electrons from the emitter shoot straight through it into the collector. Only a few leave through the base, which is why a small base current controls a big collector current.",
    },
    {
      type: "paragraph",
      text: "The base-emitter junction is a diode, so it starts conducting at roughly 0.7 V, just like the diodes in the previous lessons. Once it conducts, electrons from the heavily doped emitter cross the very thin base, and most of them are swept on into the collector. Only a small fraction leave through the base. The ratio between the two currents is the current gain, β (also written h_FE).",
    },
    {
      type: "derivation",
      title: "How the three currents relate",
      steps: [
        { expression: "I_C = β · I_B", reason: "In the active region the collector current is β times the base current." },
        { expression: "I_E = I_C + I_B", reason: "KCL: everything that enters through the collector and base leaves through the emitter." },
        { expression: "I_E = (β + 1) · I_B", reason: "Substitute I_C." },
        { expression: "α = I_C / I_E = β / (β + 1)", reason: "α is the fraction of emitter current that reaches the collector, just below 1." },
      ],
      result: "I_C = β I_B,  I_E = (β + 1) I_B,  α = β / (β + 1)",
    },
    {
      type: "paragraph",
      text: "β is typically somewhere around 50 to 300 for small transistors, but it varies a lot between parts of the same type and with temperature and current. Good designs never depend on its exact value. Check the datasheet for the minimum and design around that.",
    },
    { type: "heading", text: "Three regions" },
    {
      type: "table",
      caption: "Operating regions of an NPN transistor",
      headers: ["Region", "Base-emitter", "Behaviour", "Used for"],
      rows: [
        ["Cutoff", "below about 0.6 V", "almost no current flows", "switch off"],
        ["Active", "about 0.7 V", "I_C = β·I_B", "amplifiers"],
        ["Saturation", "about 0.7 V, more base current than needed", "V_CE falls to a few tenths of a volt", "switch on"],
      ],
    },
    { type: "heading", text: "Designing the switch" },
    {
      type: "paragraph",
      text: "For a switch you want the transistor fully off or fully on. Fully on means saturation: the collector-emitter voltage drops to a few tenths of a volt and the load gets nearly the whole supply. To be sure of saturation despite β varying, designers size the base current as if β were only 10, even though a typical β is closer to 100. The base then gets about ten times more current than a typical β would need. This design choice is called a forced β of 10. Transistor datasheets give V_CE(sat) and V_BE(sat) measured at I_C/I_B = 10 for this reason, so check those values and the maximum collector current for your part. A load is placed between the supply and the collector, and the emitter goes to ground. This is called a low-side switch.",
    },
    {
      type: "reasoning",
      title: "Why the base gets extra current",
      points: [
        { claim: "β is unreliable.", explanation: "It varies a lot between parts and with temperature, so designing with a typical value risks the transistor not turning fully on." },
        { claim: "Extra base current guarantees saturation.", explanation: "A forced β of 10 gives far more base current than needed, so the transistor stays fully on even with a weak part." },
        { claim: "The base behaves like a diode.", explanation: "It takes about 0.7 V, so the base resistor gets the pin voltage minus 0.7 V." },
      ],
    },
    {
      type: "worked-example",
      title: "Driving a 50 mA load from a 3.3 V pin",
      problem: "A microcontroller pin outputs 3.3 V. You want an NPN transistor to switch a 50 mA load. Find the base resistor using a forced β of 10.",
      steps: [
        "I_B = I_C / 10 = 50 mA / 10 = 5 mA",
        "Voltage across the base resistor: 3.3 − 0.7 = 2.6 V",
        "R_B = 2.6 V / 5 mA = 520 Ω, so use 510 Ω",
        "Check that the pin can source 5 mA safely in its datasheet",
      ],
      answer: "About 510 Ω.",
    },
    {
      type: "paragraph",
      text: "If the load is a relay coil or motor, add a flyback diode across it, as in the diodes lesson. Without it, the voltage spike at turn-off can destroy the transistor. A PNP transistor works the same way with all polarities reversed and is used as a high-side switch between the supply and the load. A microcontroller pin can only turn a PNP off if the supply on its emitter is no higher than the pin's high voltage; with a 3.3 V pin and a 5 V load supply, the PNP never turns off, so a small NPN is added to drive its base.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Spotting BJT switches on a board",
      text: "A small three-pin part with a resistor going to its base from a chip pin and a load on its collector is almost always a BJT switch. Tracing them tells you which chip pin controls which LED, relay or power rail. That is often how you discover a hidden power-enable line or find which pin resets a device.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.semiconductorDevices, refs.malvino, refs.sedraSmith, tutorials.sf_transistors, topicVideos.yt_7LGBXG7td3Q, topicVideos.yt_VJJuxQk5fTY],
  assessment: {
    title: "Checkpoint: BJT switch",
    passingPercent: 75,
    questions: [
      {
        id: "collector-current",
        type: "numeric",
        prompt: "An NPN transistor in the active region has β = 100 and I_B = 20 µA. What is I_C, in milliamperes?",
        unit: "mA",
        answer: 2,
        relativeTolerance: 0.01,
        explanation: "I_C = β·I_B = 100 × 20 µA = 2 mA.",
      },
      {
        id: "emitter-current",
        type: "numeric",
        prompt: "For the same transistor, what is the emitter current, in milliamperes?",
        unit: "mA",
        answer: 2.02,
        relativeTolerance: 0.005,
        explanation: "I_E = I_C + I_B = 2 mA + 0.02 mA = 2.02 mA.",
      },
      {
        id: "base-resistor",
        type: "numeric",
        prompt: "A 5 V logic output drives a BJT switching 100 mA with a forced β of 10. Using V_BE = 0.7 V, what base resistor is needed, in ohms?",
        unit: "Ω",
        answer: 430,
        relativeTolerance: 0.01,
        explanation: "I_B = 100 mA / 10 = 10 mA, and R_B = (5 − 0.7) / 0.01 = 430 Ω.",
      },
      {
        id: "saturation",
        type: "single-choice",
        prompt: "Which region should a transistor be in when it is used as a switch that is turned on?",
        options: [
          { id: "saturation", text: "Saturation" },
          { id: "active", text: "Active" },
          { id: "cutoff", text: "Cutoff" },
        ],
        correctOptionId: "saturation",
        explanation: "In saturation V_CE is only a few tenths of a volt, so the switch wastes little power and the load gets nearly the full supply.",
      },
    ],
  },
};
