import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const capacitorsAndRcCircuits: LessonContent = {
  slug: "capacitors-and-rc-circuits",
  title: "Capacitors and RC circuits",
  summary: "How capacitors store charge, why voltage across them cannot jump, and what the RC time constant tells you.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Use Q = CV and the energy formula U = ½CV².",
    "Derive the charging curve of an RC circuit and use the time constant τ = RC.",
    "Explain what decoupling capacitors do and why they sit next to every chip.",
  ],
  prerequisites: ["voltage-and-current-dividers"],
  blocks: [
    {
      type: "paragraph",
      text: "A capacitor is two conductors separated by an insulator. Push charge onto one plate and an equal charge leaves the other, so a voltage builds up between them. The amount of charge it stores per volt is its capacitance, measured in farads (F). Real parts are usually microfarads (µF), nanofarads (nF) or picofarads (pF).",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Capacitor", meaning: "A part made of two metal plates separated by an insulator. It stores electric charge." },
        { term: "Capacitance (C)", meaning: "How much charge a capacitor stores for each volt across it. Measured in farads (F), usually µF, nF or pF." },
        { term: "Dielectric", meaning: "The insulating material between a capacitor's plates." },
        { term: "Time constant (τ, “tau”)", meaning: "τ = R × C. It tells you how quickly a capacitor charges or discharges through a resistor." },
      ],
    },
    {
      type: "diagram",
      diagram: "capacitor-structure",
      alt: "Two vertical metal plates with a shaded insulator between them. The left plate is marked with plus signs and labelled plus Q, the right plate with minus signs and labelled minus Q. Wires lead out from each plate.",
      caption: "Inside a capacitor: two metal plates separated by an insulator. Charging pushes positive charge onto one plate and pulls the same amount off the other.",
    },
    {
      type: "equation",
      expression: "Q = C × V",
      description: "The charge on a capacitor is its capacitance times the voltage across it.",
      inWords: "The charge stored equals the capacitance times the voltage. Capacitance is how many coulombs the capacitor holds for each volt, so doubling the voltage doubles the stored charge.",
      variables: [
        { symbol: "Q", meaning: "stored charge", unit: "coulomb (C)" },
        { symbol: "C", meaning: "capacitance", unit: "farad (F)" },
        { symbol: "V", meaning: "voltage across the capacitor", unit: "volt (V)" },
      ],
    },
    {
      type: "paragraph",
      text: "Differentiate Q = CV and you get the most useful form: i = C·dv/dt. Current only flows while the voltage is changing, and a sudden jump in voltage would need infinite current. That is why a capacitor's voltage always changes smoothly, and why capacitors block steady DC but pass changing signals.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Rate of change (dv/dt)", meaning: "How fast the voltage is changing each second. i = C·dv/dt means a capacitor only passes current while its voltage is changing." },
        { term: "Integral (∫)", meaning: "A way of adding up lots of tiny pieces. Below, it adds up the tiny bits of energy needed to push each small amount of charge onto the plates." },
        { term: "e", meaning: "A special number, about 2.718. e^(−t/τ) shrinks smoothly towards zero as time passes, which describes how a capacitor fills up and then levels off." },
      ],
    },
    {
      type: "derivation",
      title: "Energy stored, U = ½CV²",
      steps: [
        { expression: "dU = v · dq", reason: "Moving a small charge dq onto the capacitor at voltage v takes energy v·dq." },
        { expression: "v = q / C", reason: "The voltage grows as charge builds up." },
        { expression: "U = ∫₀^Q (q / C) dq = Q² / 2C", reason: "Add up the energy from empty to full charge Q." },
        { expression: "U = ½ C V²", reason: "Substitute Q = CV." },
      ],
      result: "U = ½ C V²",
    },
    { type: "heading", text: "Charging through a resistor" },
    {
      type: "paragraph",
      text: "Connect a capacitor to a supply through a resistor. At first the capacitor is empty, so all the supply voltage sits across the resistor and the current is large. As the capacitor charges, its voltage rises, the resistor has less voltage left, and the current falls. The result is a curve that rises quickly and then levels off.",
    },
    {
      type: "derivation",
      title: "The RC charging curve",
      steps: [
        { expression: "V_s = i·R + v_C", reason: "KVL around the loop of supply, resistor and capacitor." },
        { expression: "i = C · dv_C/dt", reason: "Capacitor current." },
        { expression: "RC · dv_C/dt = V_s − v_C", reason: "Substitute i into the loop equation." },
        { expression: "v_C(t) = V_s (1 − e^(−t/RC))", reason: "Solve with v_C = 0 at t = 0. Substituting back confirms it satisfies the equation." },
      ],
      result: "v_C(t) = V_s (1 − e^(−t/τ)),  τ = RC",
    },
    {
      type: "diagram",
      diagram: "rc-charging-curve",
      alt: "A graph of capacitor voltage as a percentage of the supply against time measured in time constants. The curve rises quickly at first, reaches 63 percent after one time constant, and levels off near 99 percent after five.",
      caption: "How a capacitor charges through a resistor, plotted from v = V_s(1 − e^(−t/τ)). It rises fast, then slows as it gets close to the supply voltage.",
    },
    {
      type: "paragraph",
      text: "The time constant τ = RC sets the speed. After one τ the capacitor reaches about 63 % of the supply, and after five τ it is above 99 %, which engineers treat as fully charged. Discharging follows the mirror image, v_C = V₀·e^(−t/τ).",
    },
    {
      type: "reasoning",
      title: "Why RC sets the speed",
      points: [
        { claim: "A bigger capacitor needs more charge.", explanation: "At the same voltage it holds more coulombs, so it takes longer to fill." },
        { claim: "A bigger resistor slows the flow.", explanation: "Less current means the charge arrives more slowly." },
        { claim: "So the time scales with R times C.", explanation: "Ohms times farads is seconds, and after one τ the capacitor has reached about 63 % of the supply." },
      ],
    },
    {
      type: "worked-example",
      title: "A one-second delay",
      problem: "A 10 kΩ resistor charges a 100 µF capacitor from 5 V. What is τ, and what is the capacitor voltage after one τ?",
      steps: ["τ = RC = 10 000 × 100 × 10⁻⁶ = 1.0 s", "v_C(τ) = 5 × (1 − e⁻¹) = 5 × 0.632 ≈ 3.16 V"],
      answer: "τ = 1 s, and the capacitor reaches about 3.16 V after one second.",
    },
    {
      type: "paragraph",
      text: "Capacitors in parallel add, C_total = C₁ + C₂, because the plate areas add. In series they combine like parallel resistors. The energy matters for safety: a 1000 µF capacitor at 12 V holds 72 mJ, harmless, but large capacitors in power supplies can hold a dangerous charge long after the device is unplugged.",
    },
    { type: "heading", text: "Decoupling capacitors" },
    {
      type: "paragraph",
      text: "Look at any circuit board and you will find small capacitors, often 100 nF, right next to the power pins of every chip. A digital chip draws its current in short spikes every time its transistors switch. The long traces from the power supply have resistance and inductance, so they cannot deliver those spikes instantly and the chip's supply voltage would dip. The nearby capacitor supplies the charge for each spike locally. For example, a 100 mA spike lasting 10 ns drains 1 nC, which only drops a 100 nF capacitor by ΔV = IΔt/C = 0.01 V.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Why this matters for hardware hacking",
      text: "Voltage glitching attacks work by making a chip's supply dip for a few nanoseconds at exactly the right moment so that one instruction misbehaves, for example a check that decides whether debug access is allowed. Decoupling capacitors smooth out exactly those dips, which is why researchers often remove some of them to make glitches land. It is also why chip designers add brown-out detectors. The RC time constant also explains why a pull-up resistor and the capacitance of a long wire limit how fast a signal can switch, which you will see in the next lesson.",
    },
    {
      type: "paragraph",
      text: "Common mistakes: forgetting that capacitor voltage cannot change instantly, mixing up µF and nF (1 µF is 1000 nF), and assuming an unplugged board is safe to touch when it has large capacitors. Electrolytic capacitors are also polarised, and connecting one backwards can make it fail violently.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.capacitance, refs.capacitorEnergy, refs.rcCircuits, refs.malvino, tutorials.sf_capacitors, topicVideos.yt_X4EUwTwZ110, topicVideos.yt_BimpNou0orc],
  assessment: {
    title: "Checkpoint: capacitors",
    passingPercent: 75,
    questions: [
      {
        id: "tau",
        type: "numeric",
        prompt: "What is the time constant of a 10 kΩ resistor with a 1 µF capacitor, in milliseconds?",
        unit: "ms",
        answer: 10,
        relativeTolerance: 0.01,
        explanation: "τ = RC = 10 000 × 1 × 10⁻⁶ = 0.01 s = 10 ms.",
      },
      {
        id: "energy",
        type: "numeric",
        prompt: "How much energy does a 1000 µF capacitor store at 12 V, in joules?",
        unit: "J",
        answer: 0.072,
        relativeTolerance: 0.01,
        explanation: "U = ½CV² = 0.5 × 1000 × 10⁻⁶ × 144 = 0.072 J.",
      },
      {
        id: "five-tau",
        type: "single-choice",
        prompt: "After about how many time constants is an RC circuit considered fully charged?",
        options: [
          { id: "one", text: "1" },
          { id: "two", text: "2" },
          { id: "five", text: "5" },
          { id: "hundred", text: "100" },
        ],
        correctOptionId: "five",
        explanation: "After 5τ the capacitor is above 99 % of the final voltage.",
      },
      {
        id: "decoupling",
        type: "single-choice",
        prompt: "What is the main job of a 100 nF capacitor next to a chip's power pin?",
        options: [
          { id: "spikes", text: "Supplying short current spikes so the chip's supply voltage does not dip" },
          { id: "dc", text: "Storing enough energy to run the chip when the power is off" },
          { id: "filter-data", text: "Filtering the chip's data signals" },
        ],
        correctOptionId: "spikes",
        explanation: "Decoupling capacitors deliver fast current spikes locally, which the long supply traces cannot.",
      },
    ],
  },
};
