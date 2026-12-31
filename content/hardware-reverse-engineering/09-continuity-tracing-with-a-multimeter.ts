import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const continuityTracingWithAMultimeter: LessonContent = {
  slug: "continuity-tracing-with-a-multimeter",
  title: "Continuity tracing with a multimeter",
  summary: "How to use continuity and resistance modes to find which pads are connected, why parallel paths and lead resistance mislead, and how to trace a net safely.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Use continuity and resistance modes correctly on a powered-off board.",
    "Explain how parallel paths create false continuity.",
    "Compensate for lead resistance and choose the right probe points.",
  ],
  prerequisites: ["multimeters-and-measurement", "pcb-layers-traces-and-vias"],
  blocks: [
    { type: "heading", text: "Two points, one question" },
    {
      type: "key-terms",
      terms: [
        { term: "Continuity", meaning: "A meter mode that beeps when the resistance between the probes is below a threshold." },
        { term: "Net", meaning: "All the copper that is electrically the same node, connected by traces, vias and planes." },
        { term: "Parallel path", meaning: "An unintended second route between two points, through another component or plane." },
        { term: "Lead resistance", meaning: "The resistance of the meter's leads and probes, typically a few tenths of an ohm." },
        { term: "Diode mode", meaning: "A meter mode that applies a small voltage and shows the forward drop, useful for junctions." },
        { term: "Short", meaning: "An unintended low-resistance connection between two nets." },
      ],
    },
    {
      type: "paragraph",
      text: "Continuity mode answers one question: are these two points connected? It beeps when the resistance is below a threshold, often around 30 to 50 ohms. That threshold is generous, which makes it good for finding broken traces and bad for measuring small resistances. A beep means \"connected enough to beep\", not \"zero ohms\", and a lack of beep does not prove an open circuit if the path includes a component.",
    },
    {
      type: "table",
      caption: "When to use which mode",
      headers: ["Question", "Mode", "Caveat"],
      rows: [
        ["Are these two pads the same net?", "Continuity", "A parallel path can beep even when the trace is broken"],
        ["How much resistance is in this path?", "Resistance", "Subtract the lead resistance, or zero the leads"],
        ["Is this a diode or a transistor junction?", "Diode", "Board must be unpowered; parallel parts affect the reading"],
        ["Is this rail shorted to ground?", "Resistance", "A short may read a few ohms, not zero"],
      ],
    },
    {
      type: "paragraph",
      text: "The board must be unpowered and its capacitors discharged before resistance or continuity testing. A powered board gives meaningless readings and can damage the meter. Large capacitors can hold charge after power is removed, so give them time to discharge or bleed them through a resistor. On a board with a battery, remove it. These precautions are simple and they prevent both wrong answers and damaged tools.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Continuity lies through components",
      text: "Two pads on opposite sides of a resistor are connected by the resistor, so continuity may beep even though they are different nets. The same is true through an inductor, a transformer winding, a ferrite bead or a powered-down semiconductor. To test a trace, disconnect or lift one end of the component, or compare the reading with a known-good board.",
    },
    { type: "heading", text: "Tracing a net" },
    {
      type: "paragraph",
      text: "Start from a pad you care about, place one probe on it and keep it there, then touch the other probe to candidate points. A beep identifies the same net. Work outward along the visible trace, using vias as checkpoints, and mark each confirmed point on a photograph. When a trace disappears under a component, test the pads on the other side; vias are the usual way a net changes layer. On boards with ground planes, many points beep to ground, so confirm that the point is not simply connected to the plane.",
    },
    {
      type: "paragraph",
      text: "Resistance mode gives more information than a beep. A trace should read close to the lead resistance, typically a fraction of an ohm; a reading of several ohms suggests a long thin path or a poor joint. If the meter has a relative or zero function, short the probes together, zero the display, and then measure, so the lead resistance is removed from the result. Without that, a 0.2 ohm trace measured with 0.3 ohm leads reads 0.5 ohm and looks worse than it is.",
    },
    {
      type: "reasoning",
      title: "Separating a trace from a parallel path",
      points: [
        { claim: "Look at the schematic or the visible copper first.", explanation: "If a component sits between the points, the reading includes that component." },
        { claim: "Lift one end of the suspect component.", explanation: "Removing the parallel path leaves only the trace under test." },
        { claim: "Compare with a second point on the same net.", explanation: "A true net reads consistently; a parallel path often gives a different value at different points." },
      ],
    },
    {
      type: "worked-example",
      title: "Measuring a short trace",
      problem: "A meter with 0.3 ohm of lead resistance reads 0.5 ohm across a trace. The trace is expected to be about 0.2 ohm. Is it faulty?",
      steps: [
        "The reading includes the leads and the probes: R_measured = R_trace + R_leads.",
        "R_trace = 0.5 - 0.3 = 0.2 ohm.",
        "That matches the expected value, so the trace is fine.",
        "If the meter has a relative mode, short the probes, zero it, then measure to get 0.2 ohm directly.",
      ],
      answer: "No. The trace is about 0.2 ohm once the 0.3 ohm of lead resistance is subtracted. Without that correction the trace would look 2.5 times too resistive.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Continuity is a first filter, not a measurement",
      text: "Use the beep to find candidates quickly, then switch to resistance mode to confirm. A beep that comes from a 40 ohm path through a component is very different from a 0.1 ohm trace, and the two require different conclusions.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Continuity beeps below a threshold, so it cannot measure small resistances.",
        "Power the board down and discharge capacitors before testing.",
        "Components and planes create parallel paths that make continuity misleading.",
        "Subtract or zero the lead resistance for any small-resistance measurement.",
      ],
    },
  ],
  resources: [ref.sparkfunMultimeter, ref.flukeDmm, ref.kicadDocs],
  assessment: {
    title: "Checkpoint: continuity tracing",
    passingPercent: 67,
    questions: [
      {
        id: "parallel",
        type: "single-choice",
        prompt: "Continuity beeps between two pads that are on opposite sides of a resistor. What does that mean?",
        options: [
          { id: "a", text: "The resistor provides a path, so the pads are not necessarily the same net" },
          { id: "b", text: "The resistor is shorted" },
          { id: "c", text: "The meter is broken" },
        ],
        correctOptionId: "a",
        explanation: "The resistor itself connects the pads, so continuity cannot distinguish the net from the component path.",
      },
      {
        id: "leads",
        type: "numeric",
        prompt: "A meter reads 0.6 ohm with 0.25 ohm of lead resistance. What is the resistance of the trace, in ohms?",
        unit: "ohm",
        answer: 0.35,
        relativeTolerance: 0.01,
        explanation: "0.6 - 0.25 = 0.35 ohm.",
      },
      {
        id: "power",
        type: "single-choice",
        prompt: "Why must the board be unpowered for continuity testing?",
        options: [
          { id: "a", text: "Voltages on the board corrupt the reading and can damage the meter" },
          { id: "b", text: "The meter needs the board's power to beep" },
          { id: "c", text: "Continuity only works on batteries" },
        ],
        correctOptionId: "a",
        explanation: "The meter applies its own small voltage; an external voltage gives false readings and can harm the instrument.",
      },
      {
        id: "vias",
        type: "single-choice",
        prompt: "A trace disappears under a component. Where should you test next?",
        options: [
          { id: "a", text: "At the vias and pads on the other side of the component" },
          { id: "b", text: "At the board's edge" },
          { id: "c", text: "At the power connector only" },
        ],
        correctOptionId: "a",
        explanation: "Vias and pads are the accessible checkpoints where a net changes layer or passes under a part.",
      },
    ],
  },
};
