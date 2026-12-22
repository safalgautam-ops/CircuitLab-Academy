import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs } from "./shared";

export const pnJunctionAndDiodes: LessonContent = {
  slug: "pn-junction-and-diodes",
  title: "Semiconductors, the PN junction and diodes",
  summary: "How doping makes silicon useful, why a PN junction conducts one way, and the diode models engineers actually use.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain n-type and p-type doping and the idea of holes.",
    "Describe forward and reverse bias of a PN junction.",
    "Use the ideal, constant-drop and exponential diode models and know when each fits.",
  ],
  prerequisites: ["ohms-law"],
  blocks: [
    {
      type: "paragraph",
      text: "Pure silicon is a poor conductor. Each atom shares its four outer electrons with its neighbours in covalent bonds, so few electrons are free to move. What makes silicon useful is that we can change its conductivity enormously by adding tiny amounts of other elements. This is called doping.",
    },
    {
      type: "paragraph",
      text: "Add an element with five outer electrons, such as phosphorus, and the extra electron is free to move. That is n-type silicon, with electrons as the majority carriers. Add an element with three outer electrons, such as boron, and one bond is left missing an electron. That gap is called a hole. A neighbouring electron can hop into it, which moves the hole the other way, so a hole behaves like a mobile positive charge. That is p-type silicon, with holes as the majority carriers.",
    },
    { type: "heading", text: "The PN junction" },
    {
      type: "paragraph",
      text: "Put p-type and n-type silicon together and electrons near the boundary diffuse into the p side, filling holes. This leaves a thin region with almost no free carriers, the depletion region, and builds up an internal voltage across it called the barrier potential. For silicon it is roughly 0.7 V at room temperature, which is where the familiar diode drop comes from.",
    },
    {
      type: "paragraph",
      text: "If you make the p side (the anode) more positive than the n side (the cathode), you push carriers towards the junction, shrink the depletion region and, once you overcome the barrier, current flows freely. That is forward bias. Reverse the voltage and the depletion region widens, so only a tiny leakage current flows. That is reverse bias, and it is why a diode acts as a one-way valve for current.",
    },
    {
      type: "diagram",
      diagram: "diode-symbol",
      alt: "On the left, the diode symbol: a filled triangle pointing at a bar, with the anode on the triangle side and the cathode on the bar side, and an arrow showing conventional current from anode to cathode. On the right, a real diode with a painted band at its cathode end.",
      caption: "The symbol points the way conventional current flows. On a real diode, the painted band marks the cathode.",
    },
    { type: "heading", text: "Diode models" },
    {
      type: "paragraph",
      text: "The full behaviour of a junction diode is described by the Shockley equation, I = I_S(e^(V/nV_T) − 1), where I_S is a tiny saturation current, n is a factor between 1 and 2, and V_T = kT/q is the thermal voltage, about 25.9 mV at 300 K. The current grows exponentially with voltage, which is why a diode seems to switch on fairly sharply.",
    },
    {
      type: "derivation",
      title: "About 60 mV per decade of current",
      steps: [
        { expression: "I ≈ I_S · e^(V/V_T)", reason: "In forward bias the exponential term dominates (taking n = 1)." },
        { expression: "I₂ / I₁ = e^((V₂ − V₁)/V_T)", reason: "Divide the equation at two operating points; I_S cancels." },
        { expression: "V₂ − V₁ = V_T · ln(I₂ / I₁)", reason: "Take the natural log." },
        { expression: "ΔV = 0.0259 × ln(10) ≈ 60 mV", reason: "For a tenfold increase in current." },
      ],
      result: "Ten times more current costs only about 60 mV more forward voltage.",
    },
    {
      type: "paragraph",
      text: "That result is why simple models work so well. Over a wide range of currents the forward voltage barely changes, so for most circuit calculations you can pick one of three approximations. The ideal model treats the diode as a perfect switch with no drop, which is fine when the supply is much larger than 0.7 V. The constant-drop model, the one you will use most, treats a conducting silicon diode as a fixed 0.7 V drop. For more accuracy you add a small series resistance, or use the full exponential model when you need real precision.",
    },
    {
      type: "reasoning",
      title: "Why the diode can be treated as 0.7 V",
      points: [
        { claim: "The diode's voltage barely changes with current.", explanation: "Ten times more current adds only about 60 mV, so over normal currents it stays close to 0.7 V." },
        { claim: "That makes it a fixed drop.", explanation: "Take it away from the supply and the rest sits across the resistor." },
        { claim: "Ohm's law does the rest.", explanation: "The resistor sets the current for the whole series loop." },
      ],
    },
    {
      type: "worked-example",
      title: "Current through a diode and resistor",
      problem: "A silicon diode and a 1 kΩ resistor are in series across 5 V, with the diode forward biased. Using the constant-drop model, find the current.",
      steps: ["The diode takes 0.7 V", "V_R = 5 − 0.7 = 4.3 V", "I = 4.3 V / 1000 Ω = 4.3 mA"],
      answer: "4.3 mA. The ideal model would say 5 mA, about 16 % high.",
    },
    {
      type: "paragraph",
      text: "Every diode also has a maximum reverse voltage. Beyond it the junction breaks down and conducts heavily in reverse. Ordinary diodes are damaged by this, but Zener diodes are designed to break down at a precise voltage, as the next lesson shows.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Where diodes hide on a board",
      text: "The multimeter's diode test applies a small current and shows the forward drop, roughly 0.5 to 0.7 V for silicon junctions, which is a quick way to identify diodes, find which pin is the cathode, and check whether a pin has protection diodes behind it. Every input pin of a chip has such diodes internally. That is why driving a 3.3 V pin with 5 V can push current through them into the supply and damage the chip, something you have to think about every time you connect your tools to a target.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.doping, refs.semiconductorDevices, refs.malvino, refs.sedraSmith],
  assessment: {
    title: "Checkpoint: diodes",
    passingPercent: 75,
    questions: [
      {
        id: "n-type",
        type: "single-choice",
        prompt: "Silicon doped with phosphorus (five outer electrons) is…",
        options: [
          { id: "n", text: "n-type, with electrons as majority carriers" },
          { id: "p", text: "p-type, with holes as majority carriers" },
          { id: "intrinsic", text: "Unchanged intrinsic silicon" },
        ],
        correctOptionId: "n",
        explanation: "The fifth electron is free to move, so phosphorus makes n-type silicon.",
      },
      {
        id: "diode-current",
        type: "numeric",
        prompt: "A forward-biased silicon diode and a 2 kΩ resistor are in series across 9 V. Using the 0.7 V model, what current flows, in milliamperes?",
        unit: "mA",
        answer: 4.15,
        relativeTolerance: 0.01,
        explanation: "I = (9 − 0.7) / 2000 = 4.15 mA.",
      },
      {
        id: "forward-bias",
        type: "single-choice",
        prompt: "A diode is forward biased when…",
        options: [
          { id: "anode-positive", text: "The anode is more positive than the cathode" },
          { id: "cathode-positive", text: "The cathode is more positive than the anode" },
          { id: "both-zero", text: "Both terminals are at 0 V" },
        ],
        correctOptionId: "anode-positive",
        explanation: "Forward bias means the p side (anode) is more positive, which lets current flow.",
      },
      {
        id: "decade",
        type: "single-choice",
        prompt: "Increasing a diode's current by ten times raises its forward voltage by roughly…",
        options: [
          { id: "60mv", text: "60 mV" },
          { id: "point-seven-volts", text: "0.7 V" },
          { id: "ten-times", text: "Ten times" },
        ],
        correctOptionId: "60mv",
        explanation: "From the exponential model, ΔV = V_T ln(10) ≈ 60 mV per decade at room temperature.",
      },
    ],
  },
};
