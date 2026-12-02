import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const digitalAndMixedSignalSimulation: LessonContent = {
  slug: "digital-and-mixed-signal-simulation",
  title: "Digital and mixed-signal simulation",
  summary: "Why a digital circuit can be solved by jumping between events, and what has to happen where the digital meets the analogue.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain event-driven simulation and why it needs no fixed time step.",
    "Describe what an interface element does in a mixed-signal run.",
  ],
  prerequisites: ["measuring-a-simulation"],
  blocks: [
    { type: "heading", text: "Two solvers, one board" },
    {
      type: "key-terms",
      terms: [
        { term: "Mixed-signal simulation", meaning: "A run that solves analogue and digital parts of a circuit together." },
        { term: "Event-driven simulation", meaning: "A digital method that advances from one signal change to the next and skips the quiet time between." },
        { term: "Digital primitive", meaning: "A built-in gate or flip-flop the digital solver evaluates directly." },
        { term: "Logic threshold", meaning: "The voltage at which an interface element decides that a digital input is high or low." },
        { term: "Interface element", meaning: "A converter between the analogue and digital domains, carrying a level and a delay in each direction." },
        { term: "Co-simulation", meaning: "Running two simulators side by side, such as firmware and a circuit, and exchanging values at agreed instants." },
      ],
    },
    {
      type: "paragraph",
      text: "An analogue circuit changes continuously, so its solver takes small steps in time. A digital circuit changes only at edges, so an event-driven solver jumps from one scheduled change to the next. That is why a digital run can cover a second of logic in milliseconds, while an analogue run of the same second would need billions of steps. Where the two meet, an interface element converts a voltage into a logic level and back, using a threshold and a delay. Choose the threshold badly and the digital side sees edges that never happened.",
    },
    {
      type: "reasoning",
      title: "When the two domains disagree",
      points: [
        { claim: "A digital simulator has no notion of a slow edge.", explanation: "It sees a change at a time, not a ramp, so a marginal level becomes a clean transition." },
        { claim: "The interface decides what counts as a 1.", explanation: "Below the threshold the input is low regardless of what the analogue waveform is doing." },
      ],
    },
    {
      type: "worked-example",
      title: "The edge that took a microsecond",
      problem:
        "An RC network with a 1 µs time constant drives a digital input. The digital simulation shows a clean edge at the moment the driver changes, but the analogue run shows the input only reaching the 1.65 V threshold after about 0.7 µs. Which is right for the real board?",
      steps: [
        "The digital run used an event with no rise time, so it reported the change when the driver moved.",
        "The analogue run shows the node taking about 0.7 µs to reach a 1.65 V threshold through the RC.",
      ],
      answer:
        "The analogue run. A real receiver waits for the voltage, so that edge costs most of a microsecond and the digital model hid it.",
    },
  ],
  resources: [ref.ngspice, ref.ltspice],
  assessment: {
    title: "Checkpoint: mixed-signal simulation",
    passingPercent: 67,
    questions: [
      {
        id: "event",
        type: "single-choice",
        prompt: "Why does an event-driven digital simulation not need a fixed time step?",
        options: [
          { id: "a", text: "Nothing changes between events, so the solver can skip the quiet time" },
          { id: "b", text: "Digital signals are always faster than analogue ones" },
          { id: "c", text: "It uses a smaller step than the analogue solver" },
        ],
        correctOptionId: "a",
        explanation: "The state only changes at scheduled events, so time between them costs nothing.",
      },
      {
        id: "threshold",
        type: "single-choice",
        prompt: "What does a logic threshold decide?",
        options: [
          { id: "a", text: "When an analogue voltage counts as a high or low digital input" },
          { id: "b", text: "The supply current of the digital gate" },
          { id: "c", text: "The clock frequency" },
        ],
        correctOptionId: "a",
        explanation: "The interface element compares the analogue value against that threshold.",
      },
    ],
  },
};
