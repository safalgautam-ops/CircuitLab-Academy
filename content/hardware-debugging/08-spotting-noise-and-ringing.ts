import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const spottingNoiseAndRinging: LessonContent = {
  slug: "spotting-noise-and-ringing",
  title: "Spotting noise and ringing",
  summary: "How to tell a real circuit problem from a measurement artifact, where ringing comes from, and the checks that separate power-rail noise from probe pickup.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Distinguish circuit noise from probe and grounding artifacts.",
    "Explain the causes of ringing on a fast edge.",
    "Measure power-rail ripple without fooling yourself.",
  ],
  prerequisites: ["probe-compensation-and-grounding"],
  blocks: [
    { type: "heading", text: "Two kinds of ugly waveform" },
    {
      type: "key-terms",
      terms: [
        { term: "Noise", meaning: "Unwanted voltage fluctuations from thermal, switching, crosstalk or external sources." },
        { term: "Ringing", meaning: "A damped oscillation after an edge, caused by inductance and capacitance exchanging energy." },
        { term: "Ground bounce", meaning: "A shift in a circuit's local ground caused by current through ground inductance." },
        { term: "Crosstalk", meaning: "Coupling of a signal from one trace or wire into another." },
        { term: "Decoupling capacitor", meaning: "A small capacitor placed close to a chip to supply transient current and shunt high-frequency noise." },
        { term: "Bandwidth limit", meaning: "A scope setting that filters high frequencies to reduce visible noise." },
        { term: "Artifact", meaning: "Something in the measurement that is not in the circuit." },
      ],
    },
    {
      type: "paragraph",
      text: "Every ugly waveform is either in the circuit or in the measurement, and the two look similar. The first job is to decide which. A real problem will usually change when the circuit changes: load current, a decoupling capacitor, a cable, a firmware setting. An artifact follows the probe: move the ground clip, change its length, or look with a different probe, and it changes. Testing both is faster than theorising.",
    },
    {
      type: "table",
      caption: "Common causes and their signatures",
      headers: ["Cause", "Looks like", "Quick test"],
      rows: [
        ["Probe ground lead", "Damped ring at a fixed high frequency on every edge", "Shorten the ground path and remeasure"],
        ["Missing decoupling", "Rail dips at each switching edge, recovers within microseconds", "Add a capacitor at the chip and watch the dip shrink"],
        ["Crosstalk", "Noise on a quiet line that follows activity on a neighbour", "Move the wires apart or ground a shield between them"],
        ["Ground bounce", "Logic thresholds shift when many outputs switch", "Probe ground at the chip and at the board's ground point"],
        ["External pickup", "A hum at 50 or 60 Hz, or noise that changes when you move your hand", "Move the probe and the board, or use a differential probe"],
        ["Scope bandwidth limit", "Noise disappears with the 20 MHz limit enabled", "Decide whether that high-frequency content matters"],
      ],
    },
    { type: "heading", text: "Where ringing comes from" },
    {
      type: "paragraph",
      text: "A fast edge drives a trace and its return path, and the trace has inductance while the receiver has capacitance. Together they form a resonant circuit, and every fast edge injects energy into it. The ring frequency is set by the inductance and capacitance, and the damping is set by resistance. A short trace with a close ground return rings at a high frequency and dies quickly; a long trace, a ribbon cable or a clip lead rings lower and longer. Series resistors at the source, or a controlled impedance trace with a proper return, reduce it.",
    },
    {
      type: "paragraph",
      text: "The probe's own lead is part of this system. A 10 cm ground clip has enough inductance to resonate with 10 pF at around 160 MHz, so a clean 10 MHz clock can appear to ring at a frequency that has nothing to do with the clock's own edges. The check is simple: replace the clip with a short spring ground. If the ring moves up in frequency or disappears, it was the probe.",
    },
    {
      type: "callout",
      tone: "info",
      title: "The 20 MHz limit is a decision, not a fix",
      text: "Enabling the bandwidth limit hides high-frequency content. That is useful when you only care about a slow signal and the noise is irrelevant, and it is misleading when the high-frequency content is the fault. State the limit in your notes, so a later reader knows what was filtered out.",
    },
    { type: "heading", text: "Measuring ripple on a rail" },
    {
      type: "paragraph",
      text: "A power rail is a small DC voltage with a small AC component, and a scope set to DC coupling with a large vertical scale cannot resolve the ripple. Use AC coupling so the DC is blocked and the ripple fills the screen, then set the bandwidth limit if the high-frequency content is not the question. Keep the probe's ground path short and measure at the load, not at the regulator's output pin, because the trace between them has its own impedance.",
    },
    {
      type: "paragraph",
      text: "A rail dip at each switching edge usually means the decoupling is inadequate for that transient. The capacitor supplies current for the first few nanoseconds while the regulator responds, and its placement matters more than its value: a 100 nF capacitor 5 cm away has enough trace inductance to be useless at the edge. A second check is to look at the ground at the chip: if the ground moves when the chip switches, the measurement includes ground bounce, and the rail may be steadier than it appears.",
    },
    {
      type: "reasoning",
      title: "Separating artifact from circuit",
      points: [
        { claim: "Change the probe path first.", explanation: "A shorter ground lead, a different probe or a different ground point changes artifacts but not the circuit." },
        { claim: "Then change the circuit.", explanation: "Adding decoupling, reducing load or slowing an edge changes the real behaviour." },
        { claim: "Compare the two results.", explanation: "A feature that moves with the probe is an artifact; one that moves with the circuit is real." },
      ],
    },
    {
      type: "worked-example",
      title: "A ring at 160 MHz",
      problem: "A 10 MHz clock shows a 160 MHz ring on every edge. The probe has a 100 nH ground clip and 10 pF of tip capacitance. What is the probe's resonant frequency, and what should you try first?",
      steps: [
        "f = 1 / (2 x pi x sqrt(L x C)).",
        "L x C = 100e-9 x 10e-12 = 1e-18, and sqrt(1e-18) = 1e-9.",
        "2 x pi x 1e-9 = 6.283e-9, so f = 1 / 6.283e-9 = 159 MHz.",
        "The observed ring is essentially the probe's resonance, not a 10 MHz clock feature.",
      ],
      answer: "About 159 MHz, which matches the ring. First replace the ground clip with a short spring ground; if the ring moves or disappears, it was the probe. If it remains, then investigate the clock's return path and termination.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Write down the setup with the capture",
      text: "A capture without its probe, ground path, bandwidth limit and coupling is not reproducible. The same waveform can be a real fault or a measurement artifact, and only the setup tells the two apart.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Decide whether a feature follows the probe or the circuit before changing anything.",
        "Probe ground inductance is a common source of false ringing.",
        "Measure rail ripple with AC coupling, a short ground and a stated bandwidth limit.",
        "Decoupling works only when it is close to the chip and has a short return path.",
      ],
    },
  ],
  resources: [ref.sigrok, ref.saleaeSupport, ref.armDebug],
  assessment: {
    title: "Checkpoint: noise and ringing",
    passingPercent: 67,
    questions: [
      {
        id: "artifact",
        type: "single-choice",
        prompt: "A ring disappears when the probe's long ground clip is replaced with a short spring. What was it?",
        options: [
          { id: "a", text: "A measurement artifact from the probe's ground inductance" },
          { id: "b", text: "A fault in the clock oscillator" },
          { id: "c", text: "Crosstalk from a neighbouring trace" },
        ],
        correctOptionId: "a",
        explanation: "The feature followed the probe, not the circuit, so it was created by the measurement setup.",
      },
      {
        id: "decoupling",
        type: "single-choice",
        prompt: "What makes a decoupling capacitor effective at a fast edge?",
        options: [
          { id: "a", text: "A short, low-inductance path to the chip's supply and ground" },
          { id: "b", text: "A very large capacitance value only" },
          { id: "c", text: "Being placed on the other side of the board" },
        ],
        correctOptionId: "a",
        explanation: "Trace inductance limits how fast the capacitor can supply current, so placement and return path dominate.",
      },
      {
        id: "resonance",
        type: "numeric",
        prompt: "A ground lead of 200 nH resonates with 10 pF. What is the resonant frequency in MHz? Use f = 1 / (2 x pi x sqrt(L x C)).",
        unit: "MHz",
        answer: 112.5,
        relativeTolerance: 0.02,
        explanation: "sqrt(2e-18) = 1.414e-9, so f = 1 / (8.886e-9) = 112.5 MHz.",
      },
      {
        id: "ripple",
        type: "single-choice",
        prompt: "Why use AC coupling to measure ripple on a 3.3 V rail?",
        options: [
          { id: "a", text: "It removes the DC level so the small ripple can fill the screen" },
          { id: "b", text: "It increases the ripple" },
          { id: "c", text: "It protects the scope from the supply" },
        ],
        correctOptionId: "a",
        explanation: "AC coupling blocks the 3.3 V DC term, letting a millivolt-level ripple use the full vertical range.",
      },
    ],
  },
};
