import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const whatASimulationIsFor: LessonContent = {
  slug: "what-a-simulation-is-for",
  title: "What a simulation is for",
  summary: "Why a simulator answers what-if questions before you solder, and the four pieces every simulation needs before its numbers mean anything.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Explain what a simulation can promise and what only the bench can settle.",
    "Read a netlist and name its nodes and its ground reference.",
  ],
  prerequisites: ["ohms-law"],
  blocks: [
    { type: "heading", text: "A prediction you can check" },
    {
      type: "key-terms",
      terms: [
        { term: "Simulation", meaning: "Solving a circuit's equations on a computer so you can see the result before building it." },
        { term: "Model", meaning: "The set of equations a simulator uses in place of a real part, always an approximation with a stated range." },
        { term: "Netlist", meaning: "The text description of a circuit: each part, its value and the nodes it connects to." },
        { term: "Node", meaning: "One electrical point in the circuit, named in the netlist; every voltage is measured at a node." },
        { term: "Ground reference", meaning: "Node 0, the point every other node voltage is measured against." },
        { term: "Virtual instrument", meaning: "A measurement the simulator reports, such as a probe on a node or an expression over a waveform." },
      ],
    },
    {
      type: "paragraph",
      text: "A simulator is a calculator for circuits, not an oracle. It solves the equations of the models you gave it, so it can tell you that a divider gives 6 V, that a filter rolls off at 1.6 kHz, or that a transistor base current is too small. It cannot tell you that the resistor you picked is the wrong package, that the breadboard contact is dirty, or that the part behaves differently at 80 °C unless a model says so. The honest use is to answer questions that would otherwise need a soldering iron, then check the answers that matter on the bench.",
    },
    {
      type: "reasoning",
      title: "What a simulator needs before it can answer",
      points: [
        {
          claim: "Every part must become a model.",
          explanation: "A resistor is two terminals and a value; a transistor is a card of dozens of parameters. The answer is only as good as that conversion.",
        },
        {
          claim: "Every voltage needs a reference.",
          explanation: "A node voltage is a difference from node 0, so a circuit with no path to ground has no defined answer at all.",
        },
      ],
    },
    {
      type: "worked-example",
      title: "One divider, two answers",
      problem:
        "A 9 V source feeds a divider of 1 kΩ above and 2 kΩ below. The simulator reports 6 V at the midpoint. A meter set to 10 kΩ is then connected across the lower resistor. What does the simulation now report, and why is it not a fault?",
      steps: [
        "Unloaded: the midpoint is 9 V x 2 / (1 + 2) = 6 V.",
        "Loaded: 2 kΩ in parallel with 10 kΩ is 1.67 kΩ, so the output is 9 V x 1.67 / (1 + 1.67) = 5.6 V.",
      ],
      answer:
        "5.6 V. The meter is part of the circuit, and the simulator is right both times. The lesson is that the question changed, not that the tool lied.",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "A simulation answers the question you described, so describe the circuit you actually built.",
        "Ground is a node like any other, and every number depends on it.",
        "Treat a simulated number as a prediction with a range, not a measurement.",
      ],
    },
  ],
  resources: [ref.ngspice, ref.ltspice],
  assessment: {
    title: "Checkpoint: what a simulation is for",
    passingPercent: 67,
    questions: [
      {
        id: "purpose",
        type: "single-choice",
        prompt: "What can a simulation settle on its own?",
        options: [
          { id: "a", text: "Whether a chosen divider gives the voltage you calculated" },
          { id: "b", text: "Whether the resistor's package fits the footprint" },
          { id: "c", text: "Whether the breadboard contact is reliable" },
        ],
        correctOptionId: "a",
        explanation: "The simulator solves the electrical equations; package fit and contact quality are physical facts it does not model.",
      },
      {
        id: "ground",
        type: "single-choice",
        prompt: "Why does a circuit with no path to node 0 fail to give defined node voltages?",
        options: [
          { id: "a", text: "Every node voltage is a difference from the reference, so there is nothing to measure against" },
          { id: "b", text: "The simulator refuses to run any circuit without a battery" },
          { id: "c", text: "Node 0 supplies the current the circuit needs" },
        ],
        correctOptionId: "a",
        explanation: "Voltage is a difference. Without a reference the equations have no unique solution.",
      },
    ],
  },
};
