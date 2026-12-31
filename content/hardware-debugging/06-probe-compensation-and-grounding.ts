import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const probeCompensationAndGrounding: LessonContent = {
  slug: "probe-compensation-and-grounding",
  title: "Probe compensation and grounding",
  summary: "Why a 10x probe needs adjusting, how a long ground lead turns a clean edge into ringing, and when a measurement needs a differential probe.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Compensate a 10x probe using the scope's calibration output.",
    "Explain how the probe's ground lead affects a fast measurement.",
    "Decide when a differential or isolated measurement is required.",
  ],
  prerequisites: ["oscilloscope-controls-and-triggering"],
  blocks: [
    { type: "heading", text: "The probe is a circuit, not a wire" },
    {
      type: "key-terms",
      terms: [
        { term: "Compensation", meaning: "Adjusting a probe's capacitor so its divider matches the scope input at all frequencies." },
        { term: "Tip capacitance", meaning: "The capacitance a probe adds to the node it touches." },
        { term: "Ground lead inductance", meaning: "The inductance of the clip and its wire, which limits fast measurements." },
        { term: "Differential probe", meaning: "A probe that measures the voltage between two points rather than between one point and ground." },
        { term: "Isolation", meaning: "Separating a circuit's ground from the scope's ground so they do not share a return path." },
        { term: "Ground loop", meaning: "An unintended path through the probe's ground and the circuit's ground that carries current." },
      ],
    },
    {
      type: "paragraph",
      text: "A 10x probe divides the signal with two resistors and, in parallel, two capacitors. The resistors set the division ratio at DC; the capacitors must be adjusted so the same ratio holds at high frequency. If they do not match, a square wave arrives with rounded corners or with overshoot, and every fast measurement is wrong in a way that looks like a circuit problem. The adjustment is the small screw or collar on the probe body, and it takes a few seconds against the scope's calibration output.",
    },
    {
      type: "table",
      caption: "Compensation and what it looks like",
      headers: ["Adjustment", "Square wave shows", "Meaning"],
      rows: [
        ["Correct", "Flat top and bottom, sharp corners", "The divider matches at all frequencies"],
        ["Under-compensated", "Rounded corners, slow edges", "Too little capacitance in the probe"],
        ["Over-compensated", "Spike or overshoot on each edge", "Too much capacitance in the probe"],
        ["Probe on 1x", "Smaller signal, heavy loading", "Use 10x for anything fast"],
      ],
    },
    {
      type: "paragraph",
      text: "Compensation only fixes the divider. The probe still adds capacitance to the node and the ground clip still adds inductance to the return path. At low frequencies neither matters. At high frequencies the inductance forms a resonant circuit with the tip capacitance and the circuit's own capacitance, and a clean edge arrives at the scope as a damped ring. The longer the ground lead, the lower the resonant frequency and the worse the ring.",
    },
    {
      type: "paragraph",
      text: "The usual fix is the shortest possible ground path. Most probes ship with a small spring tip that replaces the clip and touches ground within a few millimetres of the signal. For a board with a dedicated ground via next to the test point, that spring removes most of the lead inductance. A second fix is to look at the same node with the scope's bandwidth limited to 20 MHz: if the ring disappears, it was above the bandwidth you actually need, though that does not prove it was a probe artifact.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "The scope's ground is earthed",
      text: "On a normal bench scope, the probe's ground clip is connected to protective earth. If you clip it to a node that is not at earth potential, you create a short through the scope. That can damage the circuit, the probe or the scope. Check what the circuit's ground is connected to before attaching the clip, and use a differential or isolated probe when neither side is earth.",
    },
    { type: "heading", text: "When ground is not a reference" },
    {
      type: "paragraph",
      text: "A single-ended probe measures one node relative to earth. That is fine when the circuit's ground is earthed and the node is a low voltage above it. It is not fine for the two ends of a current-sense resistor in a live circuit, for a floating supply, or for a signal whose reference sits at a switching potential. In those cases a differential probe measures the difference between two nodes without connecting either to earth, and an isolated probe removes the ground path entirely.",
    },
    {
      type: "paragraph",
      text: "Differential probing is also the honest way to measure small signals on a noisy ground. If the ground at the probe clip and the ground at the circuit's reference differ by a few hundred millivolts of switching noise, a single-ended probe includes that difference in the reading. A differential probe rejects it, because it measures only what appears across its two inputs.",
    },
    {
      type: "reasoning",
      title: "Explaining a ring",
      points: [
        { claim: "Estimate the inductance of the ground lead.", explanation: "A wire of a few centimetres has an inductance of tens to hundreds of nanohenries." },
        { claim: "Estimate the capacitance at the probe tip.", explanation: "A 10x probe adds roughly 10 to 15 pF, plus the circuit's own capacitance." },
        { claim: "Compare the resonant frequency with the ring you see.", explanation: "If the observed ring matches the probe's resonance, suspect the probe before the circuit." },
      ],
    },
    {
      type: "worked-example",
      title: "Is the ring from the probe?",
      problem: "A scope shows about 150 MHz of ringing on a signal that should have a clean edge. The probe's ground clip is about 100 nH and the tip plus circuit capacitance is about 10 pF. Does the ring match the probe?",
      steps: [
        "Resonant frequency f = 1 / (2 x pi x square root(L x C)).",
        "L x C = 100 x 10^-9 x 10 x 10^-12 = 1 x 10^-18.",
        "Square root = 1 x 10^-9, so 2 x pi x 1 x 10^-9 = 6.283 x 10^-9.",
        "f = 1 / (6.283 x 10^-9) = 1.59 x 10^8 Hz = 159 MHz.",
      ],
      answer: "Yes, 159 MHz is close to the observed 150 MHz, so the ring is very likely the probe's ground lead resonating. Replace the clip with a short spring ground and measure again before changing the circuit.",
    },
    {
      type: "callout",
      tone: "application",
      title: "A calibration signal is a free check",
      text: "Almost every scope has a 1 kHz square wave output on the front panel. Touch the probe to it before a session: the shape tells you whether the probe is compensated, the amplitude tells you whether the attenuation setting matches, and the flat top tells you the probe is not damaged.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Compensate a 10x probe against the scope's calibration output before measuring.",
        "A long ground lead resonates with the tip capacitance and creates false ringing.",
        "The scope's ground clip is earthed, so never clip it to a live node.",
        "Use a differential probe when neither point of interest is earth.",
      ],
    },
  ],
  resources: [ref.sigrok, ref.saleaeSupport, ref.armDebug],
  assessment: {
    title: "Checkpoint: probes and grounding",
    passingPercent: 67,
    questions: [
      {
        id: "compensation",
        type: "single-choice",
        prompt: "What does probe compensation adjust?",
        options: [
          { id: "a", text: "The probe's capacitance so its divider matches at high frequency" },
          { id: "b", text: "The scope's bandwidth" },
          { id: "c", text: "The trigger level" },
        ],
        correctOptionId: "a",
        explanation: "The trim capacitor makes the resistive and capacitive dividers agree, so a square wave stays square.",
      },
      {
        id: "ringing",
        type: "single-choice",
        prompt: "A long ground clip produces ringing on a fast edge. What is the usual fix?",
        options: [
          { id: "a", text: "Use the shortest ground path, such as a spring tip" },
          { id: "b", text: "Increase the trigger level" },
          { id: "c", text: "Switch the probe to 1x" },
        ],
        correctOptionId: "a",
        explanation: "Reducing ground-lead inductance raises the resonance and removes the artifact.",
      },
      {
        id: "earthed",
        type: "single-choice",
        prompt: "Why is it dangerous to clip a normal scope probe's ground to a node that is not earth?",
        options: [
          { id: "a", text: "The clip is earthed, so it shorts that node to earth through the scope" },
          { id: "b", text: "It doubles the signal amplitude" },
          { id: "c", text: "It disables the trigger" },
        ],
        correctOptionId: "a",
        explanation: "The scope ground is connected to protective earth, so the clip creates a fault path.",
      },
      {
        id: "resonance",
        type: "numeric",
        prompt: "For L = 100 nH and C = 10 pF, what is the resonant frequency in MHz? Use f = 1 / (2 x pi x sqrt(L x C)).",
        unit: "MHz",
        answer: 159,
        relativeTolerance: 0.02,
        explanation: "sqrt(1e-18) = 1e-9, so f = 1 / (6.283e-9) = 159 MHz.",
      },
    ],
  },
};
