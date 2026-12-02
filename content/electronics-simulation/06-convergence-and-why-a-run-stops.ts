import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const convergenceAndWhyARunStops: LessonContent = {
  slug: "convergence-and-why-a-run-stops",
  title: "Convergence and why a run stops",
  summary: "What a failed run is telling you about the circuit you described, and why loosening tolerances hides the message.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain what convergence means for a nonlinear circuit.",
    "Recognise the usual causes of a failed run in a netlist.",
  ],
  prerequisites: ["time-step-and-initial-conditions"],
  blocks: [
    { type: "heading", text: "A failure is a description problem" },
    {
      type: "key-terms",
      terms: [
        { term: "Convergence", meaning: "The solver reaching a set of node voltages that satisfies every equation at once." },
        { term: "Newton iteration", meaning: "The repeated linear guess-and-correct step used to solve a nonlinear circuit." },
        { term: "gmin stepping", meaning: "A help mode that adds a large resistance to ground and reduces it over several runs." },
        { term: "Source stepping", meaning: "A help mode that raises the supplies from zero rather than starting at full value." },
        { term: "reltol", meaning: "The relative tolerance that decides how close a guess must be to count as solved." },
        { term: "Singular matrix", meaning: "The solver's report that the equations do not determine a unique answer, often from a floating node." },
      ],
    },
    {
      type: "paragraph",
      text: "The equations describe exactly the circuit in the netlist, so a failure to converge usually means that circuit has no answer to find. A node connected only to capacitors has no DC path and no defined voltage. An ideal switch that changes state in zero time makes the equations jump. Two very stiff parts fighting each other keep the iteration oscillating. The solver's help modes, gmin stepping and source stepping, are attempts to walk the circuit into a solvable region, and when they work the underlying problem is still there. Fix the description and the help modes stop being needed.",
    },
    {
      type: "reasoning",
      title: "Read the failure before changing the tolerances",
      points: [
        { claim: "A singular matrix names a node, not a bug.", explanation: "The node has no path to define its voltage, so add the missing resistor or ground." },
        { claim: "Loosening reltol changes the question.", explanation: "A larger tolerance accepts a worse answer, which can make a broken circuit appear to run." },
      ],
    },
    {
      type: "worked-example",
      title: "The node with no path",
      problem:
        "A netlist couples two stages through a 100 nF capacitor and nothing else. The operating point fails with a singular matrix at the node between them. What is wrong and what is the smallest fix?",
      steps: [
        "The coupling capacitor blocks DC, so the middle node has no DC path to any defined voltage.",
        "Add a large resistor, say 1 MΩ, from that node to ground, which defines the bias without changing the signal path.",
      ],
      answer:
        "The node was floating. A 1 MΩ bleed resistor gives it a defined operating point and the run converges; the coupling still works because the resistor is far larger than the signal impedance.",
    },
  ],
  resources: [ref.ngspice, ref.ltspice],
  assessment: {
    title: "Checkpoint: convergence",
    passingPercent: 67,
    questions: [
      {
        id: "singular",
        type: "single-choice",
        prompt: "A singular matrix at one node most often means what?",
        options: [
          { id: "a", text: "That node has no DC path, so its voltage is undefined" },
          { id: "b", text: "The supply voltage is too high" },
          { id: "c", text: "The time step is too small" },
        ],
        correctOptionId: "a",
        explanation: "The equations cannot determine a voltage for a node that is only capacitively coupled.",
      },
      {
        id: "reltol",
        type: "single-choice",
        prompt: "What does raising reltol do?",
        options: [
          { id: "a", text: "Accepts a less accurate solution, which can hide a broken circuit" },
          { id: "b", text: "Repairs the netlist" },
          { id: "c", text: "Adds the missing ground connection" },
        ],
        correctOptionId: "a",
        explanation: "Tolerance changes what counts as solved; it does not change the circuit.",
      },
    ],
  },
};
