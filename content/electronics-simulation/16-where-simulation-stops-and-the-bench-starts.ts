import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const whereSimulationStopsAndTheBenchStarts: LessonContent = {
  slug: "where-simulation-stops-and-the-bench-starts",
  title: "Where simulation stops and the bench starts",
  summary: "Correlation, model gaps and the measurement that decides whether the prediction was worth anything.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Describe how to correlate a simulation with a measurement.",
    "Name the effects a model is most likely to miss.",
  ],
  prerequisites: ["running-a-simulation-as-a-test"],
  blocks: [
    { type: "heading", text: "One number is evidence, not permission" },
    {
      type: "key-terms",
      terms: [
        { term: "Model gap", meaning: "The difference between what the model describes and what the real part does." },
        { term: "Parasitic extraction", meaning: "Deriving the resistance, inductance and capacitance of a layout from its geometry." },
        { term: "Correlation", meaning: "Checking that a simulation and a measurement agree, and explaining where they do not." },
        { term: "Validation", meaning: "Showing the model answers the question you are using it for, not just that it runs." },
        { term: "Unmodelled effect", meaning: "A real behaviour the netlist does not contain, such as probe loading or thermal drift." },
        { term: "Bench check", meaning: "The measurement that settles a question the simulation cannot." },
      ],
    },
    {
      type: "paragraph",
      text: "Correlation is a loop, not a verdict. Simulate, measure, compare, and explain the difference before blaming either side. The first explanation to test is the instrument: meter resistance, probe capacitance and ground-lead inductance all change the circuit you measured. Put the instrument into the netlist and run again. When the gap closes, the model was right and the measurement changed the circuit; when it does not, the gap is a real unmodelled effect and worth chasing. Agreement on one point is evidence about one path at one operating point, not for the rest of the model.",
    },
    {
      type: "reasoning",
      title: "Explain the gap before you trust either side",
      points: [
        { claim: "The instrument is part of the circuit.", explanation: "Probe capacitance, meter resistance and ground lead inductance all change what is measured." },
        { claim: "Agreement on one point is narrow.", explanation: "One measurement checks one path at one operating point, not the whole model." },
      ],
    },
    {
      type: "worked-example",
      title: "The edge the probe slowed down",
      problem:
        "A simulation shows a 2.0 ns edge on a 3.3 V line. Scoped on the board through a 150 MHz probe, the same edge measures 3.1 ns. Is the model too slow?",
      steps: [
        "The probe has a rise time of its own: 0.35 / 150 MHz = 2.3 ns, which is longer than the edge being measured.",
        "Two rise times combine as the square root of the sum of squares: 2.0 ns and 2.3 ns give about 3.1 ns.",
      ],
      answer:
        "Neither is wrong. The edge is 2.0 ns and the probe reported 3.1 ns, and a 500 MHz probe would have shown about 2.1 ns. Put the probe's rise time beside the simulated one before either number is believed.",
    },
  ],
  resources: [ref.ngspice, ref.ltspice],
  assessment: {
    title: "Checkpoint: simulation and the bench",
    passingPercent: 67,
    questions: [
      {
        id: "correlation",
        type: "single-choice",
        prompt: "What is the first step when a simulation and a measurement disagree?",
        options: [
          { id: "a", text: "Check whether the measurement changed the circuit, such as meter loading" },
          { id: "b", text: "Trust the simulation and ignore the meter" },
          { id: "c", text: "Replace the model" },
        ],
        correctOptionId: "a",
        explanation: "The instrument is part of the circuit, and loading explains many apparent gaps.",
      },
      {
        id: "proof",
        type: "single-choice",
        prompt: "What does agreement on one measurement prove?",
        options: [
          { id: "a", text: "That one path at one operating point is modelled well" },
          { id: "b", text: "That every part of the model is correct" },
          { id: "c", text: "That the board will pass every test" },
        ],
        correctOptionId: "a",
        explanation: "A single point is evidence, and it is narrow evidence.",
      },
    ],
  },
};
