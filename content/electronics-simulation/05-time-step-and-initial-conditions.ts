import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const timeStepAndInitialConditions: LessonContent = {
  slug: "time-step-and-initial-conditions",
  title: "Time step and initial conditions",
  summary: "How the step size decides what a transient can show, and why UIC changes the answer instead of the runtime.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Choose a maximum time step that resolves the fastest thing you care about.",
    "Explain what UIC does and when it is legitimate.",
  ],
  prerequisites: ["sources-and-stimuli"],
  blocks: [
    { type: "heading", text: "The step size is a measurement decision" },
    {
      type: "key-terms",
      terms: [
        { term: "Time step", meaning: "The interval between the points a transient analysis calculates." },
        { term: "Maximum time step", meaning: "A cap on the step, which forces the solver to look at least that often." },
        { term: "Initial condition", meaning: "A capacitor voltage or inductor current you state as the starting point." },
        { term: "Nodeset", meaning: "A starting guess for a node voltage that helps the solver find the operating point." },
        { term: "UIC", meaning: "Use initial conditions: skip the operating point and start from the values you supplied." },
        { term: "Settling time", meaning: "How long a circuit takes to reach its steady state after a change." },
      ],
    },
    {
      type: "paragraph",
      text: "A transient run samples the waveform, so a step longer than the feature you are looking for makes the feature disappear. A 1 ms step across a 1 ms time constant gives one point on the curve and a straight line between the ends. The working rule is at least ten points per time constant, and far more across a fast edge. The solver varies its own step to keep the error small, so a maximum step is a floor on resolution, not a fixed rate. Setting it too small costs time; setting it too large costs the answer.",
    },
    {
      type: "reasoning",
      title: "Why UIC is not a speed setting",
      points: [
        { claim: "The operating point is part of the answer.", explanation: "It sets the charge on every capacitor and the current in every inductor at the first instant." },
        { claim: "UIC replaces that state with yours.", explanation: "If your values are wrong, every later point follows a different trajectory, not just the first microsecond." },
      ],
    },
    {
      type: "worked-example",
      title: "A curve with one point",
      problem:
        "An RC circuit has a 1 kΩ resistor and a 1 µF capacitor, so its time constant is 1 ms. A transient run uses a 1 ms maximum step and the waveform looks like two straight lines. Why, and what step is reasonable?",
      steps: [
        "The step equals the time constant, so the run has a point at 0 ms, one at 1 ms and one at 2 ms.",
        "Ten points per time constant means a 100 µs maximum step; for a visible exponential, 10 µs is comfortable.",
      ],
      answer:
        "The simulator answered honestly at the resolution it was given. A 10 µs maximum step resolves the curve and still finishes in a fraction of a second.",
    },
  ],
  resources: [ref.ngspice, ref.ltspice],
  assessment: {
    title: "Checkpoint: time step and initial conditions",
    passingPercent: 67,
    questions: [
      {
        id: "step",
        type: "single-choice",
        prompt: "A circuit has a 2 ms time constant. Which maximum step resolves the curve?",
        options: [
          { id: "a", text: "20 µs, about a hundred points per time constant" },
          { id: "b", text: "2 ms, one point per time constant" },
          { id: "c", text: "10 ms, several time constants per point" },
        ],
        correctOptionId: "a",
        explanation: "A hundred points per time constant draws the shape; one point per constant draws a corner.",
      },
      {
        id: "uic",
        type: "single-choice",
        prompt: "What does UIC actually change?",
        options: [
          { id: "a", text: "The starting state of every capacitor and inductor" },
          { id: "b", text: "Only the runtime" },
          { id: "c", text: "The supply voltage" },
        ],
        correctOptionId: "a",
        explanation: "It skips the operating point, so the initial state is the one you supplied.",
      },
    ],
  },
};
