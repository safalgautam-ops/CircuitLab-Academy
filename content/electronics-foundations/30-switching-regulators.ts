import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const switchingRegulators: LessonContent = {
  slug: "switching-regulators",
  title: "Buck and boost converters",
  summary: "How switching regulators change voltage efficiently with a switch, an inductor and a capacitor.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain how a buck converter steps voltage down.",
    "Derive V_out = D × V_in for an ideal buck converter.",
    "Use V_out = V_in / (1 − D) for a boost converter and compare switching with linear regulators.",
  ],
  prerequisites: ["linear-regulators-and-ldos"],
  blocks: [
    {
      type: "paragraph",
      text: "A linear regulator throws away the extra voltage as heat. A switching regulator avoids that by switching the input on and off very quickly and smoothing the result with an inductor and a capacitor. Because an ideal switch wastes no power when fully on or fully off, switching regulators can be far more efficient, which is why phones, laptops and USB chargers use them.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Switching regulator", meaning: "A regulator that switches its input on and off rapidly and filters the result to get a steady output." },
        { term: "Buck converter", meaning: "A switching regulator that steps voltage down." },
        { term: "Boost converter", meaning: "A switching regulator that steps voltage up." },
        { term: "Duty cycle (D)", meaning: "The fraction of each switching cycle the switch is on, from 0 to 1. You met it as PWM in the signals lesson." },
        { term: "Ripple", meaning: "The small remaining wobble on the output of a switching regulator." },
      ],
    },
    {
      type: "diagram",
      diagram: "buck-converter",
      alt: "A buck converter: the input supply feeds a switch controlled by PWM. After the switch, a diode goes down to ground, and an inductor leads on to the output, where a capacitor and the load both connect to ground.",
      caption: "A buck converter. The switch chops the input; the inductor and capacitor smooth the pulses into a steady, lower voltage. The diode keeps the inductor's current flowing while the switch is off.",
    },
    {
      type: "paragraph",
      text: "While the switch is on, the input drives current through the inductor to the output, and the inductor stores energy. When the switch turns off, the inductor refuses to let its current stop suddenly, so it keeps pushing current to the output through the diode, using its stored energy. The capacitor smooths out what is left. The output ends up at the average of the chopped input, set by how long the switch is on in each cycle. Many modern low-voltage buck regulators replace the diode with a second transistor, called a synchronous rectifier, that turns on while the main switch is off. It avoids the diode's voltage drop, which matters most when the output is only a volt or two.",
    },
    {
      type: "derivation",
      title: "V_out = D × V_in for an ideal buck converter",
      steps: [
        { expression: "Switch on (time D·T): v_L = V_in − V_out", reason: "The inductor sits between the input and the output." },
        { expression: "Switch off (time (1 − D)·T): v_L = −V_out", reason: "The inductor now connects between ground (through the diode) and the output." },
        { expression: "(V_in − V_out) · D·T = V_out · (1 − D)·T", reason: "In steady operation the inductor's current ends each cycle where it started, so its average voltage over a cycle must be zero. This assumes the inductor current never falls to zero during the cycle, called continuous conduction." },
        { expression: "V_out = D × V_in", reason: "Expand and cancel: D·V_in − D·V_out = V_out − D·V_out." },
      ],
      result: "Buck: V_out = D × V_in  (ideal, continuous conduction)",
    },
    {
      type: "diagram",
      diagram: "boost-converter",
      alt: "A boost converter: the input supply feeds an inductor. After the inductor, a switch controlled by PWM goes down to ground, and a diode pointing towards the output leads on to the output, where a capacitor and the load both connect to ground.",
      caption: "A boost converter uses the same three parts rearranged. The switch now goes to ground after the inductor, and the diode feeds the output.",
    },
    {
      type: "paragraph",
      text: "While the switch is on, it connects the inductor straight across the input, so current builds up in the inductor and it stores energy. The diode stops the output capacitor from discharging back through the switch. When the switch turns off, the inductor again refuses to let its current stop, so the voltage at its right-hand end rises until the diode conducts. The inductor's voltage now adds to the input voltage, pushing current into the output at a higher voltage than the input. The longer the switch stays on in each cycle, the more energy the inductor stores and the higher the output climbs. In practice losses limit how far a real boost converter can step up, and because the inductor and diode form a direct path from input to output, a basic boost converter cannot switch its output fully off or protect against a short on it. At very light loads both converters can leave continuous conduction, and the simple formulas no longer hold; the control circuit adjusts D to compensate.",
    },
    {
      type: "derivation",
      title: "V_out = V_in / (1 − D) for an ideal boost converter",
      steps: [
        { expression: "Switch on (time D·T): v_L = V_in", reason: "The inductor sits between the input and ground through the closed switch." },
        { expression: "Switch off (time (1 − D)·T): v_L = V_in − V_out", reason: "The inductor now connects between the input and the output through the diode. This is negative, because the output is higher than the input." },
        { expression: "V_in · D·T + (V_in − V_out) · (1 − D)·T = 0", reason: "As for the buck converter, the inductor's average voltage over a cycle must be zero in steady operation." },
        { expression: "V_out = V_in / (1 − D)", reason: "Expand: V_in·D + V_in − V_in·D − V_out·(1 − D) = 0, so V_in = V_out·(1 − D)." },
      ],
      result: "Boost: V_out = V_in / (1 − D)  (ideal, continuous conduction)",
    },
    {
      type: "reasoning",
      title: "Why the duty cycle sets the output",
      points: [
        { claim: "The inductor cannot keep gaining or losing current.", explanation: "If its current grew every cycle it would run away, so over a whole cycle the volts pushing it up and down must balance." },
        { claim: "That balance fixes the output.", explanation: "For the buck converter it settles at the input multiplied by the fraction of time the switch is on. For the boost converter the inductor's voltage adds to the input, so the output rises as that fraction grows." },
      ],
    },
    {
      type: "worked-example",
      title: "Choosing a duty cycle",
      problem: "An ideal buck converter makes 3.3 V from 12 V. What duty cycle does it need? And what duty cycle does an ideal boost converter need to make 5 V from a 3.7 V battery?",
      steps: ["Buck: D = V_out / V_in = 3.3 / 12 ≈ 0.275, so the switch is on 27.5 % of the time", "Boost: V_out = V_in / (1 − D), so 1 − D = 3.7 / 5 = 0.74", "D = 0.26"],
      answer: "About 27.5 % for the buck and 26 % for the boost. Real converters adjust D slightly to make up for their losses.",
    },
    {
      type: "paragraph",
      text: "Real switching regulators are not perfect, but they typically reach 80 to 95 % efficiency at moderate loads (check the efficiency graph in the regulator's datasheet, which usually drops at light load), far better than a linear regulator dropping a large voltage. The price is complexity and noise: the fast switching produces ripple on the output and electromagnetic interference, which is why sensitive analogue circuits are sometimes powered by a switching regulator followed by an LDO to clean up the result.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Recognising switchers on a board",
      text: "A small chip with an inductor right next to it, often with a few chunky capacitors, is almost always a switching regulator. Its switching noise shows up on an oscilloscope as a regular ripple on the rail, and it also spreads into nearby signals and power measurements, which matters when you try power analysis or look for glitches on a rail.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.malvino, refs.selfInductance, topicVideos.yt_cM7t1Mpu7s4, topicVideos.yt_vQtKPedhi84],
  assessment: {
    title: "Checkpoint: switching regulators",
    passingPercent: 75,
    questions: [
      {
        id: "buck",
        type: "numeric",
        prompt: "An ideal buck converter makes 5 V from 24 V. What duty cycle does it need, as a decimal between 0 and 1?",
        unit: "",
        answer: 0.208,
        relativeTolerance: 0.01,
        explanation: "D = 5 / 24 ≈ 0.208.",
      },
      {
        id: "boost",
        type: "numeric",
        prompt: "An ideal boost converter makes 12 V from 5 V. What duty cycle does it need, as a decimal?",
        unit: "",
        answer: 0.583,
        relativeTolerance: 0.01,
        explanation: "1 − D = 5 / 12, so D = 1 − 0.417 ≈ 0.583.",
      },
      {
        id: "why-efficient",
        type: "single-choice",
        prompt: "Why can a switching regulator be much more efficient than a linear one?",
        options: [
          { id: "switch", text: "Its switch is either fully on or fully off, so it wastes little power" },
          { id: "no-current", text: "It draws no current from the input" },
          { id: "bigger", text: "It uses bigger resistors" },
        ],
        correctOptionId: "switch",
        explanation: "An ideal switch has no voltage across it when on and no current through it when off, so it dissipates almost nothing.",
      },
    ],
  },
};
