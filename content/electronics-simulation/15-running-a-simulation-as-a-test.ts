import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const runningASimulationAsATest: LessonContent = {
  slug: "running-a-simulation-as-a-test",
  title: "Running a simulation as a test",
  summary: "Testbenches, golden references and the model version: making a simulation a check that can fail.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain what turns a run into a repeatable test.",
    "Say why a result without its model version cannot be compared.",
  ],
  prerequisites: ["signal-integrity-on-the-board"],
  blocks: [
    { type: "heading", text: "A run that can fail" },
    {
      type: "key-terms",
      terms: [
        { term: "Hierarchical schematic", meaning: "A design split into blocks, so a block can be simulated on its own with the same netlist." },
        { term: "Testbench", meaning: "The wrapper that supplies sources and loads to the block under test." },
        { term: "Stimulus file", meaning: "A saved set of inputs replayed into every run, so each run sees the same question." },
        { term: "Regression run", meaning: "A batch of simulations run automatically after a change to check nothing got worse." },
        { term: "Golden reference", meaning: "The stored result a new run is compared against, with a stated tolerance." },
        { term: "Model version", meaning: "The exact model library and revision used, which must be recorded with the result." },
      ],
    },
    {
      type: "paragraph",
      text: "A simulation becomes a test when three things are fixed: the same stimulus, the same measurement and a stored result to compare against. The testbench supplies the first, a measurement directive supplies the second, and a golden reference supplies the third. Without a tolerance the comparison is either too strict to survive a solver change or too loose to catch a real regression. Without the model version it is not a comparison at all, because a library update can move the answer with no change to the schematic.",
    },
    {
      type: "reasoning",
      title: "What makes a regression meaningful",
      points: [
        { claim: "The question must be fixed.", explanation: "A changed stimulus changes the answer, so it is stored with the test, not retyped." },
        { claim: "The models are part of the result.", explanation: "A new model card is a new circuit as far as the tool is concerned." },
      ],
    },
    {
      type: "worked-example",
      title: "The answer that moved on its own",
      problem:
        "A filter's measured cutoff is 1.58 kHz in January and 1.62 kHz in March. The schematic did not change. What has to be checked before anyone edits the circuit?",
      steps: [
        "Compare the model version and library path recorded with each run.",
        "A capacitor model or a simulator update can shift a cutoff by a few per cent with no schematic change.",
      ],
      answer:
        "The model version first. Without it recorded, the two runs cannot be compared and the difference says nothing about the design.",
    },
  ],
  resources: [ref.ngspice, ref.sedraSmith],
  assessment: {
    title: "Checkpoint: simulation as a test",
    passingPercent: 67,
    questions: [
      {
        id: "golden",
        type: "single-choice",
        prompt: "What is a golden reference?",
        options: [
          { id: "a", text: "A stored result a new run is compared against within a tolerance" },
          { id: "b", text: "The first schematic ever drawn" },
          { id: "c", text: "A perfectly ideal model" },
        ],
        correctOptionId: "a",
        explanation: "It is the recorded answer the regression checks against.",
      },
      {
        id: "model",
        type: "single-choice",
        prompt: "Why record the model version with a result?",
        options: [
          { id: "a", text: "A library update can change the answer with no schematic change" },
          { id: "b", text: "It makes the run faster" },
          { id: "c", text: "The simulator refuses to run without it" },
        ],
        correctOptionId: "a",
        explanation: "The models are part of the circuit the tool solved.",
      },
    ],
  },
};
