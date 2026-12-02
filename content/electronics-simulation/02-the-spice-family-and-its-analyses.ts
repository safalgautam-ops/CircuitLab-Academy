import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const theSpiceFamilyAndItsAnalyses: LessonContent = {
  slug: "the-spice-family-and-its-analyses",
  title: "The SPICE family and its analyses",
  summary: "The four analyses that cover almost every question, and how to pick the one that answers yours.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Name the analysis that answers a steady-state, time-domain or frequency question.",
    "Explain what an operating point is and why every other run starts from one.",
  ],
  prerequisites: ["what-a-simulation-is-for"],
  blocks: [
    { type: "heading", text: "The same circuit, four questions" },
    {
      type: "key-terms",
      terms: [
        { term: "SPICE", meaning: "Simulation Program with Integrated Circuit Emphasis, the family of simulators and the netlist language they share." },
        { term: "Operating point", meaning: "The steady state of the circuit with all capacitors charged and inductors at their steady current." },
        { term: "DC sweep", meaning: "Repeating the operating point while one source steps through a range of values." },
        { term: "Transient analysis", meaning: "Solving the circuit step by step in time to show how it changes." },
        { term: "AC analysis", meaning: "A small-signal run across frequency that reports gain and phase at each point." },
        { term: "Directive", meaning: "A line in the netlist that tells the simulator which analysis to run and over what range." },
      ],
    },
    {
      type: "paragraph",
      text: "SPICE answers one question per run, and the directive chooses the question. An operating point run reports every node voltage and branch current once, with the circuit settled. A DC sweep repeats that run while a source changes, which is how you find a threshold or a transfer curve. A transient run steps through time, which is how you see a capacitor charge or a comparator switch. An AC run linearises the circuit at its operating point and sweeps frequency, which is how you see a filter's response. Asking for the wrong one is the most common way to get a correct answer to a question you did not ask.",
    },
    {
      type: "reasoning",
      title: "Pick the analysis from the question",
      points: [
        {
          claim: "If the answer is a number, start with the operating point.",
          explanation: "Bias currents, quiescent voltages and power dissipation are all steady-state facts.",
        },
        {
          claim: "If the answer is a shape, you need the time or the frequency axis.",
          explanation: "A transient gives the shape in time; an AC run gives gain and phase against frequency. Neither substitutes for the other.",
        },
      ],
    },
    {
      type: "worked-example",
      title: "Which run finds the threshold?",
      problem:
        "A comparator switches when a slowly rising input crosses its reference. You want the input voltage at which the output changes. Which analysis do you ask for, and what would the other two tell you?",
      steps: [
        "The question is a number on the input axis, so sweep the input source and watch the output: a DC sweep.",
        "A transient run would also show the crossing, but only at the rise rate you chose, so the answer would depend on your stimulus.",
      ],
      answer:
        "A DC sweep of the input. A transient adds timing you did not ask about, and an AC run linearises around one bias point and never shows the switching at all.",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "One directive, one question: operating point, DC sweep, transient or AC.",
        "Every transient and AC run begins from an operating point, so a bad bias spoils both.",
        "Choose the axis your question lives on before you choose the analysis.",
      ],
    },
  ],
  resources: [ref.ngspice, ref.sedraSmith],
  assessment: {
    title: "Checkpoint: analyses",
    passingPercent: 67,
    questions: [
      {
        id: "threshold",
        type: "single-choice",
        prompt: "Which analysis directly reports the input voltage at which a comparator output changes?",
        options: [
          { id: "a", text: "A DC sweep of the input" },
          { id: "b", text: "An AC analysis" },
          { id: "c", text: "An operating point" },
        ],
        correctOptionId: "a",
        explanation: "Sweeping the input repeats the operating point at each value, so the crossing appears as a step in the output.",
      },
      {
        id: "op",
        type: "single-choice",
        prompt: "Why does a transient run start with an operating point?",
        options: [
          { id: "a", text: "Capacitors must start charged and inductors at their steady current, or the first microsecond is your guess" },
          { id: "b", text: "The simulator cannot solve time without a DC source" },
          { id: "c", text: "It shortens the netlist" },
        ],
        correctOptionId: "a",
        explanation: "The steady state is the honest starting condition. Skipping it with UIC substitutes the values you supplied.",
      },
    ],
  },
};
